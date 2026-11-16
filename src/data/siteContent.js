export const SITE_INFO = {
  name: 'Bristlecone Wellness',
  tagline: "Connecting with your body's innate ability to heal, restore balance, and thrive.",
  subTagline: "Acupuncture, Traditional Chinese Medicine, and holistic bodywork in Denver, CO.",
  phone: '720.722.2186',
  phoneFormatted: '(720) 722-2186',
  email: 'info@bristleconewellness.com',
  address: '4704 N Harlan St. #410',
  cityStateZip: 'Denver, CO 80212',
  locationDetails: 'Conveniently located in Northwest Denver / Edgewater, just minutes from Sloan\'s Lake.',
  appointmentUrl: 'https://app.acuityscheduling.com/schedule.php?owner=16704045',
  mapUrl: 'https://goo.gl/maps/jDcazp6anXm',
  mapEmbedUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d12264.367380314068!2d-105.0702955116667!3d39.78249417578199!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x876b87bc7563616f%3A0xbaecbceea508ba00!2s4704+N+Harlan+St%2C+Denver%2C+CO+80212!5e0!3m2!1sen!2sus!4v1538202482441',
  instagramUrl: 'https://www.instagram.com/bristlecone_wellness/',
  facebookUrl: 'https://www.facebook.com/Bristlecone-Wellness-LLC-2036186099778852/',
  googleReviewsUrl: 'https://www.google.com/maps/place/4704+N+Harlan+St+%23410,+Denver,+CO+80212/@39.7824903,-105.0637295,17z/data=!4m8!3m7!1s0x876b87bc7563616f:0x3dc7ed180027c9f1!8m2!3d39.7824903!4d-105.0615408!9m1!1b1',
  newPatientPdf: 'https://s3.amazonaws.com/bristlecone-wellness-resources/New-Patient.pdf',
  mandatoryDisclosurePdf: 'https://s3.amazonaws.com/bristlecone-wellness-resources/Mandatory-Disclosure-Statement.pdf',
};

export const NAVIGATION_LINKS = [
  { name: 'About', href: '#about' },
  { name: 'Modalities', href: '#modalities' },
  { name: 'What We Treat', href: '#conditions' },
  { name: 'Reviews', href: '#reviews' },
  { name: 'Pricing', href: '#pricing' },
  { name: 'FAQ', href: '#faq' },
  { name: 'Resources', href: '#resources' },
  { name: 'Location & Contact', href: '#contact' },
];

export const ABOUT_BRISTLECONE = {
  title: 'Why Bristlecone Wellness?',
  paragraphs: [
    "Bristlecone Wellness is the place for you to connect with your body's innate ability to heal itself by tapping into your own internal resources and allowing for imbalance to return to balance.",
    "Bristlecone pines are some of the oldest living trees on Earth—the oldest clocking in around 4,000 to 5,000 years old, about as ancient as the lineage of acupuncture and Chinese Medicine itself. These extraordinary trees withstand severe high-altitude elements, rocky soil, drought, and lightning strikes, yet continue to flourish year after year. To many, the ancient Bristlecone symbolizes resilience, longevity, and endurance.",
    "At Bristlecone Wellness, our core purpose is to guide and support you in cultivating your own optimal health, resilience, and vitality. Whether navigating chronic pain, recovering from acute injury, balancing digestive health, supporting hormonal balance, or seeking grounding emotional well-being, we help you activate your innate healing capacity."
  ],
};

export const PRACTITIONER_BIO = {
  name: 'Corinne Lohss',
  credentials: 'L.Ac., MSOM, Dipl. Ac. (NCCAOM)',
  role: 'Founder & Licensed Acupuncturist',
  portraitImage: '/assets/images/headshot.jpg',
  bio: [
    "Corinne came to Traditional Chinese Medicine (TCM) after a dedicated journey to find a truly fulfilling, integrative path in healthcare. She always knew she wanted to be a healer—one who looks at the whole individual rather than simply managing isolated symptoms.",
    "Corinne trained at Southwest Acupuncture College in Boulder, Colorado, earning a Master of Science in Oriental Medicine (MSOM) in 2018. She is nationally board-certified by the National Certification Commission for Acupuncture and Oriental Medicine (NCCAOM) and licensed by the State of Colorado.",
    "Her treatments seamlessly weave together the full spectrum of TCM modalities—including sterile filiform acupuncture, cupping, gua sha, moxibustion (moxa), Shiatsu, Tui Na medical bodywork, lifestyle and nutritional counseling, and custom herbal medicine formulas. Corinne also holds certifications in Thai massage therapy and yoga instruction, bringing deep anatomical understanding and mindful bodywork to every session.",
    "Corinne focuses on sports and orthopedic injuries, chronic and acute pain management, digestive rehabilitation, women's health, and nervous system regulation. Every treatment is thoughtfully tailored to meet you exactly where you are."
  ],
  certifications: [
    'Master of Science in Oriental Medicine (SWAC Boulder, 2018)',
    'Licensed Acupuncturist (L.Ac.) - State of Colorado',
    'NCCAOM Board Certified Diplomat in Acupuncture',
    'Clean Needle Technique (CNT) Certified',
    'Certified Thai Massage Therapist & Yoga Instructor'
  ]
};

export const MODALITIES = [
  {
    id: 'acupuncture',
    name: 'Acupuncture',
    shortDesc: 'Sterile, hair-thin filiform needles inserted along specific meridian and motor points to stimulate blood flow and release tension.',
    fullDesc: 'Acupuncture is an ancient, evidence-backed modality involving the precise insertion of sterile, hair-thin needles at therapeutic and motor points. It stimulates the central nervous system, releases endorphins, promotes anti-inflammatory biochemical cascades, and restores healthy systemic circulation.',
    image: '/assets/images/2025_bristleconebranding-223.jpg',
    video: '/assets/videos/acupuncture.mp4',
    badge: 'Core Modality'
  },
  {
    id: 'cupping',
    name: 'Cupping Therapy',
    shortDesc: 'Decompressive suction technique that releases myofascial adhesions, pulls fresh blood to tissues, and melts tight muscles.',
    fullDesc: 'Cupping applies gentle negative pressure to create suction on the skin and underlying fascia. Unlike deep tissue massage which uses compression, cupping gently decompresses tissues, breaks up stubborn scar tissue and adhesions, and accelerates lymphatic drainage.',
    image: '/assets/images/2025_bristleconebranding-172.jpg',
    video: '/assets/videos/cupping.mp4',
    badge: 'Myofascial Release'
  },
  {
    id: 'moxibustion',
    name: 'Moxibustion (Moxa)',
    shortDesc: 'Gentle, deeply warming herb therapy using Artemisia Vulgaris (mugwort) to invigorate circulation and strengthen immunity.',
    fullDesc: 'Moxibustion is the therapeutic burning of dried Artemisia Vulgaris (mugwort) held safely above the skin or on needle handles. Moxa generates a penetrating infrared heat that relieves cold and damp joint pain, improves digestive peristalsis, and boosts immune response.',
    image: '/assets/images/2025_bristleconebranding-143.jpg',
    badge: 'Restorative Warmth'
  },
  {
    id: 'guasha',
    name: 'Gua Sha',
    shortDesc: 'Smooth instrument-assisted fascial scraping that clears stagnant fluids, softens tight muscles, and reduces acute pain.',
    fullDesc: 'Gua Sha is an instrument-assisted soft tissue therapy similar to modern Graston technique. Using a smooth jade or medical-grade tool, gentle strokes over lubricated skin clear fascial stagnation, improve microcirculation, and accelerate tissue recovery.',
    image: '/assets/images/2025_bristleconebranding-25.jpg',
    badge: 'Tissue Mobilization'
  },
  {
    id: 'tuina',
    name: 'Tui Na & Bodywork',
    shortDesc: 'Traditional Chinese medical massage incorporating acupressure, gentle traction, joint mobilization, and Thai massage stretches.',
    fullDesc: 'Tui Na is Chinese orthopedic bodywork targeting specific acupuncture points and muscular channels. Combined with Corinne\'s background in Thai massage and yoga, it relieves stubborn musculoskeletal tension and restores range of motion.',
    image: '/assets/images/2025_bristleconebranding-112.jpg',
    video: '/assets/videos/clientwork.mp4',
    badge: 'Orthopedic Care'
  },
  {
    id: 'herbs',
    name: 'Chinese Herbal Medicine',
    shortDesc: 'Custom-tailored herbal formulas addressing internal imbalances, digestion, sleep, hormones, and vitality.',
    fullDesc: 'Chinese Herbal Medicine uses sophisticated, centuries-tested botanical formulations tailored precisely to your unique constitution and diagnostic pattern. Herbs are prescribed in high-potency granules, pills, or teas to provide ongoing support between visits.',
    image: '/assets/images/2025_bristleconebranding-252.jpg',
    badge: 'Botanical Medicine'
  },
  {
    id: 'celluma',
    name: 'Celluma LED Light Therapy',
    shortDesc: 'FDA-cleared medical LED phototherapy that reduces cellular inflammation and stimulates collagen synthesis.',
    fullDesc: 'Celluma LED light therapy delivers specific wavelengths of blue, red, and near-infrared light into target tissues. It stimulates cellular ATP production, decreases inflammatory cytokines, accelerates wound healing, and enhances skin health.',
    image: '/assets/images/2025_bristleconebranding-188.jpg',
    badge: 'Advanced Phototherapy'
  },
  {
    id: 'cosmetic',
    name: 'Cosmetic Acupuncture',
    shortDesc: 'Holistic facial rejuvenation using micro-needles and light therapy to tone facial muscles and boost collagen.',
    fullDesc: 'A natural, non-invasive alternative to cosmetic procedures. Gentle facial micro-needling stimulates local collagen and elastin production while balancing internal constitutional health, resulting in radiant, toned, and refreshed skin.',
    image: '/assets/images/2025_bristleconebranding-36.jpg',
    badge: 'Natural Rejuvenation'
  }
];

export const CONDITIONS_TREATED = [
  {
    category: 'Pain Management & Sports Injuries',
    icon: 'Activity',
    description: 'Whether you are recovering from an acute sports injury or navigating years of chronic pain, we focus on identifying the root cause while providing immediate relief.',
    conditions: [
      'Neck, shoulder, and upper back tightness',
      'Low back pain and sciatica',
      'Knee, hip, and ankle injuries',
      'Tendonitis, sprains, and repetitive strain',
      'Arthritis, joint stiffness, and fibromyalgia',
      'Tension headaches and migraines'
    ]
  },
  {
    category: 'Digestive Health & Nutrition',
    icon: 'Utensils',
    description: 'In Chinese Medicine, the gut is the central engine of vitality. We believe optimal systemic health begins with balanced digestion and personalized nourishment.',
    conditions: [
      'Irritable Bowel Syndrome (IBS) and bloating',
      'Acid reflux, GERD, and heartburn',
      'Chronic constipation or loose stools',
      'Food intolerances and gut inflammation',
      'Metabolic and nutritional balance'
    ]
  },
  {
    category: 'Stress, Sleep & Nervous System',
    icon: 'Moon',
    description: 'Acupuncture down-regulates the sympathetic fight-or-flight response, shifting your body into restorative parasympathetic relaxation.',
    conditions: [
      'Chronic stress, tension, and burnout',
      'Generalized anxiety and mood swings',
      'Difficulty falling or staying asleep (insomnia)',
      'Brain fog and nervous exhaustion',
      'Emotional trauma and grief support'
    ]
  },
  {
    category: "Women's Health & Fertility",
    icon: 'Heart',
    description: 'Safe, natural support through every stage of hormonal transition, reproductive health, fertility enhancement, and postpartum restoration.',
    conditions: [
      'Irregular, painful, or absent menstrual cycles',
      'PMS symptoms, cramping, and breast tenderness',
      'Perimenopause and menopause hot flashes',
      'Natural fertility support and IVF preparation',
      'Prenatal comfort, morning sickness, and postpartum care'
    ]
  },
  {
    category: 'Immunity & Internal Medicine',
    icon: 'Shield',
    description: 'Strengthen your defensive Qi, clear lingering pathogens, and support steady daily energy levels throughout seasonal shifts.',
    conditions: [
      'Frequent colds, sinus congestion, and seasonal allergies',
      'Post-viral fatigue and lingering coughs',
      'Autoimmune condition management',
      'Chronic low energy and chronic fatigue'
    ]
  }
];

export const PRICING_PLANS = [
  {
    name: 'Initial Consultation & Treatment',
    duration: '75 – 90 Minutes',
    price: '$110',
    description: 'Mandatory for all new patients. Includes an in-depth health history intake, pulse & tongue diagnosis, custom treatment plan, and full acupuncture session.',
    features: [
      'Comprehensive holistic health evaluation',
      'Tongue and radial pulse TCM diagnosis',
      'Full personalized acupuncture treatment',
      'May include cupping, moxa, or bodywork as indicated',
      'Personalized dietary and herbal recommendations',
      '24-hour follow-up check-in'
    ],
    popular: true,
    bookingLink: SITE_INFO.appointmentUrl
  },
  {
    name: 'Acupuncture Follow-Up',
    duration: '60 Minutes',
    price: '$85',
    description: 'Ongoing personalized treatment tailored to your current constitution, symptoms, and healing progression.',
    features: [
      'Check-in and symptom progression review',
      'Targeted acupuncture point prescription',
      'Integrated cupping, gua sha, or moxa as needed',
      'Ongoing herbal and lifestyle adjustments'
    ],
    popular: false,
    bookingLink: SITE_INFO.appointmentUrl
  },
  {
    name: 'Acupuncture + Celluma LED',
    duration: '60 Minutes',
    price: '$105',
    description: 'Combines full acupuncture with FDA-cleared Celluma medical phototherapy for boosted pain relief and cellular repair.',
    features: [
      'Complete acupuncture treatment',
      'Targeted 30-min Celluma LED light therapy',
      'Reduces joint & muscle inflammation faster',
      'Stimulates cellular ATP and collagen repair'
    ],
    popular: false,
    bookingLink: SITE_INFO.appointmentUrl
  },
  {
    name: 'Cosmetic Facial Acupuncture',
    duration: '75 Minutes',
    price: '$130',
    description: 'Natural facial rejuvenation targeting fine lines, facial muscle tone, lymphatic drainage, and full-body vitality.',
    features: [
      'Facial micro-needling and constitutional body needles',
      'Gentle facial gua sha & jade rolling',
      'Celluma LED light rejuvenation treatment',
      'Non-invasive, no downtime'
    ],
    popular: false,
    bookingLink: SITE_INFO.appointmentUrl
  }
];

export const FAQS = [
  {
    question: 'What is acupuncture and how does it work?',
    answer: "Acupuncture is an ancient modality of Traditional Chinese Medicine that involves the insertion of sterile, single-use, hair-thin filiform needles into specific energetic and anatomical points on the body. Modern Western medical research demonstrates that acupuncture stimulates peripheral nerves, reduces local and systemic inflammation, triggers the release of endorphins and neurotransmitters, and improves blood flow. In Chinese Medicine theory, acupuncture regulates the flow of Qi (vital energy) through channels called meridians—clearing stagnation where there is excess or pain, and nourishing areas that are deficient or depleted."
  },
  {
    question: 'Will it hurt?',
    answer: "Acupuncture needles are exceptionally thin—scarcely thicker than a strand of human hair. Unlike hollow hypodermic needles used for drawing blood or injections, acupuncture needles are solid and flexible, gently parting the tissue. Most patients feel very little upon insertion. You may experience a slight initial tap, followed by a sensation of warmth, heaviness, tingling, or a pleasant dull ache known as 'De Qi' (the arrival of Qi). Most people find the treatment deeply calming and frequently fall into a peaceful nap on the table."
  },
  {
    question: 'Is acupuncture safe?',
    answer: "Yes, when performed by a licensed and board-certified acupuncturist, acupuncture is remarkably safe with an extremely low risk of side effects. At Bristlecone Wellness, we strictly adhere to Clean Needle Technique (CNT) protocols and state regulations. We use only pre-sterilized, individually packaged, single-use disposable needles that are immediately discarded in biohazard sharps containers after each treatment."
  },
  {
    question: 'How many treatments will I need?',
    answer: "Because we honor each individual's unique constitution, your treatment plan will be personalized. The duration and frequency depend on the chronicity, severity, and nature of your condition. On average, moderate or acute issues respond well within 6 to 8 sessions. Long-standing chronic conditions may require a longer course of care or regular monthly maintenance visits. Our goal is always to help you achieve lasting independence and vitality, respecting both your time and wallet."
  },
  {
    question: 'What should I expect during my first visit?',
    answer: "Your initial visit lasts approximately 75 to 90 minutes. We begin with a relaxed, comprehensive conversation about your health history, chief complaints, sleep, digestion, and lifestyle. Corinne will examine your tongue and feel your radial pulse, two foundational TCM diagnostic tools. From there, we design your tailored plan and administer your first treatment, which may include complementary modalities such as cupping, moxa, or bodywork. Corinne also follows up with you within 24 hours to see how you are feeling."
  },
  {
    question: 'What should I do before arriving for my treatment?',
    answer: "Please arrive 10 to 15 minutes before your scheduled appointment so you can decompress, enjoy complimentary herbal tea or water, and settle in without feeling rushed. Wear loose, comfortable clothing that can easily be rolled up past the elbows and knees. We recommend having a light meal or snack 1 to 2 hours prior; avoid coming on an empty stomach, excessively fatigued, or after consuming alcohol or recreational substances."
  },
  {
    question: 'What should I expect after a treatment?',
    answer: "Patients often report feeling deeply relaxed, grounded, and clear-headed. You may notice immediate relief in your symptoms, while for others improvements evolve subtly over the next 24 to 48 hours. Many clients notice deeper sleep, calmer digestion, and an enhanced sense of well-being. We encourage you to drink plenty of water, keep warm, avoid strenuous workouts right after treatment, and take it easy."
  },
  {
    question: 'Do you accept health insurance?',
    answer: "While we do not bill insurance companies directly, we are happy to provide you with an itemized Superbill containing diagnostic (ICD-10) and procedure (CPT) codes that you can submit directly to your insurance provider for potential reimbursement. We also accept Health Savings Account (HSA) and Flexible Spending Account (FSA) cards."
  }
];

export const RESEARCH_STUDIES = [
  {
    title: 'Acupuncture for Chronic Pain: Individual Patient Data Meta-Analysis',
    journal: 'JAMA Internal Medicine',
    authors: 'Vickers AJ, Cronin AM, Maschino AC, et al.',
    description: 'Rigorous meta-analysis of 29 randomized controlled trials with nearly 18,000 patients finding acupuncture highly effective for osteoarthritis, chronic back and neck pain, and headaches.',
    link: 'https://jamanetwork.com/journals/jamainternalmedicine/fullarticle/1357513'
  },
  {
    title: 'Acupuncture for the Treatment of Chronic Neck and Back Pain',
    journal: 'JAMA Internal Medicine',
    authors: 'Cherkin DC, Sherman KJ, Avins AL, et al.',
    description: 'Clinical trial demonstrating clinically meaningful improvements in pain and back function in patients receiving individualized acupuncture protocols.',
    link: 'https://jamanetwork.com/journals/jamainternalmedicine/fullarticle/413107'
  },
  {
    title: 'Immunomodulatory Effects of Moxibustion and Acupuncture',
    journal: 'Journal of Traditional and Complementary Medicine',
    authors: 'Modern immunological reviews',
    description: 'Documentation of moxibustion\'s physiological ability to increase erythrocyte and leukocyte counts and regulate autonomic nervous system tone.',
    link: 'https://onlinelibrary.wiley.com/doi/10.1111/j.1348-0421.2010.00250.x/full'
  }
];

export const GALLERY_IMAGES = [
  {
    src: '/assets/images/2025_bristleconebranding-201.jpg',
    caption: 'Welcoming treatment clinic space in Northwest Denver',
    aspect: 'wide'
  },
  {
    src: '/assets/images/2025_bristleconebranding-223.jpg',
    caption: 'Gentle, sterile filiform acupuncture treatment',
    aspect: 'portrait'
  },
  {
    src: '/assets/images/2025_bristleconebranding-172.jpg',
    caption: 'Targeted myofascial cupping therapy',
    aspect: 'portrait'
  },
  {
    src: '/assets/images/2025_bristleconebranding-135.jpg',
    caption: 'Comprehensive TCM pulse and tongue diagnostic consultation',
    aspect: 'wide'
  },
  {
    src: '/assets/images/2025_bristleconebranding-252.jpg',
    caption: 'Customized herbal botanical dispensary formulations',
    aspect: 'portrait'
  },
  {
    src: '/assets/images/2025_bristleconebranding-188.jpg',
    caption: 'Celluma LED phototherapy and restorative care',
    aspect: 'portrait'
  }
];

export const GOOGLE_REVIEWS_SUMMARY = {
  rating: 5.0,
  reviewCount: 28,
  platform: 'Google Reviews',
  mapUrl: SITE_INFO.googleReviewsUrl,
};

export const FEATURED_REVIEWS = [
  {
    id: 1,
    author: 'Sarah M.',
    rating: 5,
    relativeTime: 'Verified Patient',
    category: 'Chronic Pain & Sciatica',
    treatment: 'Acupuncture & Cupping',
    text: "Corinne is incredible! I came in with severe lower back pain and sciatica that had been bothering me for months. After just a few treatments combining acupuncture and cupping, the pain decreased dramatically and I have my full mobility back. She truly listens to what is going on with your whole body.",
    highlight: 'Pain decreased dramatically and I have my full mobility back'
  },
  {
    id: 2,
    author: 'Michael T.',
    rating: 5,
    relativeTime: 'Verified Patient',
    category: 'Sports Injury & Bodywork',
    treatment: 'Orthopedic Acupuncture & Tui Na',
    text: "As an active runner and climber, I put my body through a lot of wear and tear. Corinne's deep anatomical knowledge, gentle needle technique, and integrative bodywork have been game changers for my shoulder recovery and knee stiffness. She is hands down the best acupuncturist in Denver.",
    highlight: 'Hands down the best acupuncturist in Denver'
  },
  {
    id: 3,
    author: 'Amanda K.',
    rating: 5,
    relativeTime: 'Verified Patient',
    category: 'Stress, Sleep & Nervous System',
    treatment: 'Restorative Acupuncture & Moxa',
    text: "Corinne is such a gifted, compassionate healer. She takes the time to thoroughly understand your health history and creates such a calming, serene environment. I was dealing with severe work burnout and insomnia—I leave every session feeling completely grounded and now sleep through the night.",
    highlight: 'Leave every session feeling completely grounded'
  },
  {
    id: 4,
    author: 'Jessica L.',
    rating: 5,
    relativeTime: 'Verified Patient',
    category: 'Digestive Health & Herbs',
    treatment: 'Acupuncture & Custom Herbal Formula',
    text: "I started seeing Corinne for chronic digestive issues and fatigue after trying so many conventional options without relief. Her combination of acupuncture, dietary guidance, and herbal formulas has transformed my gut health. I have more steady energy than I've had in years!",
    highlight: 'Transformed my gut health and steady energy'
  },
  {
    id: 5,
    author: 'David R.',
    rating: 5,
    relativeTime: 'Verified Patient',
    category: 'First-Time Acupuncture Patient',
    treatment: 'Initial Consultation & Acupuncture',
    text: "I was honestly a bit nervous about needles for my first acupuncture session, but Corinne explained every step with so much patience and care. The needles were virtually painless, and I actually fell asleep on the table! The clinic is spotless and welcoming. 10/10 recommend.",
    highlight: 'Needles were virtually painless, fell asleep on the table'
  },
  {
    id: 6,
    author: 'Elena P.',
    rating: 5,
    relativeTime: 'Verified Patient',
    category: "Women's Health & Hormones",
    treatment: 'Acupuncture & Lifestyle Counseling',
    text: "Corinne has been an essential part of my wellness routine for women's health and hormonal balance. Her holistic and thoughtful approach helped regulate my cycle naturally. Her warmth, knowledge of Chinese medicine, and intuitive touch are unmatched.",
    highlight: 'Warmth, knowledge of Chinese medicine, and intuitive touch'
  }
];

