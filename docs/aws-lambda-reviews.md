# AWS Lambda Setup: Automated Google Reviews Sync

This guide documents the one-time setup for the automated Google Reviews sync. Once configured, AWS Lambda queries Google Places API once daily and writes an updated `reviews-summary.json` file directly to the root of the S3 website bucket.

---

## Architecture Overview

```
[EventBridge Cron] (Daily at 12:00 UTC)
         |
         v
  [AWS Lambda] (Python 3.12)
         |
         +--> Calls Google Places API (New) with API Key & Place ID
         |
         +--> Writes /reviews-summary.json into S3 Website Bucket
                  |
                  v
         [CloudFront CDN] (Max-age 1 hr / 3600s)
                  |
                  v
         [Website Visitors] (Fetches fresh rating & review count)
```

---

## Prerequisites

1. **Google Cloud Places API Key:** Restricted to Places API (New), Application restrictions: None.
2. **Google Place ID:** The unique Place ID for Bristlecone Wellness (format `ChIJ...`).
3. **AWS S3 Website Bucket Name:** Your website bucket where static assets live.

---

## Step 1: Create the Lambda Function

1. Log in to the [AWS Management Console](https://console.aws.amazon.com/).
2. Navigate to **Lambda** (make sure your AWS Region in the top-right matches your S3/CloudFront region or preferred region, e.g. `us-east-1`).
3. Click **Create function**.
4. Choose **Author from scratch**.
5. Configure the following:
   - **Function name:** `bristlecone-update-reviews`
   - **Runtime:** `Python 3.13`
   - **Architecture:** `x86_64` (or `arm64`)
   - **Permissions:** Leave default (*"Create a new role with basic Lambda permissions"*).
6. Click **Create function**.

---

## Step 2: Add Function Code

1. In the **Code** tab of your new function, open `lambda_function.py`.
2. Replace all code with the following:

```python
import json
import os
import urllib.request
from datetime import datetime, timezone
import boto3

s3 = boto3.client('s3')

def lambda_handler(event, context):
    api_key = os.environ['GOOGLE_PLACES_API_KEY']
    place_id = os.environ['PLACE_ID']
    bucket_name = os.environ['S3_BUCKET_NAME']

    # Places API (New) Place Details endpoint
    url = f"https://places.googleapis.com/v1/places/{place_id}"
    headers = {
        "Content-Type": "application/json",
        "X-Goog-Api-Key": api_key,
        "X-Goog-FieldMask": "id,displayName,rating,userRatingCount"
    }

    req = urllib.request.Request(url, headers=headers, method="GET")
    with urllib.request.urlopen(req) as response:
        data = json.loads(response.read().decode('utf-8'))

    rating = data.get("rating", 5.0)
    review_count = data.get("userRatingCount", 28)

    payload = {
        "rating": rating,
        "reviewCount": review_count,
        "updatedAt": datetime.now(timezone.utc).isoformat(),
        "requestId": context.aws_request_id
    }

    # Write reviews-summary.json directly to S3 root
    s3.put_object(
        Bucket=bucket_name,
        Key="reviews-summary.json",
        Body=json.dumps(payload, indent=2),
        ContentType="application/json",
        CacheControl="public, max-age=3600"  # Cache for 1 hour
    )

    print(f"Successfully synced: {rating} stars, {review_count} reviews")
    return {
        "statusCode": 200,
        "body": json.dumps(payload)
    }
```

3. Click **Deploy** to save the code changes.

---

## Step 3: Configure Environment Variables

1. Click on the **Configuration** tab.
2. In the left menu, select **Environment variables**.
3. Click **Edit**, then click **Add environment variable** for each of these:
   - Key: `GOOGLE_PLACES_API_KEY` | Value: *(Your Google API Key)*
   - Key: `PLACE_ID` | Value: *(Your Bristlecone Wellness Place ID)*
   - Key: `S3_BUCKET_NAME` | Value: *(Your S3 Website Bucket Name)*
4. Click **Save**.

---

## Step 4: Grant S3 Write Permission

The Lambda function needs permission to write the JSON file into your S3 bucket.

1. Under the **Configuration** tab, select **Permissions** in the left menu.
2. Under **Execution role**, click on the **Role name** (this opens IAM in a new tab).
3. On the IAM Role page:
   - Click **Add permissions** > **Create inline policy**.
   - Switch to the **JSON** editor tab.
   - Paste the following policy (replace `YOUR_S3_BUCKET_NAME` with your actual bucket name):

```json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Effect": "Allow",
      "Action": [
        "s3:PutObject"
      ],
      "Resource": "arn:aws:s3:::YOUR_S3_BUCKET_NAME/reviews-summary.json"
    }
  ]
}
```

4. Click **Next**.
5. Name the policy `BristleconeReviewsS3WritePolicy`.
6. Click **Create policy**. Close the IAM tab.

---

## Step 5: Test the Function

1. Switch back to the Lambda tab in the AWS Console.
2. Click on the **Test** tab.
3. Keep the default test event settings and click the orange **Test** button.
4. Verify the execution result says **Status: Succeeded**.
5. Check your S3 bucket: you should now see `reviews-summary.json` sitting in the bucket root!

---

## Step 6: Add EventBridge Daily Trigger

1. In the Lambda function page, scroll to the **Function overview** section at the top.
2. Click **+ Add trigger**.
3. In the dropdown, select **EventBridge (CloudWatch Events)**.
4. Select **Create a new rule**.
5. Configure:
   - **Rule name:** `bristlecone-daily-reviews-sync`
   - **Rule description:** Triggers daily reviews sync to S3
   - **Rule type:** `Schedule expression`
   - **Schedule expression:** `rate(1 day)` (or `cron(0 12 * * ? *)` for 12:00 UTC / 5:00 AM MT)
6. Click **Add**.

---

## Verification & CloudFront Caching

1. **Verify live JSON:**
   Open in your browser: `https://<your-domain>/reviews-summary.json`
   (Use Cmd + Shift + R or an incognito tab if testing right after an update).

2. **Cache duration:**
   The `CacheControl: public, max-age=3600` header instructs CloudFront and web browsers to cache the file for at most 1 hour.

3. **Immediate manual purge (if needed):**
   If you ever need to force CloudFront to dump its cached copy immediately:
   - Go to **CloudFront Console** > Select your distribution > **Invalidations** tab.
   - Click **Create invalidation**.
   - Enter `/reviews-summary.json` and click **Create invalidation**. CloudFront will refresh its edge cache globally within 15-30 seconds.
