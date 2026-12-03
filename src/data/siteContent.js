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
  appointmentUrl: 'https://app.acuityscheduling.com/schedule/c038d098',
  mapUrl: 'https://www.google.com/maps/place/Bristlecone+Wellness/@39.7824903,-105.0637295,17z/data=!4m16!1m9!3m8!1s0x876b87bb8aac0a0d:0xd0c6eabc6c0b1351!2s4704+N+Harlan+St+%23410,+Denver,+CO+80212!3b1!8m2!3d39.7825049!4d-105.0616094!10e3!16s%2Fg%2F11nsw6trh9!3m5!1s0x876b878c11f2bc1d:0xe8574de9fcbe7d52!8m2!3d39.7825049!4d-105.0616094!16s%2Fg%2F11gvwsrh3_?entry=ttu&g_ep=EgoyMDI2MTExOC4xIKXMDSoASAFQAw%3D%3D',
  mapEmbedUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3066.091395914041!2d-105.0637295!3d39.7824903!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x876b878c11f2bc1d%3A0xe8574de9fcbe7d52!2sBristlecone%20Wellness!5e0!3m2!1sen!2sus!4v1711000000000',
  instagramUrl: 'https://www.instagram.com/bristlecone_wellness/',
  facebookUrl: 'https://www.facebook.com/Bristlecone-Wellness-LLC-2036186099778852/',
  googleReviewsUrl: 'https://www.google.com/maps/place/Bristlecone+Wellness/@39.7824903,-105.0637295,17z/data=!4m16!1m9!3m8!1s0x876b87bb8aac0a0d:0xd0c6eabc6c0b1351!2s4704+N+Harlan+St+%23410,+Denver,+CO+80212!3b1!8m2!3d39.7825049!4d-105.0616094!10e3!16s%2Fg%2F11nsw6trh9!3m5!1s0x876b878c11f2bc1d:0xe8574de9fcbe7d52!8m2!3d39.7825049!4d-105.0616094!16s%2Fg%2F11gvwsrh3_?entry=ttu&g_ep=EgoyMDI2MTExOC4xIKXMDSoASAFQAw%3D%3D',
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
    "The name for this clinic was inspired by bristlecone pine trees. They are among the oldest living trees on Earth, some living over 4,000 years, which is about as ancient as Chinese Medicine itself. Thriving through harsh alpine elements, drought, and even lightning strikes, they symbolize endurance, longevity, and resilience.",
    "Our purpose at Bristlecone Wellness is to help you cultivate resilience in your own health. It is a space to connect with your body's innate ability to heal through the modalities of Traditional Chinese Medicine. Whether you are navigating chronic pain, recovering from an injury, dealing with fertility/women’s health issues, balancing digestion, or seeking emotional well-being, we help you restore balance and activate your body's natural capacity to thrive."
  ],
};

export const PRACTITIONER_BIO = {
  name: 'Corinne Lohss',
  credentials: 'L.Ac., MSOM, Dipl. Ac. (NCBAHM)',
  role: 'Founder & Licensed Acupuncturist',
  portraitImage: '/assets/images/headshot.jpg',
  bio: [
    "Corinne was drawn to Traditional Chinese Medicine by a desire to practice true whole-person healthcare, focusing on root causes rather than just managing symptoms. She earned her Master of Science in Oriental Medicine from Southwest Acupuncture College in Boulder in 2018, and is nationally board-certified (NCBAHM) and licensed in Colorado.",
    "Her treatments combine acupuncture, electric stimulation, cupping, gua sha, moxibustion, herbal medicine, and medical bodywork such as Shiatsu and Tui Na. With additional certifications in Thai massage and yoga instruction, Corinne brings a strong anatomical foundation and mindful touch to her clinical work.",
    "She focuses on sports and orthopedic injuries, chronic and acute pain, digestive health, women's health, and nervous system regulation, tailoring each treatment to meet you where you are."
  ],
  certifications: [
    'Master of Science in Oriental Medicine (SWAC Boulder, 2018)',
    'Licensed Acupuncturist (L.Ac.) - State of Colorado',
    'NCBAHM Board Certified Diplomat in Acupuncture',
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
    image: '/assets/images/2025_bristleconebranding-135.jpg',
    video: '/assets/videos/cupping.mp4',
    badge: 'Myofascial Release'
  },
  {
    id: 'moxibustion',
    name: 'Moxibustion (Moxa)',
    shortDesc: 'Gentle, deeply warming herb therapy using Artemisia Vulgaris (mugwort) to invigorate circulation and strengthen immunity.',
    fullDesc: 'Moxibustion is the therapeutic burning of dried Artemisia Vulgaris (mugwort) held safely above the skin or on needle handles. Moxa generates a penetrating infrared heat that relieves cold and damp joint pain, improves digestive peristalsis, and boosts immune response.',
    image: '/assets/images/2025_bristleconebranding-188.jpg',
    video: '/assets/videos/moxibustion.mp4',
    badge: 'Restorative Warmth'
  },
  {
    id: 'guasha',
    name: 'Gua Sha',
    shortDesc: 'Smooth instrument-assisted fascial scraping that clears stagnant fluids, softens tight muscles, and reduces acute pain.',
    fullDesc: 'Gua Sha is an instrument-assisted soft tissue therapy similar to modern Graston technique. Using a smooth jade or medical-grade tool, gentle strokes over lubricated skin clear fascial stagnation, improve microcirculation, and accelerate tissue recovery.',
    image: '/assets/images/2025_bristleconebranding-56.jpg',
    video: '/assets/videos/guasha.mp4',
    badge: 'Tissue Mobilization'
  },
  {
    id: 'tuina',
    name: 'Tui Na & Bodywork',
    shortDesc: 'Traditional Chinese medical massage incorporating acupressure, gentle traction, joint mobilization, and Thai massage stretches.',
    fullDesc: 'Tui Na is Chinese orthopedic bodywork targeting specific acupuncture points and muscular channels. Combined with Corinne\'s background in Thai massage and yoga, it relieves stubborn musculoskeletal tension and restores range of motion.',
    image: '/assets/images/2025_bristleconebranding-30.jpg',
    badge: 'Orthopedic Care'
  },
  {
    id: 'herbs',
    name: 'Chinese Herbal Medicine',
    shortDesc: 'Custom-tailored herbal formulas addressing internal imbalances, digestion, sleep, hormones, and vitality.',
    fullDesc: 'Chinese Herbal Medicine uses sophisticated, centuries-tested botanical formulations tailored precisely to your unique constitution and diagnostic pattern. Herbs are prescribed in high-potency granules, pills, or teas to provide ongoing support between visits.',
    image: '/assets/images/herbs.jpeg',
    badge: 'Botanical Medicine'
  },
  {
    id: 'celluma',
    name: 'Celluma LED Light Therapy',
    shortDesc: 'FDA-cleared medical LED phototherapy that reduces cellular inflammation and stimulates collagen synthesis.',
    fullDesc: 'Celluma LED light therapy delivers specific wavelengths of blue, red, and near-infrared light into target tissues. It stimulates cellular ATP production, decreases inflammatory cytokines, accelerates wound healing, and enhances skin health.',
    image: '/assets/images/celluma.jpeg',
    badge: 'Advanced Phototherapy'
  },
  {
    id: 'cosmetic',
    name: 'Cosmetic Acupuncture',
    shortDesc: 'Holistic facial rejuvenation using needling and light therapy to tone facial muscles and boost collagen.',
    fullDesc: 'A natural, non-invasive alternative to cosmetic procedures. Gentle facial needling stimulates local collagen and elastin production while balancing internal constitutional health, resulting in radiant, toned, and refreshed skin.',
    image: '/assets/images/2025_bristleconebranding-25.jpg',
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
      'Long COVID symptoms',
      'Autoimmune condition management',
      'Chronic low energy and chronic fatigue'
    ]
  }
];

export const PRICING_PLANS = [
  {
    name: 'Initial Consultation & Treatment',
    duration: '75 Minutes',
    price: '$140',
    description: 'For new patients to the clinic. Includes an in-depth health history intake, pulse & tongue diagnosis, custom treatment plan, and full acupuncture session.',
    features: [
      'Comprehensive holistic health evaluation',
      'Tongue and radial pulse TCM diagnosis',
      'Full personalized acupuncture treatment',
      'May include cupping, moxa, electric stimulation, ear seeds, or bodywork as indicated',
      'Personalized dietary and herbal recommendations',
      '24-hour follow-up check-in'
    ],
    popular: true,
    bookingLink: 'https://app.acuityscheduling.com/schedule/c038d098/appointment/8227890'
  },
  {
    name: 'Acupuncture Follow-Up',
    duration: '60 Minutes',
    price: '$95',
    description: 'A personalized ongoing treatment tailored to your current constitution, symptoms, and healing progression.',
    features: [
      'Check-in and symptom progression review',
      'Targeted acupuncture point prescription',
      'Integrated cupping, gua sha, moxa, electric stimulation, ear seeds, or bodywork as needed',
      'Ongoing herbal and lifestyle adjustments',
      'Cupping only 30 minute appointments available for established patients for $50'
    ],
    popular: false,
    bookingLink: 'https://app.acuityscheduling.com/schedule/c038d098/appointment/8227899'
  },
  {
    name: 'Acupuncture + Celluma LED',
    duration: '60 Minutes',
    price: '$110',
    description: 'Combines full acupuncture with the healing benefits of FDA-cleared Celluma medical phototherapy for boosted recovery.',
    features: [
      'Complete acupuncture treatment',
      'Targeted 30-min Celluma LED light therapy',
      'Reduces joint & muscle inflammation faster',
      'Stimulates cellular ATP and collagen repair'
    ],
    popular: false,
    bookingLink: 'https://app.acuityscheduling.com/schedule/c038d098/appointment/11978641'
  },
  {
    name: 'Cosmetic Facial Acupuncture',
    duration: '75 Minutes',
    price: '$170',
    description: 'Facial acupuncture and Celluma LED therapy designed to improve skin complexion, fine lines, and facial muscle tone.',
    features: [
      'Facial needling and constitutional body needles',
      'Gentle facial gua sha & jade rolling',
      'Celluma LED light rejuvenation treatment',
      'Non-invasive, natural glow with no downtime',
      '10% discount offered for 10 pack purchase'
    ],
    popular: false,
    bookingLink: 'https://app.acuityscheduling.com/schedule/c038d098/appointment/11977707'
  },
  {
    name: 'Herb Consult',
    duration: '30 Minutes',
    price: '$55',
    priceNote: '+ cost of herbs',
    description: 'A 30-minute appointment for established patients to evaluate internal health patterns and prescribe custom botanical formulas.',
    features: [
      'For established patients only',
      'Detailed TCM diagnostic intake, tongue, and pulse assessment',
      'Customized Chinese herbal formula prescription',
      'High-potency granules, capsules, or topical formulas'
    ],
    popular: false,
    bookingLink: 'https://app.acuityscheduling.com/schedule/c038d098/appointment/8227912'
  },
  {
    name: 'Body Work',
    duration: '60 or 90 Minutes',
    price: '$100 / $135',
    description: 'A hands on session offering a customized combination of Asian body work styles including Tui Na, Shiatsu and Thai Yoga Massage.',
    features: [
      'For established patients only',
      'Chinese medical massage (Tui Na) applied to acupuncture points',
      'Assisted Thai stretching and joint mobilization',
      'Deep acupressure and structural tension release',
      'Ideal for needle-sensitive patients or musculoskeletal complaints',
      'Available in 60-min ($100) or 90-min ($135) sessions'
    ],
    popular: false,
    callToSchedule: true
  }
];

export const FAQS = [
  {
    question: 'What is acupuncture and how does it work?',
    answer: "Acupuncture is an ancient modality of Traditional Chinese Medicine that involves the insertion of sterile, single-use, hair-thin filiform needles into specific energetic and anatomical points on the body. Modern Western medical research demonstrates that acupuncture stimulates peripheral nerves, reduces local and systemic inflammation, triggers the release of endorphins and neurotransmitters, and improves blood flow. In Chinese Medicine theory, acupuncture regulates the flow of Qi (vital energy) through channels called meridians, clearing stagnation where there is pain and nourishing areas that are depleted."
  },
  {
    question: 'Will it hurt?',
    answer: "Acupuncture needles are exceptionally thin, scarcely thicker than a strand of human hair. Unlike hollow hypodermic needles used for drawing blood or injections, acupuncture needles are solid and flexible, gently parting the tissue. Most patients feel very little upon insertion. You may experience a slight initial tap, followed by a sensation of warmth, heaviness, tingling, or a pleasant dull ache known as 'De Qi' (the arrival of Qi). Most people find the treatment deeply calming and frequently fall into a peaceful nap on the table."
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
    answer: "Please arrive 5 to 10 minutes before your scheduled appointment so you can decompress, enjoy complimentary herbal tea or water, and settle in without feeling rushed. Wear loose, comfortable clothing that can easily be rolled up past the elbows and knees. We recommend having a light meal or snack 1 to 2 hours prior; avoid coming on an empty stomach, excessively fatigued, or after consuming alcohol or recreational substances."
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
    id: 'clinic-care-92',
    src: '/assets/images/2025_bristleconebranding-92.jpg',
    alt: 'Bristlecone Wellness clinical care and holistic acupuncture',
    type: 'image',
    aspect: 'portrait'
  },
  {
    id: 'treatment-room-293',
    src: '/assets/images/2025_bristleconebranding-293.jpg',
    alt: 'Serene clinic treatment room in Northwest Denver',
    type: 'image',
    aspect: 'landscape'
  },
  {
    id: 'herbal-dispensary-252',
    src: '/assets/images/2025_bristleconebranding-252.jpg',
    alt: 'Custom botanical herbal formulations and dispensary',
    type: 'image',
    aspect: 'portrait'
  },
  {
    id: 'client-session-video',
    src: '/assets/images/clientwork_poster.jpg',
    video: '/assets/videos/clientwork.mp4',
    alt: 'Clinical assessment and treatment in motion',
    type: 'video',
    badge: 'Watch Session in Motion',
    aspect: 'landscape'
  },
  {
    id: 'cosmetic-care-36',
    src: '/assets/images/2025_bristleconebranding-36.jpg',
    alt: 'Gentle facial rejuvenation acupuncture',
    type: 'image',
    aspect: 'portrait'
  },
  {
    id: 'acupuncture-classic',
    src: '/assets/images/accupuncture.jpeg',
    alt: 'Precise therapeutic acupuncture treatment',
    type: 'image',
    aspect: 'landscape'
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
    author: 'Kristina F.',
    rating: 5,
    category: 'Pain Relief & Bodywork',
    treatment: 'Acupuncture & Bodywork',
    text: "Corinne is incredibly talented, thoughtful, and genuinely cares about helping her patients feel better. Every session is thorough, and she takes the time to really listen and understand what's going on before creating a treatment plan. I've had the best results with her of any acupuncturist I've seen. I consistently leave feeling better, and her treatments have made a huge difference in my overall well-being. Her bodywork is also exceptional—it has helped relieve my shoulder and back pain more than I expected. If you're looking for someone who is kind, knowledgeable, and truly invested in your health, you won't find anyone better.",
    highlight: "I've had the best results with her of any acupuncturist I've seen"
  },
  {
    id: 2,
    author: 'Melissa B.',
    rating: 5,
    category: 'Stress & Holistic Care',
    treatment: 'Personalized Holistic Care',
    text: "I've been seeing Cori for acupuncture and couldn't be more grateful for the care she provides. She's incredibly thorough, attentive, and truly listens to my concerns. Each session feels personalized—she takes her time to make sure everything is addressed and that I leave feeling better, both physically and mentally. You can tell she genuinely cares about her patients’ wellness, not just symptoms. Highly recommend Cori to anyone looking for thoughtful, holistic care.",
    highlight: 'Each session feels personalized and she truly listens to my concerns'
  },
  {
    id: 3,
    author: 'Alexis A.',
    rating: 5,
    category: 'Stress & Holistic Care',
    treatment: 'Traditional Chinese Medicine',
    text: "I can't recommend Corinne highly enough! She truly prioritizes her patients’ well-being, taking the time to listen and understand individual needs before tailoring treatments accordingly. Her knowledge and expertise in Chinese medicine are evident in the incredible care she provides. Not only is she skilled and thorough, but she also creates a warm and welcoming environment that makes every visit a positive experience. I always leave feeling better—both physically and mentally—knowing I’m in such capable hands. If you're looking for a practitioner who genuinely cares and does an amazing job, look no further!",
    highlight: 'Creates a warm, welcoming environment that makes every visit a positive experience'
  },
  {
    id: 4,
    author: 'Scott P.',
    rating: 5,
    category: 'Pain Relief & Bodywork',
    treatment: 'Acupuncture & Cupping',
    text: "Finding an acupuncturist who genuinely cares, is kind, and highly skilled, is so tough these days! Cori is all of these things and more! I have been going to see her for years now and every time I leave after an appointment, I have learned something new and feel like a new person. Honestly, I was very skeptical about acupuncture before seeing her, but Cori helped explain everything and made me feel safe/comfortable on my first visit. I never feel like just a number in her office. She spends the time needed with me which I appreciate. On top of just acupuncture, she always helps me with cupping too. Her rates are hard to beat as well for the dedication she puts into each appointment. Highly recommended!",
    highlight: 'Every time I leave after an appointment, I feel like a new person'
  },
  {
    id: 5,
    author: 'Marni C.',
    rating: 5,
    category: 'Pain Relief & Bodywork',
    treatment: 'Ongoing Restorative Care',
    text: "Corinne is so wonderful. I have been going to Bristlecone for a year now and my body has felt so much better overall. She is intuitive, great at listening to and addressing concerns and deeply cares about her client’s wellbeing. I plan to continue seeing her for treatment for as long as I can!",
    highlight: 'Intuitive, great at listening, and deeply cares about her client’s wellbeing'
  }
];

