// Central easy-to-edit data file for Volt Athletics.
// Update brand details, contact links, pricing, schedules, coaches, and legal copy here.

export const IMAGES = {
  heroStrength: '/src/assets/images/hero_gym_strength_1797620851097.jpg',
  groupHiit: '/src/assets/images/group_hiit_class_1797620851490.jpg',
  personalTraining: '/src/assets/images/personal_training_coach_1797620851855.jpg',
  yogaMobility: '/src/assets/images/yoga_mobility_studio_1797620852072.jpg',
  facilityFloor: '/src/assets/images/facility_equipment_floor_1797620851327.jpg',
  nutritionPrep: '/src/assets/images/healthy_nutrition_prep_1797620851606.jpg',
} as const;

export const SITE = {
  businessName: 'Volt Athletics',
  shortName: 'VOLT',
  tagline: 'Stronger Every Day.',
  cityState: 'Austin, TX',
  serviceArea: 'Austin, TX and surrounding areas, plus online coaching nationwide',
  phoneDisplay: '(555) 123-4567',
  phoneHref: 'tel:+15551234567',
  smsHref: 'sms:+15551234567',
  email: 'hello@voltathletics.example',
  emailHref: 'mailto:hello@voltathletics.example',
  instagramHandle: '@voltathletics.atx',
  address: '420 Congress Ave, Suite 100, Austin, TX 78701',
  addressStreet: '420 Congress Ave, Suite 100',
  addressCityStateZip: 'Austin, TX 78701',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=420+Congress+Ave+Suite+100+Austin+TX+78701',
  parkingInfo:
    'Validated 2-hour garage parking off W 5th St, dedicated bike racks at the front plaza, and 4 EV charging stalls.',
  hours: {
    weekdays: 'Mon–Fri: 5:00 AM – 10:00 PM',
    weekends: 'Sat–Sun: 7:00 AM – 7:00 PM',
  },
  certifications: ['NASM', 'ACE', 'ACSM', 'NSCA', 'CPR-AED', 'Insured'],
  socialLinks: [
    { name: 'Instagram', url: 'https://instagram.com/voltathletics.example' },
    { name: 'Facebook', url: 'https://facebook.com/voltathletics.example' },
    { name: 'TikTok', url: 'https://tiktok.com/@voltathletics.example' },
    { name: 'YouTube', url: 'https://youtube.com/@voltathletics.example' },
    { name: 'Google Business', url: 'https://www.google.com/maps/search/?api=1&query=Volt+Athletics+Austin+TX' },
    { name: 'Yelp', url: 'https://www.yelp.com/search?find_desc=Volt+Athletics&find_loc=Austin%2C+TX' },
    { name: 'Strava', url: 'https://www.strava.com/clubs/voltathletics-example' },
  ],
  disclaimers: {
    medical:
      'Consult your physician before beginning any exercise program. Information on this website is for general educational purposes and is not medical advice.',
    results:
      'Individual results vary and are not guaranteed. Testimonials reflect individual experiences.',
    resultsPhotos:
      'Individual results vary. Photos shown are of real clients who consented to share. Results depend on effort, nutrition, and other factors.',
    membership:
      'Membership terms, fees, and cancellation requirements apply. Please review the Membership Terms before enrolling.',
    healthFormNotice: 'Please do not include sensitive health information in this form.',
    nutritionMedical:
      'Nutrition content is for general educational purposes only and is not medical advice or a substitute for care from a licensed physician or registered dietitian.',
    calculatorEstimate:
      'All calculator outputs are estimates for general informational purposes only and do not constitute medical, diagnostic, or clinical advice.',
  },
  metrics: [
    { label: 'Active Members', value: 1450, suffix: '+' },
    { label: '5-Star Reviews', value: 640, suffix: '+' },
    { label: 'Weekly Classes', value: 72, suffix: '' },
    { label: 'Years in Austin', value: 9, suffix: '' },
  ],
  heroTrustPoints: [
    'Certified Coaches',
    'Beginner Friendly',
    'No Long-Term Contract Options',
    'Free Trial Pass',
    'Real Results',
  ],
} as const;

export interface Program {
  slug: string;
  title: string;
  shortDescription: string;
  longDescription: string;
  category: string;
  sessionLength: string;
  level: string;
  image: string;
  included: string[];
  whoItsFor: string[];
  sampleWeek: Array<{ day: string; focus: string }>;
  faqs: Array<{ q: string; a: string }>;
}

export const PROGRAMS: Program[] = [
  {
    slug: 'personal-training',
    title: 'Personal Training',
    shortDescription: 'One-on-one coaching tailored to your strength, body composition, and schedule.',
    longDescription:
      'Work directly with a nationally certified coach who designs every rep around your movement history, schedule, and goals. Sessions include live form feedback, progressive overload tracking, and weekly habit accountability.',
    category: '1-on-1 Coaching',
    sessionLength: '55 min',
    level: 'All Levels',
    image: IMAGES.personalTraining,
    included: [
      'Full movement screen and baseline strength check',
      'Custom 12-week progressive training plan',
      'Bi-weekly body composition and progress reviews',
      'Direct coach messaging between sessions',
      'Full access to recovery lounge on training days',
    ],
    whoItsFor: [
      'Beginners who want safe, confident technique from day one',
      'Busy professionals maximizing results in 2–4 hours per week',
      'Lifters breaking past strength or physique plateaus',
      'Adults returning to exercise after time away',
    ],
    sampleWeek: [
      { day: 'Monday', focus: 'Lower-body strength & hip mobility' },
      { day: 'Wednesday', focus: 'Upper-body push/pull & core stability' },
      { day: 'Friday', focus: 'Total-body athletic power & conditioning' },
      { day: 'Saturday', focus: 'Optional guided recovery walk or yoga flow' },
    ],
    faqs: [
      {
        q: 'Do I need to be in shape before starting personal training?',
        a: 'No. Every plan starts at your current baseline with scalable weights and movements.',
      },
      {
        q: 'Can I share sessions with a partner?',
        a: 'Yes, semi-private 2-on-1 coaching is available through our front desk.',
      },
    ],
  },
  {
    slug: 'group-classes',
    title: 'Group Classes',
    shortDescription: 'Coach-led small groups built around structured strength, sweat, and community energy.',
    longDescription:
      'Capped at 16 athletes per session so every coach knows your name, cues your form, and pushes you appropriately. Our rotating training blocks build measurable fitness without random exhaustion workouts.',
    category: 'Small Group',
    sessionLength: '50 min',
    level: 'All Levels',
    image: IMAGES.groupHiit,
    included: [
      'Coach-led warm-up, main block, and cool-down',
      'Scaled weights and low-impact options for every station',
      'Real-time pacing guidance and movement modifications',
      '72 classes weekly across early morning, midday, and evening',
    ],
    whoItsFor: [
      'People who thrive on team accountability and great music',
      'Members who want effective programming without guesswork',
      'Athletes mixing lifting days with aerobic conditioning',
    ],
    sampleWeek: [
      { day: 'Monday', focus: 'Strength Lab: Squat & Overhead Press' },
      { day: 'Tuesday', focus: 'MetCon 50: Row, Kettlebell & Sled Intervals' },
      { day: 'Thursday', focus: 'Engine Builder: Tempo Bike & Core' },
      { day: 'Saturday', focus: 'Partner WOD: Team Conditioning Challenge' },
    ],
    faqs: [
      {
        q: 'How far in advance should I reserve a spot?',
        a: 'Popular 6:00 AM and 5:30 PM slots fill fastest. Booking 2–3 days ahead is recommended.',
      },
    ],
  },
  {
    slug: 'strength-and-conditioning',
    title: 'Strength & Conditioning',
    shortDescription: 'Barbell progression, unilateral power, and sled conditioning for total-body resilience.',
    longDescription:
      'Structured 8-week strength cycles pairing compound lifts (squat, deadlift, bench, row) with athletic sled work, carries, and aerobic pacing. Track real numbers week over week.',
    category: 'Barbell & Power',
    sessionLength: '60 min',
    level: 'Beginner to Advanced',
    image: IMAGES.heroStrength,
    included: [
      'Dedicated power rack and calibrated bumper plates',
      'Periodized 8-week training blocks with deload weeks',
      'Barbell technique clinics every Saturday morning',
      'Optional one-rep max testing milestones',
    ],
    whoItsFor: [
      'Lifters ready to build measurable muscle and strength',
      'Runners and recreational athletes boosting durability',
      'Anyone seeking structured progression over random workouts',
    ],
    sampleWeek: [
      { day: 'Monday', focus: 'Back Squat + Posterior Chain Accessories' },
      { day: 'Wednesday', focus: 'Bench Press + Upper Back & Carries' },
      { day: 'Friday', focus: 'Deadlift + Turf Sled Sprint Intervals' },
    ],
    faqs: [
      {
        q: 'Are there dumbbells and machines too?',
        a: 'Yes, alongside our 10 competition racks you have full dumbbell runs, cables, and specialty bars.',
      },
    ],
  },
  {
    slug: 'hiit',
    title: 'HIIT',
    shortDescription: 'Focused 45-minute metabolic intervals that boost endurance and burn energy efficiently.',
    longDescription:
      'Smart high-intensity interval training engineered with purposeful work-to-rest ratios using Concept2 rowers, SkiErgs, kettlebells, assault bikes, and turf lanes.',
    category: 'Conditioning',
    sessionLength: '45 min',
    level: 'All Levels',
    image: IMAGES.groupHiit,
    included: [
      'Dynamic joint prep before every high-output block',
      'Clear interval timers and heart-rate effort zones',
      'Low-impact swaps for every jumping movement',
      'Cooldown mobility and breathwork finish',
    ],
    whoItsFor: [
      'Time-crunched members wanting maximum output in 45 minutes',
      'Athletes training for HYROX, Spartan, or 5K/10K events',
      'Anyone looking to raise aerobic capacity',
    ],
    sampleWeek: [
      { day: 'Tuesday', focus: 'EMOM 45: KB Swings, Erg Rows & Core' },
      { day: 'Thursday', focus: 'Threshold Loops: Sled Push & Bike Sprints' },
      { day: 'Saturday', focus: 'Team Relay Conditioning' },
    ],
    faqs: [
      {
        q: 'Do I have to do burpees or high-impact jumps?',
        a: 'Never. Every station includes joint-friendly alternatives like bike sprints, step-ups, or sled marches.',
      },
    ],
  },
  {
    slug: 'yoga-and-pilates',
    title: 'Yoga & Pilates',
    shortDescription: 'Sunlit flow, mat pilates core work, and guided mobility to keep joints strong and loose.',
    longDescription:
      'Balance heavy lifting and desk hours inside our pale-oak daylight studio. Classes blend slow strength vinyasa, deep hip/shoulder mobility, and controlled mat pilates.',
    category: 'Mobility & Core',
    sessionLength: '50 min',
    level: 'All Levels',
    image: IMAGES.yogaMobility,
    included: [
      'Complimentary Manduka mats, cork blocks, and straps',
      'Small class size for hands-on alignment guidance',
      'Heated recovery flow and unheated morning options',
      'Breathwork sessions for nervous system down-regulation',
    ],
    whoItsFor: [
      'Lifters and runners working on range of motion',
      'Desk workers easing tight hips, shoulders, and lower back',
      'Anyone building steady core control and balance',
    ],
    sampleWeek: [
      { day: 'Monday', focus: 'Morning Flow & Spine Mobility' },
      { day: 'Wednesday', focus: 'Mat Pilates Core & Glute Control' },
      { day: 'Sunday', focus: 'Deep Restore & Breathwork' },
    ],
    faqs: [
      {
        q: 'Should I bring my own mat?',
        a: 'You are welcome to, or use our sanitized studio mats and props at no charge.',
      },
    ],
  },
  {
    slug: 'weight-loss-coaching',
    title: 'Weight Loss Coaching',
    shortDescription: 'Sustainable fat-loss plans combining strength training, protein habits, and weekly check-ins.',
    longDescription:
      'Skip crash diets. We pair realistic daily step and nutrition targets with strength training that preserves lean muscle while building routines you can keep long-term.',
    category: 'Coaching & Habits',
    sessionLength: 'Weekly Check-In + 3x Training',
    level: 'Beginner Friendly',
    image: IMAGES.nutritionPrep,
    included: [
      'Realistic calorie and protein guideline targets',
      'Weekly coach review and troubleshooting call',
      'Simple grocery and high-protein meal prep guides',
      'Supportive small-group accountability cohort',
    ],
    whoItsFor: [
      'Adults tired of yo-yo diets and extreme restrictions',
      'Anyone aiming to drop body fat while keeping strength',
      'Members who need consistent structure and feedback',
    ],
    sampleWeek: [
      { day: 'Daily', focus: 'Protein target + 8,000–10,000 steps' },
      { day: 'Mon / Wed / Fri', focus: 'Full-body strength training' },
      { day: 'Sunday', focus: '15-min habit check-in & week prep' },
    ],
    faqs: [
      {
        q: 'Do you prescribe strict meal plans?',
        a: 'No. We focus on flexible, educational nutrition habits and recommend a registered dietitian for medical nutrition needs.',
      },
    ],
  },
  {
    slug: 'online-coaching',
    title: 'Online Coaching',
    shortDescription: 'Custom programming, video form checks, and weekly check-ins anywhere in the United States.',
    longDescription:
      'Train from your home gym or local club with a Volt coach in your pocket. Includes tailored workouts, exercise video demos, lift form feedback, and structured progress tracking.',
    category: 'Remote Nationwide',
    sessionLength: 'Async + Weekly Video Loom',
    level: 'All Levels',
    image: IMAGES.facilityFloor,
    included: [
      'Custom training app tailored to your exact equipment',
      'Unlimited video form review clips from your coach',
      'Weekly written or video check-in with plan adjustments',
      'Nationwide U.S. time-zone support',
    ],
    whoItsFor: [
      'Frequent travelers or remote workers outside Austin',
      'Home-gym owners who want expert programming',
      'Self-motivated athletes wanting coach accountability',
    ],
    sampleWeek: [
      { day: 'Mon–Thu', focus: 'App-guided workouts with demo videos' },
      { day: 'Friday', focus: 'Submit form clips for coach feedback' },
      { day: 'Sunday', focus: 'Weekly check-in & next-week progression' },
    ],
    faqs: [
      {
        q: 'What equipment do I need for online coaching?',
        a: 'Your coach builds around whatever you have—full gym, dumbbells only, bands, or bodyweight.',
      },
    ],
  },
  {
    slug: 'youth-and-seniors-fitness',
    title: 'Youth & Seniors Fitness',
    shortDescription: 'Age-appropriate coaching focused on athleticism for teens and longevity for active adults 55+.',
    longDescription:
      'Dedicated small-group tracks designed safely around developing athletes (ages 12–17 with guardian consent) and active adults (55+) emphasizing balance, bone density, and joint confidence.',
    category: 'Specialty Tracks',
    sessionLength: '45 min',
    level: 'Beginner Friendly',
    image: IMAGES.personalTraining,
    included: [
      'Youth speed, agility, and foundational lift mechanics',
      'Active Adults 55+ balance, strength, and fall-prevention track',
      'Extra-small coach-to-member ratios (max 8:1)',
      'Warm, supportive, non-intimidating atmosphere',
    ],
    whoItsFor: [
      'Middle & high school athletes building safe strength habits',
      'Adults 55+ staying mobile, strong, and independent',
      'Families looking for one trustworthy gym for all generations',
    ],
    sampleWeek: [
      { day: 'Tue / Thu 4:00 PM', focus: 'Youth Foundations (Ages 12–17)' },
      { day: 'Mon / Wed / Fri 10:00 AM', focus: 'Active Strong 55+' },
    ],
    faqs: [
      {
        q: 'Is guardian permission required for teens?',
        a: 'Yes. Members under 18 require a signed parent/guardian waiver and orientation.',
      },
    ],
  },
];

export const GOAL_LINKS = [
  { label: 'Lose Weight', subtitle: 'Sustainable fat loss & energy', to: '/programs/weight-loss-coaching' },
  { label: 'Build Muscle', subtitle: 'Hypertrophy & structured lifting', to: '/programs/strength-and-conditioning' },
  { label: 'Get Stronger', subtitle: '1-on-1 progressive barbell coaching', to: '/programs/personal-training' },
  { label: 'Improve Mobility', subtitle: 'Yoga, pilates & joint longevity', to: '/programs/yoga-and-pilates' },
  { label: 'Train for an Event', subtitle: 'HIIT, 5K, half-marathon & HYROX', to: '/programs/hiit' },
];

export const HOW_IT_WORKS = [
  {
    step: '01',
    title: 'Free Consultation',
    description: 'Tour the gym, meet a coach, and share your schedule, goals, and training background.',
  },
  {
    step: '02',
    title: 'Custom Plan',
    description: 'We map out the right mix of classes, personal training, or online coaching for your pace.',
  },
  {
    step: '03',
    title: 'Train With Coaches',
    description: 'Show up to focused, energizing sessions where every rep is guided and safely scaled.',
  },
  {
    step: '04',
    title: 'Track Your Progress',
    description: 'Measure strength lifts, consistency, and energy every 4–6 weeks so momentum sticks.',
  },
];

export interface MembershipTier {
  id: string;
  name: string;
  tagline: string;
  monthlyPrice: number;
  sixMonthPrice: number;
  twelveMonthPrice: number;
  popular?: boolean;
  features: string[];
  enrollmentFee: number;
}

export const MEMBERSHIP_TIERS: MembershipTier[] = [
  {
    id: 'basic',
    name: 'Basic',
    tagline: 'Full-floor access for independent lifters',
    monthlyPrice: 89,
    sixMonthPrice: 79,
    twelveMonthPrice: 69,
    enrollmentFee: 49,
    features: [
      'Unlimited open gym access (5 AM–10 PM weekdays)',
      'Power racks, turf lane, dumbbells & cardio zone',
      'Locker rooms, rain showers & towel service',
      '1 complimentary onboarding movement screen',
    ],
  },
  {
    id: 'plus',
    name: 'Plus',
    tagline: 'Unlimited classes + full gym floor',
    monthlyPrice: 169,
    sixMonthPrice: 154,
    twelveMonthPrice: 139,
    popular: true,
    enrollmentFee: 29,
    features: [
      'Everything in Basic open gym access',
      'Unlimited small-group Strength, HIIT & Yoga classes',
      '2 guest passes per month',
      'Quarterly body composition & strength check-in',
      'Infrared sauna & cold-plunge access',
    ],
  },
  {
    id: 'elite',
    name: 'Elite',
    tagline: 'All-access training, coaching & recovery',
    monthlyPrice: 279,
    sixMonthPrice: 259,
    twelveMonthPrice: 239,
    enrollmentFee: 0,
    features: [
      'Everything in Plus unlimited classes & recovery',
      '2 private 1-on-1 personal training sessions / month',
      'Monthly nutrition & habit check-in',
      'Dedicated laundry locker & priority class booking',
      '15% off workshops, challenges & gym apparel',
    ],
  },
];

export const PLAN_COMPARISON_ROWS = [
  { feature: 'Open gym & turf floor access', basic: 'Yes', plus: 'Yes', elite: 'Yes' },
  { feature: 'Small-group Strength & HIIT classes', basic: 'Drop-in ($28)', plus: 'Unlimited', elite: 'Unlimited' },
  { feature: 'Yoga, Pilates & Mobility studio', basic: 'Drop-in ($24)', plus: 'Unlimited', elite: 'Unlimited' },
  { feature: 'Infrared sauna & recovery lounge', basic: 'Add-on', plus: 'Included', elite: 'Included' },
  { feature: '1-on-1 Personal Training sessions', basic: 'Member rate', plus: '10% off', elite: '2 / month included' },
  { feature: 'Monthly guest passes', basic: '—', plus: '2 / month', elite: '4 / month' },
  { feature: 'Enrollment fee (waived on promos)', basic: '$49', plus: '$29', elite: '$0' },
  { feature: 'Month-to-month flexibility', basic: 'Yes', plus: 'Yes', elite: 'Yes' },
];

export const PT_PACKAGES = [
  {
    name: 'Single Session',
    sessions: 1,
    totalPrice: 115,
    perSession: 115,
    note: 'Great for technique tune-ups or trying 1-on-1 coaching.',
  },
  {
    name: '5-Pack',
    sessions: 5,
    totalPrice: 525,
    perSession: 105,
    note: 'Build momentum with flexible scheduling over 60 days.',
  },
  {
    name: '10-Pack',
    sessions: 10,
    totalPrice: 950,
    perSession: 95,
    note: 'Our most popular pack for measurable strength progress.',
    popular: true,
  },
  {
    name: 'Monthly Unlimited',
    sessions: 12,
    totalPrice: 990,
    perSession: 82,
    note: 'Up to 3 private sessions per week plus full Plus gym access.',
  },
];

export interface GymClass {
  id: string;
  day: 'Mon' | 'Tue' | 'Wed' | 'Thu' | 'Fri' | 'Sat' | 'Sun';
  time: string;
  timeOfDay: 'Morning' | 'Midday' | 'Evening';
  duration: string;
  title: string;
  type: 'Strength' | 'HIIT' | 'Yoga & Pilates' | 'Conditioning';
  coach: string;
  spotsLeft: number;
  capacity: number;
  level: string;
  description: string;
}

export const INITIAL_CLASS_SCHEDULE: GymClass[] = [
  {
    id: 'c1',
    day: 'Mon',
    time: '6:00 AM',
    timeOfDay: 'Morning',
    duration: '55 min',
    title: 'Foundations Strength Lab',
    type: 'Strength',
    coach: 'Maya Lin',
    spotsLeft: 4,
    capacity: 16,
    level: 'All Levels',
    description: 'Lower-body barbell squat progression paired with sled pushes and core work.',
  },
  {
    id: 'c2',
    day: 'Mon',
    time: '12:00 PM',
    timeOfDay: 'Midday',
    duration: '45 min',
    title: 'Lunch Hour HIIT 45',
    type: 'HIIT',
    coach: 'Devon Brooks',
    spotsLeft: 6,
    capacity: 16,
    level: 'All Levels',
    description: 'High-output kettlebell, SkiErg, and rower intervals designed to beat the clock.',
  },
  {
    id: 'c3',
    day: 'Mon',
    time: '5:30 PM',
    timeOfDay: 'Evening',
    duration: '50 min',
    title: 'Power Vinyasa Flow',
    type: 'Yoga & Pilates',
    coach: 'Elena Morales',
    spotsLeft: 5,
    capacity: 18,
    level: 'All Levels',
    description: 'Energizing breath-led flow targeting tight hips, shoulders, and spine mobility.',
  },
  {
    id: 'c4',
    day: 'Tue',
    time: '6:30 AM',
    timeOfDay: 'Morning',
    duration: '50 min',
    title: 'Volt MetCon Engine',
    type: 'Conditioning',
    coach: 'Devon Brooks',
    spotsLeft: 3,
    capacity: 16,
    level: 'Intermediate',
    description: 'Sustained aerobic intervals across assault bikes, turf carries, and wall balls.',
  },
  {
    id: 'c5',
    day: 'Tue',
    time: '6:00 PM',
    timeOfDay: 'Evening',
    duration: '55 min',
    title: 'Upper Body Push & Pull',
    type: 'Strength',
    coach: 'Marcus Carter',
    spotsLeft: 7,
    capacity: 16,
    level: 'All Levels',
    description: 'Dumbbell incline press, weighted rows, and scapular stability circuits.',
  },
  {
    id: 'c6',
    day: 'Wed',
    time: '7:00 AM',
    timeOfDay: 'Morning',
    duration: '50 min',
    title: 'Mat Pilates & Core Control',
    type: 'Yoga & Pilates',
    coach: 'Elena Morales',
    spotsLeft: 2,
    capacity: 16,
    level: 'All Levels',
    description: 'Low-impact deep core, glute endurance, and postural alignment work.',
  },
  {
    id: 'c7',
    day: 'Wed',
    time: '12:15 PM',
    timeOfDay: 'Midday',
    duration: '45 min',
    title: 'EMOM Sweat Express',
    type: 'HIIT',
    coach: 'Maya Lin',
    spotsLeft: 8,
    capacity: 16,
    level: 'Beginner Friendly',
    description: 'Every-minute-on-the-minute station training with built-in recovery cues.',
  },
  {
    id: 'c8',
    day: 'Thu',
    time: '5:30 PM',
    timeOfDay: 'Evening',
    duration: '60 min',
    title: 'Deadlift & Turf Power',
    type: 'Strength',
    coach: 'Marcus Carter',
    spotsLeft: 4,
    capacity: 14,
    level: 'All Levels',
    description: 'Trap-bar and conventional deadlifts paired with explosive turf sled sprints.',
  },
  {
    id: 'c9',
    day: 'Fri',
    time: '6:00 AM',
    timeOfDay: 'Morning',
    duration: '45 min',
    title: 'Friday Finisher HIIT',
    type: 'HIIT',
    coach: 'Devon Brooks',
    spotsLeft: 5,
    capacity: 16,
    level: 'All Levels',
    description: 'Upbeat partner intervals to head into the weekend energized.',
  },
  {
    id: 'c10',
    day: 'Sat',
    time: '9:00 AM',
    timeOfDay: 'Morning',
    duration: '60 min',
    title: 'Weekend Team WOD',
    type: 'Conditioning',
    coach: 'Maya Lin',
    spotsLeft: 9,
    capacity: 20,
    level: 'All Levels',
    description: 'High-energy community team workout with scaling for every fitness level.',
  },
  {
    id: 'c11',
    day: 'Sun',
    time: '10:30 AM',
    timeOfDay: 'Morning',
    duration: '50 min',
    title: 'Sunday Restore & Mobility',
    type: 'Yoga & Pilates',
    coach: 'Elena Morales',
    spotsLeft: 6,
    capacity: 18,
    level: 'All Levels',
    description: 'Slow deep stretching, foam rolling, and guided breathwork to reset for Monday.',
  },
];

export interface Trainer {
  slug: string;
  name: string;
  initials: string;
  title: string;
  certifications: string[];
  specialties: string[];
  experienceYears: number;
  bio: string;
  philosophy: string;
  instagramUrl: string;
  image?: string;
  accentColor: string;
}

export const TRAINERS: Trainer[] = [
  {
    slug: 'maya-lin',
    name: 'Maya Lin',
    initials: 'ML',
    title: 'Head Strength Coach & Co-Founder',
    certifications: ['NSCA-CSCS', 'USA Weightlifting L1', 'CPR-AED'],
    specialties: ['Barbell Strength', 'Beginner Confidence', 'Post-Injury Return'],
    experienceYears: 11,
    bio: 'Maya spent over a decade coaching collegiate athletes and everyday Austin professionals to move well and lift confidently without burnout.',
    philosophy: 'Consistency beats intensity every time. Master crisp mechanics, add weight patiently, and celebrate every small win.',
    instagramUrl: 'https://instagram.com/mayalin.volt.example',
    image: IMAGES.personalTraining,
    accentColor: '#7C3AED',
  },
  {
    slug: 'marcus-carter',
    name: 'Marcus Carter',
    initials: 'MC',
    title: 'Senior Personal Trainer',
    certifications: ['NASM-CPT', 'PES', 'Precision Nutrition L1', 'CPR-AED'],
    specialties: ['Hypertrophy', 'Body Recomposition', 'Strength Programming'],
    experienceYears: 9,
    bio: 'Former track sprinter specializing in muscle building, sustainable fat loss, and realistic weekly routines for busy parents and executives.',
    philosophy: 'Build a program that fits your real life—not the other way around. Three smart workouts beat six chaotic ones.',
    instagramUrl: 'https://instagram.com/marcuscarter.volt.example',
    accentColor: '#17171F',
  },
  {
    slug: 'elena-morales',
    name: 'Elena Morales',
    initials: 'EM',
    title: 'Yoga, Pilates & Mobility Director',
    certifications: ['E-RYT 500', 'NPCP Pilates', 'FRCms', 'CPR-AED'],
    specialties: ['Joint Mobility', 'Mat Pilates Core', 'Stress Recovery'],
    experienceYears: 8,
    bio: 'Elena leads our daylight mobility studio, helping runners, lifters, and desk-bound professionals reclaim pain-free range of motion.',
    philosophy: 'Strong bodies also need space to move freely. Mobility is strength at end-range, built with patience and breath.',
    instagramUrl: 'https://instagram.com/elenamorales.volt.example',
    image: IMAGES.yogaMobility,
    accentColor: '#4F46E5',
  },
  {
    slug: 'devon-brooks',
    name: 'Devon Brooks',
    initials: 'DB',
    title: 'Conditioning & HIIT Lead',
    certifications: ['ACSM-CPT', 'CrossFit L2', 'CPR-AED'],
    specialties: ['HIIT Intervals', 'HYROX & Event Prep', 'Small-Group Energy'],
    experienceYears: 7,
    bio: 'Devon brings unmatched coaching energy to morning and lunch-hour conditioning classes, keeping technique sharp even when heart rates climb.',
    philosophy: 'Anyone can make you tired. A great coach makes you fitter, faster, and prouder of what your body can do.',
    instagramUrl: 'https://instagram.com/devonbrooks.volt.example',
    image: IMAGES.groupHiit,
    accentColor: '#0B0B10',
  },
];

export interface Transformation {
  id: string;
  name: string;
  age: number;
  program: string;
  timeline: string;
  goal: string;
  beforeStat: string;
  afterStat: string;
  summary: string;
  quote: string;
  image?: string;
}

export const TRANSFORMATIONS: Transformation[] = [
  {
    id: 't1',
    name: 'Jordan P.',
    age: 34,
    program: 'Personal Training + Nutrition Habits',
    timeline: '6 Months',
    goal: 'Build Strength & Drop Fat',
    beforeStat: 'Deadlift: 135 lb · 18% consistency',
    afterStat: 'Deadlift: 275 lb · 26 lb lost',
    summary: 'Committed to 3 coached mornings per week and hit a simple daily protein and walking target.',
    quote: 'I finally stopped guessing at the gym. Having Maya correct my form on day one changed everything.',
    image: IMAGES.personalTraining,
  },
  {
    id: 't2',
    name: 'Samantha R.',
    age: 41,
    program: 'Small-Group Classes + Mobility',
    timeline: '16 Weeks',
    goal: 'Improve Stamina & Core Strength',
    beforeStat: 'Could not run 1 mile comfortably',
    afterStat: 'Completed first Austin 10K · -4 in waist',
    summary: 'Paired Tuesday/Thursday MetCon sessions with Wednesday Mat Pilates after work.',
    quote: 'The community feels welcoming from the first hello. Nobody intimidates beginners here.',
    image: IMAGES.groupHiit,
  },
  {
    id: 't3',
    name: 'Derek T.',
    age: 57,
    program: 'Active Strong 55+ & Yoga',
    timeline: '5 Months',
    goal: 'Joint Health & Daily Energy',
    beforeStat: 'Stiff shoulders & low energy by 3 PM',
    afterStat: 'Full overhead press · Hiking 8 miles pain-free',
    summary: 'Started with gentle mobility and goblet squats, steadily adding progressive resistance.',
    quote: 'At 57 I feel steadier, stronger, and more capable than I did at 40.',
    image: IMAGES.yogaMobility,
  },
];

export const TESTIMONIALS = [
  {
    name: 'Hannah G.',
    role: 'Member · 2 Years',
    platform: 'Google Review',
    rating: 5,
    quote:
      'Cleanest gym in Austin with coaches who genuinely care about your posture and long-term progress. Worth every penny.',
  },
  {
    name: 'Carlos M.',
    role: 'Elite Member',
    platform: 'Yelp',
    rating: 5,
    quote:
      'Went from nervous beginner to deadlifting twice my bodyweight in under a year. The 6 AM crew makes getting up easy.',
  },
  {
    name: 'Rachel K.',
    role: 'Online Coaching Client · Denver, CO',
    platform: 'Google Review',
    rating: 5,
    quote:
      'Marcus checks my video clips every Friday and adjusts my workouts around travel weeks. Best coaching experience I have had.',
  },
  {
    name: 'Trevor H.',
    role: 'Plus Member',
    platform: 'Instagram',
    rating: 5,
    quote:
      'Racks are never rusted, towels are always cold, sauna is spotless, and the HIIT programming is actually smart.',
  },
  {
    name: 'Priya N.',
    role: 'Yoga & Strength Member',
    platform: 'Google Review',
    rating: 5,
    quote:
      'Having serious power racks right down the hall from a sunlit Pilates studio means I never need two memberships again.',
  },
];

export const ONLINE_TIERS = [
  {
    name: 'Foundation Remote',
    price: 149,
    description: 'Structured custom programming with bi-weekly check-ins.',
    features: [
      'Custom 4-day app plan for home or gym',
      'Exercise demo library & RPE guidance',
      'Bi-weekly check-in summary & adjustments',
      'In-app coach chat (48-hr reply)',
    ],
  },
  {
    name: 'Performance 1-on-1',
    price: 249,
    popular: true,
    description: 'Weekly video coaching, lift form reviews, and habit tracking.',
    features: [
      'Fully custom weekly training progression',
      'Unlimited video form checks with timestamps',
      'Weekly Loom video check-in review',
      'Protein, calorie & daily step targets',
      'Priority coach messaging',
    ],
  },
  {
    name: 'Hybrid Austin + Remote',
    price: 329,
    description: 'Best for travelers who also drop in to our Austin HQ.',
    features: [
      'Everything in Performance 1-on-1',
      '4 Austin open-gym or class visits / month',
      '1 quarterly in-person movement screen',
    ],
  },
];

export const FACILITY_EQUIPMENT = [
  { category: 'Strength & Racks', items: ['10 Competition Power Racks', 'Eleiko & Rogue Olympic Barbells', 'Calibrated Bumper Plates (lb)', 'Dumbbell Runs 5–125 lb', 'Trap Bars, Safety Squat Bars & Landmines'] },
  { category: 'Conditioning & Turf', items: ['45-Yard Indoor Agility Turf', 'Prowler Sleds & Torque Tank', 'Concept2 Rowers & SkiErgs', 'Rogue Echo Bikes & Curved Treadmills', 'Cast-Iron Kettlebells & Battle Ropes'] },
  { category: 'Mobility & Recovery', items: ['Pale-Oak Daylight Yoga & Pilates Studio', 'Full-Spectrum Infrared Sauna', '3-Zone Cold Plunge Tubs', 'Normatec Compression Boots', 'Dedicated Mobility & Foam Roll Deck'] },
];

export const FACILITY_AMENITIES = [
  { title: 'Rain Showers & Lockers', description: 'Private cedar-trimmed stalls, filtered towels, and full-size keypad lockers.' },
  { title: 'Infrared Sauna & Recovery', description: 'Unwind post-lift in our quiet recovery lounge with sauna and compression therapy.' },
  { title: 'Validated Garage Parking', description: '2 hours free in the Congress Ave garage directly behind our entrance.' },
  { title: 'Supervised Kid Zone', description: 'Clean playroom available weekday mornings 8:00 AM–12:00 PM (Plus & Elite).' },
  { title: 'Filtered Refill & Espresso Bar', description: 'Chilled electrolyte water stations and post-workout protein shakes.' },
  { title: 'Spotless Air & Sanitation', description: 'HEPA-filtered ventilation and hospital-grade surface wiping every hour.' },
];

export const MEAL_IDEAS = [
  {
    title: 'Salmon, Quinoa & Avocado Power Bowl',
    calories: 560,
    protein: 42,
    carbs: 48,
    fat: 22,
    time: '20 min',
    description: 'Wild grilled salmon over herb quinoa, roasted sweet potato, edamame, avocado, and lemon-dill drizzle.',
    image: IMAGES.nutritionPrep,
  },
  {
    title: 'High-Protein Greek Yogurt Berry Crunch',
    calories: 380,
    protein: 34,
    carbs: 42,
    fat: 8,
    time: '5 min',
    description: 'Plain 2% Greek yogurt, scoop of vanilla whey or plant protein, blueberries, chia seeds, and toasted oats.',
  },
  {
    title: 'Southwest Turkey & Black Bean Skillet',
    calories: 490,
    protein: 44,
    carbs: 44,
    fat: 14,
    time: '25 min',
    description: 'Lean ground turkey, bell peppers, black beans, cilantro-lime jasmine rice, and fresh pico de gallo.',
  },
  {
    title: 'Egg White & Spinach Breakfast Wrap',
    calories: 420,
    protein: 36,
    carbs: 38,
    fat: 13,
    time: '10 min',
    description: 'Two whole eggs plus liquid egg whites, baby spinach, light feta, and roasted tomato in a whole-wheat wrap.',
  },
];

export const SHOP_ITEMS = [
  {
    id: 's1',
    name: 'Volt Heavyweight Training Tee',
    category: 'Apparel',
    price: 38,
    description: 'Soft 60/40 athletic blend in ink black with tonal Volt crest on chest.',
    sizes: 'XS–XXL',
  },
  {
    id: 's2',
    name: 'Electric Violet Insulated Bottle (32 oz)',
    category: 'Gear',
    price: 32,
    description: 'Double-wall stainless steel bottle keeps water chilled through every HIIT block.',
    sizes: '32 oz',
  },
  {
    id: 's3',
    name: 'Grass-Fed Whey Isolate – Vanilla Bean',
    category: 'Supplements',
    price: 58,
    description: '25g protein per scoop, third-party tested, easy-mixing post-workout fuel.',
    sizes: '2 lb tub',
  },
  {
    id: 's4',
    name: 'Everyday Electrolytes (Citrus Salt)',
    category: 'Supplements',
    price: 34,
    description: 'Sugar-free sodium, potassium, and magnesium hydration packets for Texas heat.',
    sizes: '30 sticks',
  },
  {
    id: 's5',
    name: 'Volt Canvas Gym Duffel',
    category: 'Gear',
    price: 68,
    description: 'Ventilated shoe compartment, laptop sleeve, and matte steel zippers.',
    sizes: '35L',
  },
  {
    id: 's6',
    name: 'Micronized Creatine Monohydrate',
    category: 'Supplements',
    price: 29,
    description: 'Unflavored single-ingredient 5g serving supporting strength and power output.',
    sizes: '60 servings',
  },
];

export const EVENTS = [
  {
    id: 'e1',
    title: '6-Week Austin Strength & Reset Challenge',
    date: 'Jan 11 – Feb 21, 2027',
    time: 'Kickoff 9:00 AM',
    type: 'Challenge',
    price: '$99 Member / $179 Non-Member',
    spots: '14 spots remaining',
    description:
      'Small-group accountability cohort with baseline scans, 3 structured workouts/week, simple protein habits, and celebration brunch.',
  },
  {
    id: 'e2',
    title: 'Barbell Squat & Deadlift Clinic',
    date: 'Jan 24, 2027',
    time: '11:00 AM – 1:00 PM',
    type: 'Workshop',
    price: '$25 (Free for Elite)',
    spots: '8 spots remaining',
    description: 'Hands-on coaching with Maya Lin covering bracing, stance width, hip hinge cues, and safe spotting.',
  },
  {
    id: 'e3',
    title: 'Lady Bird Lake Community Run & Cold Plunge',
    date: 'Feb 6, 2027',
    time: '8:00 AM',
    type: 'Community Event',
    price: 'Free RSVP',
    spots: 'Open to all paces',
    description: 'Easy 3-mile out-and-back walk/jog starting from Congress Ave followed by complimentary cold plunge & coffee.',
  },
];

export interface BlogPost {
  slug: string;
  title: string;
  category: string;
  date: string;
  readTime: string;
  author: string;
  excerpt: string;
  image: string;
  body: string[];
  takeaways: string[];
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: 'beginner-strength-training-guide',
    title: 'Your First 30 Days of Strength Training: What Actually Matters',
    category: 'Beginner Tips',
    date: 'Dec 2, 2026',
    readTime: '5 min read',
    author: 'Maya Lin',
    excerpt:
      'Skip the 6-day split and intimidating machines. Here is how to build confident lifting habits with just three focused days a week.',
    image: IMAGES.personalTraining,
    body: [
      'Walking onto a gym floor for the first time can feel loud and overwhelming. The secret most coaches share with new clients is simple: you do not need fancy exercises or two-hour marathons to get noticeably stronger.',
      'Focus on five foundational movement patterns: squat, hinge, horizontal push, horizontal pull, and carry. Doing two to three controlled sets of each pattern twice or three times a week builds full-body resilience faster than chasing random soreness.',
      'Track your weights and reps in a plain notes app. Adding even one rep or five pounds over a few weeks is real progressive overload—and seeing that record grow keeps motivation steady long after week one fades.',
    ],
    takeaways: [
      'Start with 3 non-consecutive full-body days (Mon, Wed, Fri).',
      'Leave 2 good reps in the tank while dialing in form.',
      'Aim for 20–30 minutes of easy walking on off days.',
    ],
  },
  {
    slug: 'protein-macros-made-simple',
    title: 'Protein and Macros Made Simple (Without Living on a Food Scale)',
    category: 'Nutrition Basics',
    date: 'Nov 19, 2026',
    readTime: '4 min read',
    author: 'Marcus Carter',
    excerpt:
      'Use hand-portion rules and high-protein anchors to fuel strength workouts and support lean body composition without obsession.',
    image: IMAGES.nutritionPrep,
    body: [
      'Tracking every gram of seasoning helps nobody stay consistent. Instead, build every main meal around one palm-sized serving of lean protein, one fist of colorful produce, and a cupped hand of quality carbohydrates like rice, potatoes, or fruit.',
      'Hitting protein early—at breakfast rather than saving it all for dinner—keeps afternoon energy smoother and supports muscle recovery after morning classes.',
      'Remember that nutrition guidelines on this site are educational. For medical conditions or personalized clinical plans, partner with your doctor or a registered dietitian.',
    ],
    takeaways: [
      'Anchor 3–4 meals a day around 25–40g of protein.',
      'Prep two base staples on Sunday (e.g., grilled protein + quinoa).',
      'Drink a tall glass of water with electrolytes before coffee.',
    ],
  },
  {
    slug: 'mobility-vs-flexibility-for-lifters',
    title: 'Why Lifters Need Mobility Work, Not Just Passive Stretching',
    category: 'Recovery',
    date: 'Nov 6, 2026',
    readTime: '4 min read',
    author: 'Elena Morales',
    excerpt:
      'Ten minutes of active joint work before your barbell session unlocks deeper squats, happier shoulders, and stronger lifts.',
    image: IMAGES.yogaMobility,
    body: [
      'Passive stretching tells your muscles to relax, which feels great after a long day. Active mobility trains your nervous system to control your joints through their full range under light load.',
      'Before squatting, try ankle rocks, 90/90 hip switches, and slow goblet pry squats. These prep your tissues in under seven minutes so your working sets feel grounded and stable.',
      'Save deeper restorative holds and breathwork for after your lift or our Sunday Restore class so your body shifts cleanly into recovery mode.',
    ],
    takeaways: [
      'Swap long static holds pre-workout for dynamic joint circles.',
      'Dedicate one 50-minute mobility or Pilates session per week.',
      'Notice how nasal breathing eases tension in tight positions.',
    ],
  },
  {
    slug: 'smart-hiit-frequency',
    title: 'How Often Should You Really Do HIIT Every Week?',
    category: 'Training Guides',
    date: 'Oct 23, 2026',
    readTime: '5 min read',
    author: 'Devon Brooks',
    excerpt:
      'More high-intensity classes is not always better. Learn how to balance HIIT, lifting, and recovery days for year-round energy.',
    image: IMAGES.groupHiit,
    body: [
      'High-intensity interval training delivers serious cardiovascular benefits—when dosed thoughtfully. Doing max-effort conditioning six days a week often leads to plateaued lifts, restless sleep, and nagging fatigue.',
      'For most active adults, two HIIT sessions paired with two to three strength days and plenty of low-intensity walking produces the strongest mix of lean muscle, stamina, and sustainable mood.',
      'Listen to your warm-up: if weights feel unusually heavy or resting heart rate stays elevated, dial the intensity back to a steady Zone 2 bike or walk day.',
    ],
    takeaways: [
      'Sweet spot for most members: 2 HIIT days + 2–3 strength days.',
      'True HIIT includes full recovery intervals—respect the rest clock.',
      'Protect 7–8 hours of sleep as your number one recovery tool.',
    ],
  },
];

export const FAQS = [
  {
    category: 'Beginners',
    q: 'I have not worked out in years. Is Volt Athletics beginner friendly?',
    a: 'Yes. Every class and personal training session is built with scalable weights and low-impact options. Tell your coach you are new and they will walk you through every movement step by step.',
  },
  {
    category: 'What to Bring',
    q: 'What should I bring to my first visit?',
    a: 'Comfortable athletic clothing, closed-toe training shoes, and a water bottle. We provide towels, lockers, filtered water refill stations, and yoga mats.',
  },
  {
    category: 'Membership & Billing',
    q: 'Can I cancel or freeze my membership?',
    a: 'Month-to-month plans can be canceled with 30 days written notice via email or front desk. You can also freeze your membership for travel or medical reasons for up to 3 months per year.',
  },
  {
    category: 'Health & Injuries',
    q: 'What if I have an old knee, shoulder, or back injury?',
    a: 'Please consult your physician before starting any new exercise program. Once cleared, let your coach know about any movement limitations on the floor so we can tailor safe alternatives—do not submit sensitive medical details through web forms.',
  },
  {
    category: 'Age Requirements',
    q: 'What is the minimum age to join?',
    a: 'Open gym and adult group classes are for ages 18+. Teens ages 12–17 may join our Youth Foundations track or train with a parent after a signed guardian waiver and coach orientation.',
  },
  {
    category: 'Personal Training vs Classes',
    q: 'Should I choose Personal Training or Group Classes?',
    a: 'Choose Personal Training for tailored 1-on-1 mechanics, specific plateaus, or flexible scheduling. Choose Group Classes for energetic team accountability and structured strength/HIIT programming. Many Plus/Elite members blend both.',
  },
  {
    category: 'Billing',
    q: 'Are there enrollment fees or annual maintenance fees?',
    a: 'Month-to-month Basic has a $49 enrollment fee and Plus is $29; Elite is $0. Promotional waves occur during seasonal challenges. Annual maintenance fee is $0.',
  },
];

export const CAREERS = [
  {
    title: 'Certified Personal Trainer (Full-Time / Part-Time)',
    location: 'Austin, TX · Congress Ave',
    type: 'W-2 + Commission',
    summary: 'Lead 1-on-1 sessions, conduct onboarding assessments, and guide members toward lasting strength.',
    requirements: ['NASM, NSCA, ACE, or ACSM certification', 'Current CPR-AED', 'Warm, empathetic coaching style'],
  },
  {
    title: 'Group Fitness & HIIT Instructor',
    location: 'Austin, TX · Congress Ave',
    type: 'Part-Time (6–15 hrs/week)',
    summary: 'Coach energetic 50-minute small-group strength and conditioning sessions (morning or evening shifts).',
    requirements: ['2+ years group coaching experience', 'Strong form cueing under pace', 'Reliable punctuality'],
  },
  {
    title: 'Front Desk & Member Experience Specialist',
    location: 'Austin, TX · Congress Ave',
    type: 'Full-Time',
    summary: 'Greet members, coordinate free trial tours, assist with class bookings, and keep our floor spotless.',
    requirements: ['Hospitality-first mindset', 'Comfortable with scheduling software', 'Passion for fitness'],
  },
  {
    title: 'Membership Advisor',
    location: 'Austin, TX · Hybrid',
    type: 'Full-Time',
    summary: 'Follow up with new leads, conduct welcoming studio tours, and match guests with the right program.',
    requirements: ['Consultative, zero-pressure sales approach', 'Clear phone and email communication', 'Goal-oriented'],
  },
];

export const REVIEW_BADGES = [
  { platform: 'Google Reviews', rating: '4.9 / 5.0', count: '410+ reviews' },
  { platform: 'Yelp Austin', rating: '4.8 / 5.0', count: '140+ reviews' },
  { platform: 'Instagram Community', rating: '12.4K', count: 'followers' },
  { platform: 'ClassPass Partner', rating: '4.9 / 5.0', count: 'Top 5% Studio' },
];

export const LEGAL_SECTIONS = [
  {
    id: 'privacy',
    title: 'Privacy Policy',
    body: [
      'Volt Athletics respects your privacy. This sample policy describes how contact information voluntarily entered into forms on this demo website is handled.',
      'In this front-end demonstration, form submissions are validated and confirmed locally in your browser without transmitting data to an external backend server. Before launching live, connect forms to your preferred encrypted CRM and publish your verified privacy officer contact.',
      'We instruct all visitors never to submit sensitive health information, diagnoses, Social Security numbers, or payment card numbers through general web inquiry forms.',
    ],
  },
  {
    id: 'ccpa',
    title: 'CCPA & U.S. State Privacy Notice',
    body: [
      'Residents of California and other U.S. states with consumer privacy statutes may request disclosure of personal information collected, request deletion, and opt out of any sale or sharing of personal data.',
      'Volt Athletics does not sell personal information. To exercise privacy requests in a live deployment, email hello@voltathletics.example or call (555) 123-4567.',
    ],
  },
  {
    id: 'terms',
    title: 'Terms of Service',
    body: [
      'All content on this website—including workout plans, nutrition guides, and calculators—is provided for general informational and educational purposes only.',
      'By using this site, you agree not to misuse its interactive forms or reproduce proprietary brand materials without permission. Pricing shown is illustrative in U.S. dollars (USD) and subject to change prior to enrollment.',
    ],
  },
  {
    id: 'membership-terms',
    title: 'Membership Terms & Cancellation Policy',
    body: [
      'Month-to-month memberships renew automatically on your monthly billing date until canceled. Standard cancellation requires 30 days written notice delivered in person at the front desk or by email to hello@voltathletics.example.',
      'Six-month and twelve-month commitments offer discounted monthly rates in exchange for the agreed term. Early termination terms, freeze options (up to 3 months per year), and enrollment fees are detailed clearly on the final agreement prior to signing.',
      'No hidden annual maintenance fees apply. Late cancellation fees for reserved small-group classes apply only if canceled less than 8 hours before start time.',
    ],
  },
  {
    id: 'waiver',
    title: 'Liability Waiver (Sample)',
    body: [
      'Notice: This is a sample waiver outline for preview purposes and must be reviewed by licensed legal counsel in your state before live member use.',
      'Participants acknowledge that physical exercise involves inherent risks of injury and voluntarily assume all risks associated with using strength equipment, participating in group classes, sauna/cold plunge amenities, or outdoor events.',
      'Participants affirm they have consulted or will consult a physician prior to starting an exercise program and agree to follow all coach safety instructions.',
    ],
  },
  {
    id: 'health-safety',
    title: 'Health & Safety Policy',
    body: [
      'Equipment is sanitized on a regular hourly rotation using EPA-registered wipes. Members are kindly asked to wipe down benches, bars, and cardio consoles after use and re-rack all weights.',
      'If you feel unwell, dizzy, or experience sharp pain during any session, stop immediately and alert a coach. All front-desk staff and trainers hold current CPR-AED certifications and an AED unit is mounted beside the main turf lane.',
    ],
  },
];
