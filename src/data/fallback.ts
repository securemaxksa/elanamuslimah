import type {
  HeroSlide,
  CourseItem,
  EventItem,
  ServiceItem,
  BlogPost,
  Testimonial,
  SiteSettings,
} from '../lib/types';

export const fallbackSiteSettings: SiteSettings = {
  instituteName: 'Élana Muslimah',
  tagline: 'Explore Faith. Authentic Knowledge. Sisterhood.',
  announcementBar: {
    enabled: true,
    text: 'Open Enrollment: Join The Blessed Bond, Hifdh Your Way & Upcoming Workshops',
    href: '/courses#open-enrollment',
  },
  whatsappCommunityUrl: 'https://chat.whatsapp.com/LGFPDLKQORP2x9pckUw0xG',
  kidsEnquiryWhatsappUrl: 'https://chat.whatsapp.com/K0oe72oKHLCH4LpD8eigs8',
  instagramUrl: 'https://www.instagram.com/elanamuslimah/?hl=en',
  facebookUrl: 'https://www.facebook.com/share/1aSv2UAAdJ/',
  phones: ['+91 90761 39017', '+91 63669 47776', '+91 98445 21389'],
  email: 'elanamuslimah@gmail.com',
  headquarters: 'Bangalore, India · Serving Sisters & Children Worldwide',
  adminStudioUrl: 'https://elanamuslimah.sanity.studio',
};

export const fallbackSlides: HeroSlide[] = [
  {
    id: 'slide-1',
    eyebrow: 'An Online Islamic Institute for Women & Children',
    title: 'Rooted in Authentic Knowledge. Built on Sisterhood.',
    subtitle:
      'Following the Qur’an and the authentic Sunnah—nurturing hearts through Tajweed, Tafsir, Hifdh, marriage guidance, and supportive community.',
    ctaLabel: 'Explore Courses',
    ctaHref: '/courses',
    secondaryCtaLabel: 'Upcoming Events',
    secondaryCtaHref: '/events',
    imageUrl: '/images/hero-sisterhood.webp',
    imageAlt: 'Muslim sisters gathered together in a serene setting',
    order: 1,
  },
  {
    id: 'slide-2',
    eyebrow: 'Global Online & Offline Gatherings',
    title: 'Learn, Heal, and Grow Closer to Allah Together.',
    subtitle:
      'Interactive online classes across timezones alongside heartwarming in-person Meet & Greets, camps, and workshops.',
    ctaLabel: 'Register for an Event',
    ctaHref: '/events',
    secondaryCtaLabel: 'Our Services',
    secondaryCtaHref: '/services',
    imageUrl: '/images/authentic-knowledge.webp',
    imageAlt: 'Students learning attentively in an Islamic class',
    order: 2,
  },
  {
    id: 'slide-3',
    eyebrow: 'For Sisters, Youth & Children',
    title: 'A Peaceful Space for Every Stage of Your Journey.',
    subtitle:
      'From Noorani Qaida and children’s Akhlaq clubs to Ibn Kathir Tafsir, Sahih Bukhari, and self-paced Hifdh.',
    ctaLabel: 'Open Enrollment',
    ctaHref: '/courses#open-enrollment',
    secondaryCtaLabel: 'Join WhatsApp Community',
    secondaryCtaHref: 'https://chat.whatsapp.com/KmzNhtg86W58CHzIwwUKdo',
    imageUrl: '/images/hero-knowledge.webp',
    imageAlt: 'Lanterns and crescent sky symbolizing peaceful reflection',
    order: 3,
  },
];

export const fallbackCourses: CourseItem[] = [
  {
    slug: 'the-blessed-bond',
    title: 'The Blessed Bond',
    subtitle: 'Intensive Self-Paced Online Islamic Marriage Course',
    summary:
      'Pre-marital preparation and post-marital guidance covering spouse selection, Sunnah rights, intimacy rulings, and conflict resolution.',
    description:
      'An intensive, self-paced online Islamic marriage course exclusively for sisters aged 16+. Includes 16 in-depth sessions (15+ hours), interactive worksheets, recorded Q&A sessions, and a bonus 1-on-1 counseling session with Sister Ishraaq Hassan.',
    audience: ['open-enrollment', 'sisters-youth'],
    trackLabels: ['Open Enrollment', 'Marriage & Family', 'Self-Paced'],
    duration: '12 Weeks (16 Sessions)',
    schedule: 'Self-paced · Lifetime Access',
    startDate: 'Open Enrollment (Enroll Anytime)',
    ageGroup: 'Sisters 16+',
    language: 'English',
    instructor: 'Sister Ishraaq Hassan',
    imageUrl: '/images/sisterhood-bonding.webp',
    registrationOpen: true,
    featured: true,
  },
  {
    slug: 'hifdh-your-way',
    title: 'Hifdh Your Way',
    subtitle: 'Self-Paced Online Certificate Hifdh Course for Sisters Worldwide',
    summary:
      'Memorize shortlisted Surahs at your own pace with qualified Hafiz-ul-Quran teachers and three convenient daily time slots.',
    description:
      'Designed for sisters who wish to selectively memorize chosen Surahs with customized Hifdh plans and personalized 1-on-1 tutoring. Available Monday to Friday across morning (6–7 AM), afternoon (3–4 PM), and night (9:30–10:30 PM IST) slots.',
    audience: ['open-enrollment', 'sisters-youth'],
    trackLabels: ['Open Enrollment', 'Hifdh', 'Tajweed'],
    duration: 'Flexible · Mon–Fri',
    schedule: '6–7 AM | 3–4 PM | 9:30–10:30 PM IST',
    startDate: 'Open Enrollment',
    ageGroup: 'Sisters 10+',
    language: 'English & Urdu',
    imageUrl: '/images/quran-courses.webp',
    registrationOpen: true,
    tracks: ['Morning (6:00–7:00 AM IST)', 'Afternoon (3:00–4:00 PM IST)', 'Night (9:30–10:30 PM IST)'],
    featured: true,
  },
  {
    slug: 'salah-and-tahara',
    title: 'Salah and Tahara',
    subtitle: 'Self-Paced Course on Namaz & Essentials of Purity',
    summary:
      'Master Fiqh of Tahara (Wudu, Ghusl), pillars and obligations of Salah, common mistakes, and cultivating Khushu.',
    description:
      'Led by Sister Ishraaq Hassan, this 10-session self-paced program (1.5 hours each, 2-month on-demand access) guides sisters through the Prophet’s ﷺ prayer methodology, purity rulings, and Q&A recordings.',
    audience: ['open-enrollment', 'sisters-youth'],
    trackLabels: ['Open Enrollment', 'Deen Program'],
    duration: '10 Sessions (2 Months Access)',
    schedule: 'Self-paced On-Demand',
    startDate: 'Open Enrollment',
    ageGroup: 'Sisters 12+',
    language: 'English',
    instructor: 'Sister Ishraaq Hassan',
    imageUrl: '/images/spiritual-study.webp',
    registrationOpen: true,
    featured: true,
  },
  {
    slug: 'surah-maryam-tafsir-tadabbur-hifdh',
    title: 'Surah Maryam: Tafsir, Tadabbur & Hifdh',
    subtitle: '3-Month Online Certificate Course for Sisters Worldwide',
    summary:
      'In-depth study of Surah Maryam based on Ibn Kathir with word-to-word root analysis, Tadabbur reflections, and an optional Hifdh track.',
    description:
      'Guided by Qur’an 19:36, explore Surah Maryam across three specialized tracks: English Tafsir, Urdu Tafsir, and parallel Hifdh. Includes student reflection circles and sisterhood bonding.',
    audience: ['sisters-youth', 'kids-teens', 'archive'],
    trackLabels: ['Tafsir', 'Hifdh', 'Certificate Course'],
    duration: '3 Months (Mon, Wed, Thu)',
    schedule: 'English 5:00 PM | Urdu 12:00 PM | Hifdh 3:30 PM IST',
    ageGroup: 'Sisters 13+',
    language: 'English & Urdu Tracks',
    imageUrl: '/images/ramadan-quran.webp',
    registrationOpen: true,
    tracks: ['English Tafsir (5:00–6:15 PM IST)', 'Urdu Tafsir (12:00–1:15 PM IST)', 'Hifdh Track (3:30–4:30 PM IST)'],
    featured: true,
  },
  {
    slug: 'sahih-bukhari',
    title: 'Sahih Bukhari',
    subtitle: '1-Year Global Online Hadith Certificate Course (Urdu)',
    summary:
      'Study authentic Prophetic teachings in Urdu every Sunday—covering Hadith sciences, character development, and practical wisdom.',
    description:
      'Conducted in Urdu by Ustaza Shafia Mustafa every Sunday across global timezones (11:00 AM IST / 6:30 AM UK / 8:30 AM KSA). Priced affordably at Rs. 150/month.',
    audience: ['sisters-youth'],
    trackLabels: ['Hadith', 'Urdu', 'Deen Program'],
    duration: '1 Year (Sundays)',
    schedule: '11:00 AM–12:00 PM IST · 6:30 AM UK · 8:30 AM KSA',
    ageGroup: 'Sisters 20+',
    language: 'Urdu',
    feeLabel: 'Rs. 150 / month',
    instructor: 'Shafia Mustafa',
    imageUrl: '/images/deen-programmes.webp',
    registrationOpen: true,
    featured: true,
  },
  {
    slug: 'story-nights-sahaba',
    title: 'Story Nights: Stories of the Sahaba',
    subtitle: '11-Week Interactive Storytelling Certificate Course',
    summary:
      'Discover how the Companions’ unwavering faith moved mountains through interactive storytelling, reflection, and character building.',
    description:
      'Led by Sister Ishraaq Hassan every Tuesday & Thursday across multiple global timezones, bringing the lives of the Sahaba and Prophets to teens and sisters.',
    audience: ['sisters-youth', 'archive'],
    trackLabels: ['History & Seerah', 'Certificate Course'],
    duration: '11 Weeks (Tue & Thu)',
    schedule: 'IST, UAE & AU Timings',
    ageGroup: 'Sisters & Teens 13+',
    language: 'English',
    instructor: 'Sister Ishraaq Hassan',
    imageUrl: '/images/hero-knowledge.webp',
    registrationOpen: true,
    featured: true,
  },
  {
    slug: 'quran-recitation-batch',
    title: 'Quran Recitation Batch (Kids)',
    subtitle: 'Interactive Online Nazirah & Tajweed Classes for Ages 4–12',
    summary:
      'Small-batch classes (max 10 children) teaching proper Qur’anic recitation, Makhraj, Tajweed rules, plus short duas and surahs.',
    description:
      'Runs Monday through Thursday at 5:00 PM IST with a certificate upon completion—combining traditional recitation accuracy with child-friendly interactive learning.',
    audience: ['kids-teens'],
    trackLabels: ['Kids & Teens', 'Quran Courses', 'Tajweed'],
    duration: '3 Months (Mon–Thu)',
    schedule: '5:00 PM IST (Max 10 kids/batch)',
    ageGroup: 'Children 4–12 Years',
    language: 'English',
    imageUrl: '/images/kids-youth.webp',
    registrationOpen: true,
  },
  {
    slug: 'junior-scholars',
    title: 'Junior Scholars',
    subtitle: 'Journey Through Faith for Pre-Teens (9–13 Years)',
    summary:
      'Essential Islamic foundations—Ka’bah, Salah, Sawm, Zakah, and Surahs Al-A’laa, Al-Ghaashiyah & Al-Fajr—with personality activities.',
    description:
      'A 3-month interactive Saturday program (5:00–6:00 PM IST) nurturing curiosity, gratitude, and strong Muslim habits in pre-teens.',
    audience: ['kids-teens'],
    trackLabels: ['Kids & Teens', 'Deen Program'],
    duration: '3 Months (Saturdays)',
    schedule: '5:00–6:00 PM IST',
    ageGroup: 'Pre-Teens 9–13 Years',
    language: 'English',
    imageUrl: '/images/authentic-knowledge.webp',
    registrationOpen: true,
  },
  {
    slug: 'building-blocks-of-akhlaq',
    title: 'Building Blocks of Akhlaq',
    subtitle: 'Character-Building Islamic Course for Kids (5–8 Years)',
    summary:
      'Fun weekly Friday classes teaching kindness, truthfulness, patience, Tawakkul, and Prophetic manners through arts, crafts, and games.',
    description:
      '12 engaging Friday sessions offered across IST, UAE, and UK timings to plant strong moral foundations early in life.',
    audience: ['kids-teens', 'archive'],
    trackLabels: ['Kids & Teens', 'Akhlaq'],
    duration: '12 Weeks (Fridays)',
    schedule: '7:00 PM IST | 5:30 PM UAE | 2:30 PM UK',
    ageGroup: 'Kids 5–8 Years',
    language: 'English',
    imageUrl: '/images/peaceful-space.webp',
    registrationOpen: false,
  },
  {
    slug: 'quran-ukhtis',
    title: 'Qur’an Ukhtis: A Circle of Light',
    subtitle: 'Online Islamic Circle for Young Muslimahs (14–24 Years)',
    summary:
      'Tafseer of Juz 30 Surahs, Qur’anic journaling, real-life sisterhood discussions, and reflective pondering circles.',
    description:
      'A 3-month Saturday program tailored for young Muslim sisters seeking authentic Qur’anic reflection and genuine friendship.',
    audience: ['sisters-youth', 'kids-teens', 'archive'],
    trackLabels: ['Youth', 'Tafsir', 'Sisterhood'],
    duration: '3 Months (Saturdays)',
    schedule: '8:00 PM IST | 6:30 PM UAE | 3:30 PM UK',
    ageGroup: 'Young Sisters 14–24 Years',
    language: 'English',
    imageUrl: '/images/hero-sisterhood.webp',
    registrationOpen: false,
  },
  {
    slug: 'tajweed',
    title: 'Tajweed Mastery',
    subtitle: 'Structured Qur’anic Pronunciation & Rules for Sisters',
    summary:
      'Perfect every letter’s Makhraj and Sifaat with guided practice, audio feedback, and supportive female teachers.',
    description:
      'Step-by-step Tajweed instruction helping sisters read the Book of Allah with confidence, accuracy, and beauty.',
    audience: ['sisters-youth', 'archive'],
    trackLabels: ['Tajweed', 'Quran Courses'],
    duration: '3 Months',
    schedule: 'Multiple Weekly Batches',
    ageGroup: 'Sisters 13+',
    language: 'English & Urdu',
    imageUrl: '/images/quran-courses.webp',
    registrationOpen: true,
  },
  {
    slug: 'journey-through-juz-amma-kids',
    title: 'Journey Through Juz Amma (For Kids)',
    subtitle: '5-Month Nazirah & Hifdh Certificate with Buddy Support',
    summary:
      'Helps children aged 6–12 recite and memorize half of Juz Amma with Tajweed and meaningful Surah understanding.',
    description:
      'Features a supportive buddy system for group memorization. Open to children who have completed Noorani Qaida (no assessment needed).',
    audience: ['kids-teens', 'archive'],
    trackLabels: ['Kids & Teens', 'Hifdh', 'Tajweed'],
    duration: '5 Months (Mon, Wed, Thu)',
    schedule: '5:30–6:30 PM IST',
    ageGroup: 'Kids 6–12 Years',
    language: 'English',
    imageUrl: '/images/kids-youth.webp',
    registrationOpen: false,
  },
];

export const fallbackEvents: EventItem[] = [
  {
    slug: 'bloom-within-bangalore',
    title: 'Bloom Within — 3-Day Youth & Identity Workshop',
    eventType: 'meet-greet',
    summary:
      'An interactive offline personality and faith development workshop for sisters aged 12–25 in Central Bangalore.',
    description:
      'Led by Ustadha Ishraaq Hassan with skilled activity trainers, Bloom Within blends heart-to-heart talks on modern challenges, Hijab, Haya, and Muslimah identity with creative baking, nutrition, and crocheting corners.',
    dateLabel: 'Upcoming Batch · Register for Dates',
    timeLabel: '11:00 AM – 5:00 PM IST',
    venueOrMode: 'Central Bangalore (In-Person)',
    speaker: 'Ustadha Ishraaq Hassan & Trainers',
    audience: 'Sisters 12–25 Years',
    feeLabel: 'Registration Required (Limited Seats)',
    imageUrl: '/images/meet-greet.webp',
    registrationOpen: true,
    isUpcoming: true,
    highlights: [
      'Heart-to-heart talks on modern challenges & Muslimah identity',
      'Hands-on creative corners: baking, nutrition & crocheting',
      'Warm sisterhood networking, refreshments & Salah arrangements',
    ],
  },
  {
    slug: 'cup-of-comfort-meet-greet',
    title: 'Cup of Comfort — Sisters Meet & Greet',
    eventType: 'meet-greet',
    summary:
      'An intimate afternoon of warm conversations over tea, heartfelt Islamic reflections, joyful activities, and genuine sisterhood.',
    description:
      'Step beyond the screen and unite with sisters in faith for meaningful connection, laughter, and spiritual renewal in a welcoming setting.',
    dateLabel: 'Upcoming Edition · Open for RSVP',
    timeLabel: '2:30 PM – 5:30 PM IST',
    venueOrMode: 'Richmond Town, Bangalore',
    speaker: 'Elana Muslimah Team',
    audience: 'Sisters 13+',
    feeLabel: 'Limited Seats',
    imageUrl: '/images/sisterhood-bonding.webp',
    registrationOpen: true,
    isUpcoming: true,
    highlights: [
      'Guided reflection circle & interactive ice-breakers',
      'Tea, snacks, and community bonding',
      'Dedicated Salah space and return keepsakes',
    ],
  },
  {
    slug: 'canva-for-education-workshop',
    title: 'Canva for Education — Skill Workshop for Women',
    eventType: 'online',
    summary:
      'A hands-on 2-hour online workshop teaching sisters to design Islamic worksheets, flyers, slides, and educational visuals.',
    description:
      'Designed by women, for women—ideal for Islamic teachers, students, and entrepreneurs. Includes live practice, session recording, and completion certificate.',
    dateLabel: 'Next Cohort Open',
    timeLabel: '2-Hour Live Online Session',
    venueOrMode: 'Online via Zoom (Worldwide)',
    speaker: 'Elana Muslimah Female Trainer',
    audience: 'Sisters Worldwide',
    feeLabel: 'Certificate Included',
    imageUrl: '/images/online-events.webp',
    registrationOpen: true,
    isUpcoming: true,
    highlights: [
      'Beginner-friendly hands-on Canva training',
      'Templates for worksheets, mind maps & da’wah graphics',
      'Full session recording & certificate upon completion',
    ],
  },
  {
    slug: 'signs-of-a-good-and-bad-end',
    title: 'Signs of a Good End & Spiritual Readiness',
    eventType: 'online',
    summary:
      'A free inspiring online reminder by Ustadha Ishraaq Hassan based on authentic Hadith on how Allah guides righteous servants.',
    description:
      'Explore the Prophetic teachings (At-Tirmidhi 2142, Ahmad 11625) on living purposefully and preparing the heart for a blessed meeting with Allah.',
    dateLabel: 'Free Community Reminder',
    timeLabel: '4:30 PM IST',
    venueOrMode: 'Online via Zoom (Worldwide)',
    speaker: 'Ustadha Ishraaq Hassan',
    audience: 'Sisters Worldwide',
    feeLabel: 'Free Session',
    imageUrl: '/images/hero-faith.webp',
    registrationOpen: true,
    isUpcoming: true,
    highlights: [
      'Authentic Hadith commentary & heart reflection',
      'Practical daily habits for steadfastness',
      'Free access for sisters across the globe',
    ],
  },
  {
    slug: 'held-and-heard-healing-workshop',
    title: 'Held & Heard — Group Therapy & Healing Workshop',
    eventType: 'meet-greet',
    summary:
      'A transformative one-day workshop focusing on transitioning from wounds to wisdom, grief recovery, and Islamic self-worth.',
    description:
      'Facilitated by Sister Ishraaq Hassan in Bangalore (with hybrid online access), combining Islamic spiritual healing with supportive group activities.',
    dateLabel: 'Past Edition · Archive / Waitlist',
    timeLabel: '11:00 AM – 5:00 PM IST',
    venueOrMode: 'Coles Road, Bangalore & Online',
    speaker: 'Sister Ishraaq Hassan',
    audience: 'Sisters 14+',
    feeLabel: 'Rs. 499',
    imageUrl: '/images/peaceful-space.webp',
    registrationOpen: false,
    isUpcoming: false,
  },
  {
    slug: 'hearts-in-harmony-hyderabad',
    title: 'Hearts in Harmony — Hyderabad Meet & Greet',
    eventType: 'meet-greet',
    summary:
      'A full-day sisterhood gathering in Hyderabad featuring Sr. Ishraaq Hassan, discussions, lunch, Salah arrangements, and gifts.',
    description:
      'Rooted in Qur’an 13:28—“Surely in the remembrance of Allah do hearts find comfort”—bringing Hyderabad sisters together offline.',
    dateLabel: 'Past Edition · Archive',
    timeLabel: 'Full-Day Gathering',
    venueOrMode: 'Hyderabad, India',
    speaker: 'Sister Ishraaq Hassan',
    audience: 'Sisters 13+',
    imageUrl: '/images/meet-greet.webp',
    registrationOpen: false,
    isUpcoming: false,
  },
];

export const fallbackServices: ServiceItem[] = [
  {
    slug: 'online-counselling',
    title: 'Islamic & Marriage Counselling',
    tagline: 'Qur’an Therapy & Compassionate Guidance',
    description:
      'Faith and mental wellbeing belong together. Our private online counselling integrates Islamic values with supportive guidance to help sisters heal emotionally, navigate marriage challenges, and regain clarity.',
    imageUrl: '/images/peaceful-space.webp',
    ctaLabel: 'Book Counselling Enquiry',
    ctaHref: '/register?type=service&program=Islamic+%26+Marriage+Counselling',
    badge: '1-on-1 Confidential',
  },
  {
    slug: 'personalised-quran-tutoring',
    title: 'Personalised 1-on-1 Qur’an Tutoring',
    tagline: 'English & Urdu Tutors · Choose Your Time',
    description:
      'Tailored one-on-one classes for sisters and children worldwide covering Noorani Qaida (Tajweed), Nazirah (Recitation), and Hifdh (Memorisation) at schedules suited to your timezone.',
    imageUrl: '/images/quran-courses.webp',
    ctaLabel: 'Request a Tutor',
    ctaHref: '/register?type=service&program=Personalised+1-on-1+Quran+Tutoring',
    badge: 'Global Timezones',
  },
  {
    slug: 'fajr-buddies',
    title: 'Fajr Buddies',
    tagline: 'Wake Up for Fajr Together',
    description:
      'The best journeys are never walked alone. Join a caring circle of sisters who gently encourage and check in with each other so pre-dawn prayer becomes a consistent, beloved habit.',
    imageUrl: '/images/fajr-buddies.webp',
    ctaLabel: 'Join Fajr Buddies',
    ctaHref: '/register?type=service&program=Fajr+Buddies',
    badge: 'Accountability Circle',
  },
  {
    slug: 'tahajjud-buddies',
    title: 'Tahajjud Buddies',
    tagline: 'Rise When the World Sleeps',
    description:
      'Seeking closeness to Allah in the stillness of the night? Our Tahajjud Buddies program pairs you with a sister for mutual reminders and encouragement during the blessed final third of the night.',
    imageUrl: '/images/tahajjud-buddies.webp',
    ctaLabel: 'Join Tahajjud Buddies',
    ctaHref: '/register?type=service&program=Tahajjud+Buddies',
    badge: 'Spiritual Growth',
  },
  {
    slug: 'quran-buddies',
    title: 'Qur’an Buddies',
    tagline: 'Consistent Daily Qur’an Connection',
    description:
      'Your accountability crew for daily recitation and revision. Set realistic goals, track your progress with sisters who understand your pace, and stay connected to Allah’s Book without burnout.',
    imageUrl: '/images/spiritual-study.webp',
    ctaLabel: 'Join Qur’an Buddies',
    ctaHref: '/register?type=service&program=Quran+Buddies',
    badge: 'Daily Habit',
  },
  {
    slug: 'ahsan-amal',
    title: 'Ahsan Amal & Project Noor',
    tagline: 'Sadaqah Jariyah · Be a Helper of the Deen (Qur’an 61:14)',
    description:
      'Sponsor a Qur’an student’s scholarship, fund Project Noor & youth empowerment initiatives, enable mental health support, or volunteer your skills fi sabilillah.',
    imageUrl: '/images/ramadan-quran.webp',
    ctaLabel: 'Support Ahsan Amal / Project Noor',
    ctaHref: '/register?type=service&program=Ahsan+Amal+%26+Project+Noor',
    badge: 'Sadaqah Jariyah',
  },
  {
    slug: 'matrimonial-group',
    title: 'Matrimonial Group',
    tagline: 'Faith-Centered Nikah Connections',
    description:
      'A guided matrimonial circle connecting sisters seeking righteous spouses who prioritize faith, character, and building a home centered around Allah.',
    imageUrl: '/images/sisterhood-bonding.webp',
    ctaLabel: 'Join Matrimonial Group',
    ctaHref: '/register?type=service&program=Matrimonial+Group',
    badge: 'Sisters Circle',
  },
  {
    slug: 'hajj-umrah-coaching',
    title: 'Hajj & Umrah Coaching for Sisters',
    tagline: 'Prepare Spiritually & Practically for Your Sacred Journey',
    description:
      'Step-by-step preparation for sisters embarking on Hajj or Umrah—covering Manasik rulings, duas, spiritual readiness, and practical travel guidance.',
    imageUrl: '/images/fajr-buddies.webp',
    ctaLabel: 'Register for Coaching',
    ctaHref: '/register?type=service&program=Hajj+%26+Umrah+Coaching+for+Sisters',
    badge: 'Sacred Journey',
  },
];

export const fallbackPosts: BlogPost[] = [
  {
    slug: 'seeking-protection-and-choosing-sacred-friendships',
    title: 'Seeking Protection and Choosing Sacred Friendships: Reflections on Al-Mu’awwidhatayn',
    publishedAt: '2025-09-09',
    category: 'Self-Reflection',
    excerpt:
      '“Say, ‘I seek refuge in the Lord of daybreak from the evil of that which He created…’” — reflecting on spiritual protection and the companions we keep.',
    body: [
      '“Say, ‘I seek refuge in the Lord of daybreak from the evil of that which He created…’” — Surah Al-Falaq (113:1-2).',
      'SubhanAllah, there are moments in our spiritual lives when we realize how deeply our environment and friendships shape the peace of our hearts. Al-Mu’awwidhatayn remind us to anchor our reliance in Allah alone while thoughtfully nurturing circles that call us toward goodness.',
      'True sisterhood is not merely social comfort—it is companionship that protects your Iman, reminds you of Allah when you forget, and offers sincerity when the world feels noisy.',
    ],
    imageUrl: '/images/hero-sisterhood.webp',
    author: 'Elana Muslimah',
  },
  {
    slug: 'the-healing-power-of-forgiveness',
    title: 'The Healing Power of Forgiveness: Breaking Free from Mental Prison',
    publishedAt: '2025-09-09',
    category: 'Heart & Healing',
    excerpt:
      'A personal reflection on why choosing forgiveness for the sake of Allah is choosing inner freedom over prolonged resentment.',
    body: [
      'We have all been there—replaying a hurtful conversation, reliving a moment of disappointment, and nursing wounds that weigh down our Ibadah and sleep.',
      'Staying trapped in resentment does not rectify the past; it imprisons our own peace. When we remember our own need for Allah’s pardon and forgive for His sake, we hand the burden back to Al-‘Adl, the Most Just.',
      'Forgiveness does not mean ignoring healthy boundaries—it means refusing to let bitterness darken the heart you bring before Allah in Salah.',
    ],
    imageUrl: '/images/peaceful-space.webp',
    author: 'Elana Muslimah',
  },
  {
    slug: 'cleansing-the-heart-ready-to-let-go',
    title: 'Cleansing the Heart: Why I’m Finally Ready to Let Go',
    publishedAt: '2025-08-27',
    category: 'Tadabbur',
    excerpt:
      'Guided by the Hadith on the soundness of the heart, a reflection on releasing jealousy, anger, and invisible emotional weight.',
    body: [
      'The Prophet ﷺ taught us: “There is a piece of flesh in the body—if it is sound, the whole body is sound; and if it is corrupt, the whole body is corrupt. Truly, it is the heart.” (Bukhari & Muslim).',
      'When we pause to audit what lives inside our hearts—comparison, unspoken grudges, or fatigue—we begin the real work of Tazkiyah: daily dua for purification, sincere istighfar, and surrounding ourselves with Qur’anic light.',
    ],
    imageUrl: '/images/tahajjud-buddies.webp',
    author: 'Elana Muslimah',
  },
  {
    slug: 'the-hidden-thorns-we-carry',
    title: 'The Hidden Thorns We Carry: A Journey Toward Sincere Hearts',
    publishedAt: '2025-09-09',
    category: 'Self-Reflection',
    excerpt:
      '“And whoever purifies himself does so for the benefit of his own soul.” — Confronting the quiet struggles that steal our inner stillness.',
    body: [
      '“And whoever purifies himself does so for the benefit of his own soul. And to Allah is the [final] destination.” (Qur’an 35:18).',
      'Each of us carries quiet emotional thorns that we rarely speak aloud. Through authentic Qur’anic reflection and compassionate Islamic counselling, healing becomes an act of worship and renewal.',
    ],
    imageUrl: '/images/spiritual-study.webp',
    author: 'Elana Muslimah',
  },
];

export const fallbackTestimonials: Testimonial[] = [
  {
    id: 'test-1',
    name: 'Sister M.',
    role: 'Hifdh Course Student',
    quote:
      'The best Hifdh teacher I have come across, Alhamdulillah! I used to feel nervous giving my sabaq, but Ma’am makes every session warm and encouraging while still keeping us disciplined on Tajweed.',
    category: 'sisters',
  },
  {
    id: 'test-2',
    name: 'Sister A.',
    role: 'The Blessed Bond Participant',
    quote:
      'I was deeply inspired by Ma’am’s balanced, Sunnah-centered explanation of the rights and responsibilities of women and men in marriage. It brought so much clarity and calm.',
    category: 'marriage',
  },
  {
    id: 'test-3',
    name: 'Parent R.',
    role: 'Junior Scholars Parent',
    quote:
      'Alhamdulillah for Elana Muslimah. Our teacher focuses on children’s growth in both Dunya and Akhirah—encouraging them to speak, ask questions, and love learning their Deen.',
    category: 'kids',
  },
  {
    id: 'test-4',
    name: 'Sister M.',
    role: 'Qur’an Ukhtis Student',
    quote:
      'One thing that truly changed me was the sisterhood bonding. Having sisters to share reflections with, laugh with, and support one another made me realize I am never alone.',
    category: 'sisters',
  },
  {
    id: 'test-5',
    name: 'Parent N.',
    role: 'Noorani Qaida & Nazirah Parent',
    quote:
      'My child is learning accurate pronunciations with patience and daily revision. The interactive lessons make every class engaging and memorable.',
    category: 'kids',
  },
  {
    id: 'test-6',
    name: 'Sister T.',
    role: 'Tafseer Student',
    quote:
      'Understanding the Qur’an while reciting it has transformed my prayer. Studying Tafsir alongside memorization helps the meanings settle deep into the heart.',
    category: 'sisters',
  },
];
