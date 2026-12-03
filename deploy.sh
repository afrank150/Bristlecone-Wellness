#!/usr/bin/env bash
set -e

# ==============================================================================
# Bristlecone Wellness - Push-Button Production Deploy Script
# ==============================================================================

# Load optional local environment file if present (.deploy.env)
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
if [ -f "$SCRIPT_DIR/.deploy.env" ]; then
  # shellcheck source=/dev/null
  source "$SCRIPT_DIR/.deploy.env"
fi

# Configuration defaults (populated from .deploy.env or environment variables)
BUCKET_NAME="${S3_BUCKET_NAME:-bristlecone-wellness}"
DISTRIBUTION_ID="${CLOUDFRONT_DISTRIBUTION_ID:-}"

echo "========================================================"
echo "  Bristlecone Wellness: Production Deploy"
echo "========================================================"

# ------------------------------------------------------------------------------
# 1. Validate AWS Access
# ------------------------------------------------------------------------------
if ! command -v aws &> /dev/null; then
  echo "Error: AWS CLI ('aws') is not installed or not in PATH."
  echo "Please install it via: brew install awscli"
  exit 1
fi

echo "--> Verifying AWS credentials..."
if ! aws sts get-caller-identity > /dev/null 2>&1; then
  echo "Error: AWS credentials are not active or expired."
  echo "Please run your auth command (e.g. 'gimme-aws-creds' or 'aws configure') and retry."
  exit 1
fi

CALLER_ARN=$(aws sts get-caller-identity --query "Arn" --output text)
echo "    Authenticated as: $CALLER_ARN"
echo "    Target Bucket: s3://$BUCKET_NAME"
echo "    CloudFront Distribution: ${DISTRIBUTION_ID:-None}"

# ------------------------------------------------------------------------------
# 2. Check Git Cleanliness
# ------------------------------------------------------------------------------
if [ -n "$(git status --porcelain)" ]; then
  echo ""
  echo "Warning: You have uncommitted changes in your git repository."
  read -r -p "Do you want to proceed with deployment anyway? (y/N): " CONFIRM
  if [[ ! "$CONFIRM" =~ ^[Yy]$ ]]; then
    echo "Aborted. Please commit or stash your changes first."
    exit 1
  fi
fi

# ------------------------------------------------------------------------------
# 3. Determine Release Tag and Notes
# ------------------------------------------------------------------------------
TAG="$1"
NOTES="$2"

if [ -z "$TAG" ]; then
  LATEST_TAG=$(git describe --tags --abbrev=0 2>/dev/null || echo "none")
  echo ""
  echo "    Latest existing Git tag: $LATEST_TAG"
  read -r -p "Enter release version/tag (e.g. v2.0.0): " TAG
  if [ -z "$TAG" ]; then
    echo "Error: Tag name cannot be empty."
    exit 1
  fi
fi

# Verify if tag already exists locally or remotely
TAG_EXISTS=false
if git rev-parse "$TAG" >/dev/null 2>&1; then
  TAG_EXISTS=true
  echo "    Notice: Tag '$TAG' already exists locally."
  read -r -p "    Overwrite existing tag '$TAG' on this release? (y/N): " OVERWRITE_TAG
  if [[ ! "$OVERWRITE_TAG" =~ ^[Yy]$ ]]; then
    echo "Aborted. Please choose a new version."
    exit 1
  fi
fi

if [ -z "$NOTES" ]; then
  read -r -p "Enter release notes (summary of changes): " NOTES
  if [ -z "$NOTES" ]; then
    NOTES="Production release $TAG"
  fi
fi

# ------------------------------------------------------------------------------
# 4. Build Production Site
# ------------------------------------------------------------------------------
echo ""
echo "--> 1/4: Building production site (npm run build)..."
cd "$SCRIPT_DIR"
npm run build

# ------------------------------------------------------------------------------
# 5. Sync to S3
# ------------------------------------------------------------------------------
echo ""
echo "--> 2/4: Syncing files to S3 (s3://$BUCKET_NAME)..."
# Exclude reviews-summary.json so we do not overwrite the live reviews file created by Lambda
aws s3 sync dist/ "s3://$BUCKET_NAME" --delete --exclude "reviews-summary.json"

# ------------------------------------------------------------------------------
# 6. Invalidate CloudFront Cache
# ------------------------------------------------------------------------------
echo ""
echo "--> 3/4: CloudFront cache invalidation..."
if [ -n "$DISTRIBUTION_ID" ]; then
  INVALIDATION_ID=$(aws cloudfront create-invalidation \
    --distribution-id "$DISTRIBUTION_ID" \
    --paths "/*" \
    --query "Invalidation.Id" \
    --output text)
  echo "    Successfully created invalidation: $INVALIDATION_ID"
else
  echo "    Notice: CLOUDFRONT_DISTRIBUTION_ID is not set. Skipping cache invalidation."
  echo "    Tip: Add CLOUDFRONT_DISTRIBUTION_ID to .deploy.env or pass it as an environment variable."
fi

# ------------------------------------------------------------------------------
# 7. Tag Release in Git and Push to GitHub
# ------------------------------------------------------------------------------
echo ""
echo "--> 4/4: Tagging release in GitHub ($TAG)..."
if [ "$TAG_EXISTS" = true ]; then
  git tag -f -a "$TAG" -m "$NOTES"
  git push -f origin "$TAG"
else
  git tag -a "$TAG" -m "$NOTES"
  git push origin "$TAG"
fi

# If GitHub CLI (gh) is installed, also publish a formal GitHub Release
if command -v gh &> /dev/null; then
  echo "    Creating formal GitHub Release via gh CLI..."
  gh release create "$TAG" --title "$TAG" --notes "$NOTES" || echo "    Note: GitHub release creation via gh skipped."
fi

echo ""
echo "========================================================"
echo "  Deployment of $TAG completed successfully!"
echo "========================================================"
