export type Locale = 'en' | 'bn' | 'ar'

export interface TranslationStrings {
  // Common
  common: {
    loading: string
    submit: string
    cancel: string
    save: string
    close: string
    back: string
    next: string
    error: string
    success: string
    logout: string
    login: string
    register: string
    dashboard: string
    home: string
    or: string
    yes: string
    no: string
    search: string
    noData: string
    copy: string
    copied: string
  }
  // Navbar
  nav: {
    course: string
    instructor: string
    fees: string
    schedule: string
    payment: string
    enroll: string
    freeClass: string
    brand: string
  }
  // Hero
  hero: {
    title: string
    gradientText: string
    description: string
    enrollNow: string
    freeClass: string
    instructorName: string
    instructorTitle1: string
    instructorTitle2: string
    instructorTitle3: string
    statCourse: string
    statCourseSub: string
    statFastTrack: string
    statFastTrackSub: string
    statLiveSupport: string
    statLiveSupportSub: string
  }
  // Narrative
  narrative: {
    badge: string
    title: string
    paragraph1: string
    paragraph2: string
    arabicQuote: string
    arabicQuoteMeaning: string
  }
  // Comparison
  comparison: {
    badge: string
    title: string
    whatIsSarf: string
    whatIsSarfDesc: string
    ourSolution: string
    ourSolutionDesc: string
  }
  // Features
  features: {
    badge: string
    title: string
    description: string
    feature1Title: string
    feature1Desc: string
    feature2Title: string
    feature2Desc: string
    feature3Title: string
    feature3Desc: string
    feature4Title: string
    feature4Desc: string
    feature5Title: string
    feature5Desc: string
    feature6Title: string
    feature6Desc: string
    feature7Title: string
    feature7Desc: string
  }
  // Qualification
  qualification: {
    badge: string
    title: string
    step1: string
    step2: string
    step3: string
    step4: string
  }
  // Pricing
  pricing: {
    badge: string
    title: string
    madrashaBg: string
    madrashaPrice: string
    madrashaDuration: string
    madrashaDurationValue: string
    madrashaTarget: string
    madrashaTargetValue: string
    generalBg: string
    generalPrice: string
    generalDuration: string
    generalDurationValue: string
    generalTarget: string
    generalTargetValue: string
    mostPopular: string
    duration: string
    target: string
    liveClasses: string
    assessmentExams: string
    helpline: string
    certificate: string
    renewalBenefits: string
  }
  // Schedule
  schedule: {
    badge: string
    title: string
    freeClass: string
    freeClassDate: string
    admissionEnd: string
    admissionEndDate: string
    classStart: string
    classStartDate: string
    classSchedule: string
    classScheduleDesc: string
    classTime: string
    classTimeDesc: string
    classDuration: string
    classDurationDesc: string
  }
  // Payment
  payment: {
    badgeContact: string
    contactTitle: string
    whatsapp: string
    whatsappNumber: string
    facebook: string
    facebookDesc: string
    badgeSecure: string
    secureTitle: string
    verifiedNumbers: string
    sendMoney: string
    personal: string
  }
  // Footer
  footer: {
    brandDesc: string
    academy: string
    about: string
    mission: string
    vision: string
    courses: string
    allCourses: string
    arabicGrammar: string
    advancedStudies: string
    contact: string
    support: string
    legal: string
    privacyPolicy: string
    terms: string
    refundPolicy: string
    copyright: string
  }
  // Auth
  auth: {
    loginTitle: string
    loginSubtitle: string
    registerTitle: string
    registerSubtitle: string
    email: string
    password: string
    confirmPassword: string
    passwordHint: string
    passwordHintShort: string
    fullName: string
    phone: string
    whatsapp: string
    backgroundType: string
    backgroundGeneral: string
    backgroundMadrasha: string
    currentLevel: string
    city: string
    country: string
    loginButton: string
    registerButton: string
    loggingIn: string
    registering: string
    noAccount: string
    hasAccount: string
    registerLink: string
    loginLink: string
    passwordMinLength: string
    passwordMismatch: string
    emailRequired: string
    nameRequired: string
    registrationSuccess: string
  }
  // Student Dashboard
  student: {
    profile: string
    calendar: string
    liveClasses: string
    announcements: string
    learningHistory: string
    goodMorning: string
    goodAfternoon: string
    goodEvening: string
    notifications: string
    markAllRead: string
    noNotifications: string
    paymentPending: string
    paymentPendingDesc: string
    paymentPendingWait: string
    paymentRejected: string
    paymentRejectedDesc: string
    submitPayment: string
    submitPaymentDesc: string
    planSelection: string
    madrasha: string
    general: string
    paymentMethod: string
    amount: string
    transactionId: string
    submitPaymentButton: string
    submitting: string
    paymentSubmitted: string
    paymentSubmittedDesc: string
    goToHome: string
  }
  // Instructor
  instructor: {
    panel: string
    welcome: string
    comingSoon: string
  }
}

const en: TranslationStrings = {
  common: {
    loading: 'Loading...',
    submit: 'Submit',
    cancel: 'Cancel',
    save: 'Save',
    close: 'Close',
    back: 'Back',
    next: 'Next',
    error: 'Error',
    success: 'Success',
    logout: 'Logout',
    login: 'Login',
    register: 'Register',
    dashboard: 'Dashboard',
    home: 'Home',
    or: 'or',
    yes: 'Yes',
    no: 'No',
    search: 'Search',
    noData: 'No data found',
    copy: 'Copy',
    copied: 'Copied',
  },
  nav: {
    course: 'Course',
    instructor: 'Instructor',
    fees: 'Fees',
    schedule: 'Schedule',
    payment: 'Payment',
    enroll: 'Enroll',
    freeClass: 'Free Class',
    brand: 'AT TAHEEL',
  },
  hero: {
    title: 'Online Ilmus Sarf Course',
    gradientText: 'Learn Arabic Grammar Easily',
    description: 'A specially designed online Arabic grammar course for students with Dakhil and General Madrasa backgrounds. Let\'s learn Arabic through simple and practical lessons.',
    enrollNow: 'Enroll Now',
    freeClass: 'Watch Free Class',
    instructorName: 'Ustaz Fayez Bin Mahmud',
    instructorTitle1: 'Lecturer, (Acting) IIUC',
    instructorTitle2: 'Management & Islamic Studies Dept.',
    instructorTitle3: 'International Islamic University Chittagong',
    statCourse: '5-Step Course',
    statCourseSub: 'Structured Learning',
    statFastTrack: 'Complete in 2-3 Months',
    statFastTrackSub: 'Fast Track',
    statLiveSupport: 'Live Support',
    statLiveSupportSub: 'Ustaz Helpline',
  },
  narrative: {
    badge: 'Story & Aspiration',
    title: 'Is the dream of understanding Quran directly from Arabic still unfulfilled?',
    paragraph1: 'The longing remains in the heart. Fulfilling this dream is almost impossible without mastery of Ilmun Nahwu and Sarf. Nahwu and Sarf are two inseparable parts of Arabic grammar, each dependent on the other.',
    paragraph2: 'By achieving proficiency in both Ilmus Sarf and Ilmun Nahwu, a student can gain the ability to read Arabic without harakat and extract meaning from Arabic text directly.',
    arabicQuote: 'النحو أبو العلوم والصرف أمها',
    arabicQuoteMeaning: '(Meaning: Nahwu is the father of Arabic knowledge, and Sarf is its mother)',
  },
  comparison: {
    badge: 'Problem to Solution',
    title: 'From Rote Pressure to Rule-Based Proficiency',
    whatIsSarf: 'What is Ilmus Sarf Course?',
    whatIsSarfDesc: 'Arabic verbs, roots, and masdar forms are countless. Memorizing them individually is impractical. Ilmus Sarf teaches the rules, weights, and patterns of word transformation.',
    ourSolution: 'Our Solution',
    ourSolutionDesc: 'This course teaches patterns of hundreds of word forms in a step-by-step structured method. This reduces rote pressure, creates rule-based understanding, and makes Arabic reading easier.',
  },
  features: {
    badge: 'Course Intelligence',
    title: 'Premium Bento Learning System',
    description: 'Each feature keeps the student within fast understanding, practice, assessment, and continuous support.',
    feature1Title: 'Practice Directly from Quranic Verses',
    feature1Desc: 'Practical practice directly from the text (nass) of Quranic verses.',
    feature2Title: '5-Step Structured Course',
    feature2Desc: 'Passing the Level Assessment Exam at each step is mandatory to proceed.',
    feature3Title: 'Guaranteed Proficiency',
    feature3Desc: 'Completing the course by passing all steps will build solid proficiency in Ilmus Sarf, Insha-Allah.',
    feature4Title: 'Complete in 2-3 Months',
    feature4Desc: 'Being level-based, the course can be successfully completed within 2-3 months.',
    feature5Title: '1 Month Free Teaching & 50% Discount',
    feature5Desc: 'If it takes longer than the specified time, one more month of free teaching and 50% discount on Admission Renewal Service later.',
    feature6Title: 'Theoretical vs Practical',
    feature6Desc: 'Each step is organized scientifically; practical (تطبيقي) reliance is greater than theoretical (نظري).',
    feature7Title: 'Extra Support & Ustaz Helpline',
    feature7Desc: 'Extra Support for lagging students, Ustaz Helpline outside class hours, certificate and token facilities.',
  },
  qualification: {
    badge: 'Qualification Timeline',
    title: 'Qualifications for Course Participation',
    step1: 'Must be able to read the Holy Quran properly.',
    step2: 'Must be able to write basic Arabic by hand.',
    step3: 'Must have a smartphone and uninterrupted internet connection.',
    step4: 'Must have the mindset to maintain focus, effort, and consistency.',
  },
  pricing: {
    badge: 'Pricing 3.0',
    title: 'Admission Plan According to Your Background',
    madrashaBg: 'Madrasha Background',
    madrashaPrice: '3,900 Taka',
    madrashaDuration: 'Duration',
    madrashaDurationValue: '4-5 Months',
    madrashaTarget: 'Target',
    madrashaTargetValue: 'Class 8 to Fazil-Kamil Level',
    generalBg: 'General Background',
    generalPrice: '5,300 Taka',
    generalDuration: 'Duration',
    generalDurationValue: '6-7 Months',
    generalTarget: 'Target',
    generalTargetValue: 'Class 10 to University Level',
    mostPopular: 'Most Popular',
    duration: 'Duration',
    target: 'Target',
    liveClasses: 'Live Classes',
    assessmentExams: 'Assessment Exams',
    helpline: 'Helpline',
    certificate: 'Certificate',
    renewalBenefits: 'Renewal Benefits',
  },
  schedule: {
    badge: 'Program Roadmap',
    title: 'Important Dates & Class Command Center',
    freeClass: 'Free Class',
    freeClassDate: '05 June 2026',
    admissionEnd: 'Admission Ends',
    admissionEndDate: '15 June 2026',
    classStart: 'Class Starts',
    classStartDate: '20 June 2026',
    classSchedule: 'Class Schedule',
    classScheduleDesc: '3 days per week: Thursday + Saturday + Monday or Friday + Sunday + Tuesday.',
    classTime: 'Class Time',
    classTimeDesc: 'Day slot starts after Fajr or night slot starts after Maghrib.',
    classDuration: 'Class Duration',
    classDurationDesc: 'Each session lasts 2 hours.',
  },
  payment: {
    badgeContact: 'Office Support',
    contactTitle: 'Contact Directly for Admission Support',
    whatsapp: 'WhatsApp',
    whatsappNumber: 'WhatsApp Only: 01310787139',
    facebook: 'Facebook',
    facebookDesc: 'Or knock on At Taheel Academy Facebook Page.',
    badgeSecure: 'Secure Payment Console',
    secureTitle: 'Direct Merchant Payment Terminal',
    verifiedNumbers: 'Verified Payment Numbers',
    sendMoney: 'Send Money',
    personal: 'bKash / Nagad Personal',
  },
  footer: {
    brandDesc: 'A premium Islamic education platform where Arabic is taught through the combination of modern technology and traditional knowledge.',
    academy: 'Academy',
    about: 'About',
    mission: 'Mission',
    vision: 'Vision',
    courses: 'Courses',
    allCourses: 'All Courses',
    arabicGrammar: 'Arabic Grammar',
    advancedStudies: 'Advanced Studies',
    contact: 'Contact',
    support: 'Support',
    legal: 'Legal',
    privacyPolicy: 'Privacy Policy',
    terms: 'Terms',
    refundPolicy: 'Refund Policy',
    copyright: '© 2026 At Taheel Academy',
  },
  auth: {
    loginTitle: 'Login',
    loginSubtitle: 'Access your account',
    registerTitle: 'Create New Account',
    registerSubtitle: 'Join At Taheel Academy',
    email: 'Email',
    password: 'Password',
    confirmPassword: 'Confirm Password',
    passwordHint: 'Create a new password (6+ chars) — NOT your email password',
    passwordHintShort: 'New password for this platform (6+ characters)',
    fullName: 'Full Name',
    phone: 'Phone Number',
    whatsapp: 'WhatsApp Number',
    backgroundType: 'Background Type',
    backgroundGeneral: 'General',
    backgroundMadrasha: 'Madrasha',
    currentLevel: 'Current Class / Level',
    city: 'City',
    country: 'Country',
    loginButton: 'Login',
    registerButton: 'Create Account',
    loggingIn: 'Logging in...',
    registering: 'Registering...',
    noAccount: "Don't have an account? ",
    hasAccount: 'Already have an account? ',
    registerLink: 'Register',
    loginLink: 'Login',
    passwordMinLength: 'Password must be at least 6 characters',
    passwordMismatch: 'Passwords do not match',
    emailRequired: 'Email is required',
    nameRequired: 'Name is required',
    registrationSuccess: 'Registration successful!',
  },
  student: {
    profile: 'Profile',
    calendar: 'Calendar',
    liveClasses: 'Live Classes',
    announcements: 'Announcements',
    learningHistory: 'Learning History',
    goodMorning: 'Good Morning',
    goodAfternoon: 'Good Afternoon',
    goodEvening: 'Good Evening',
    notifications: 'Notifications',
    markAllRead: 'Mark all read',
    noNotifications: 'No notifications',
    paymentPending: 'Payment Under Review',
    paymentPendingDesc: 'Your payment has been submitted. Dashboard access will be activated after instructor review. Please wait.',
    paymentPendingWait: 'Usually approved within 24 hours',
    paymentRejected: 'Payment Rejected',
    paymentRejectedDesc: 'Your payment has been rejected. Please resubmit with correct information.',
    submitPayment: 'Submit Payment',
    submitPaymentDesc: 'Submit your payment to get dashboard access. After instructor approval, you can use the full dashboard.',
    planSelection: 'Select Plan',
    madrasha: 'Madrasha',
    general: 'General',
    paymentMethod: 'Payment Method',
    amount: 'Amount (৳)',
    transactionId: 'Transaction ID',
    submitPaymentButton: 'Submit Payment',
    submitting: 'Submitting...',
    paymentSubmitted: 'Payment Submitted!',
    paymentSubmittedDesc: 'Your payment has been submitted successfully. Dashboard access will be activated after instructor review.',
    goToHome: 'Go to Homepage',
  },
  instructor: {
    panel: 'Instructor Panel',
    welcome: 'Welcome',
    comingSoon: 'Instructor dashboard coming soon.',
  },
}

const bn: TranslationStrings = {
  common: {
    loading: 'লোড হচ্ছে...',
    submit: 'জমা দিন',
    cancel: 'বাতিল',
    save: 'সংরক্ষণ',
    close: 'বন্ধ',
    back: 'ফিরে যান',
    next: 'পরবর্তী',
    error: 'ত্রুটি',
    success: 'সফল',
    logout: 'লগআউট',
    login: 'লগইন',
    register: 'নিবন্ধন',
    dashboard: 'ড্যাশবোর্ড',
    home: 'হোম',
    or: 'অথবা',
    yes: 'হ্যাঁ',
    no: 'না',
    search: 'খুঁজুন',
    noData: 'কোনো তথ্য পাওয়া যায়নি',
    copy: 'কপি',
    copied: 'কপি হয়েছে',
  },
  nav: {
    course: 'কোর্স',
    instructor: 'ইন্সট্রাক্টর',
    fees: 'ফি',
    schedule: 'শিডিউল',
    payment: 'পেমেন্ট',
    enroll: 'ভর্তি হন',
    freeClass: 'ফ্রি ক্লাস দেখুন',
    brand: 'AT TAHEEL',
  },
  hero: {
    title: 'অনলাইন ইলমুস সরফ কোর্স',
    gradientText: 'আরবী ব্যাকরণ সহজে শিখুন',
    description: 'দাখিল ও জেনারেল মাদ্রাসা ব্যাকগ্রাউন্ডের শিক্ষার্থীদের জন্য বিশেষভাবে ডিজাইন করা অনলাইন আরবি ব্যাকরণ কোর্স। চলুন সহজ ও প্র্যাকটিক্যাল পাঠে আরবি শিখি।',
    enrollNow: 'এখনই ভর্তি হন',
    freeClass: 'ফ্রি ক্লাস দেখুন',
    instructorName: 'উস্তায ফায়েজ বিন মাহমুদ',
    instructorTitle1: 'লেকচারার,(ভারপ্রাপ্ত) IIUC',
    instructorTitle2: 'ম্যানেজমেন্ট এন্ড ইসলামিক স্টাডিজ বিভাগ',
    instructorTitle3: 'ইন্টারন্যাশনাল ইসলামিক ইউনিভার্সিটি চট্টগ্রাম',
    statCourse: '৫ ধাপের কোর্স',
    statCourseSub: 'Structured Learning',
    statFastTrack: '২-৩ মাসে সম্পন্ন',
    statFastTrackSub: 'Fast Track',
    statLiveSupport: 'লাইভ সাপোর্ট',
    statLiveSupportSub: 'Ustaz Helpline',
  },
  narrative: {
    badge: 'Story & Aspiration',
    title: 'কোরআনের অর্থ সরাসরি আরবি থেকে বোঝার স্বপ্ন কি অধরাই রয়ে গেল?',
    paragraph1: 'বুকের ভেতর হাহাকার থেকেই গেলো। মূলত এই স্বপ্ন পূরণ করা ইলমুন নাহু ও সরফের দক্ষতা ব্যতীত প্রায় অসম্ভব। নাহু ও সরফ হলো আরবি ব্যাকরণের দুটি অবিচ্ছেদ্য অংশ। একটি অপরটির উপর নির্ভরশীল।',
    paragraph2: 'ইলমুস সরফ ও ইলমুন নাহু, উভয় শাস্ত্রে দক্ষতা অর্জন করতে পারলেই একজন শিক্ষার্থী সরাসরি হরকতবিহীন আরবি পড়ার যোগ্যতা এবং আরবি নস থেকে অর্থ বের করার সক্ষমতা অর্জন করতে পারেন।',
    arabicQuote: 'النحو أبو العلوم والصرف أمها',
    arabicQuoteMeaning: '(অর্থাৎ, নাহু হলো আরবি জ্ঞানের পিতা, আর সরফ হলো তার মা)',
  },
  comparison: {
    badge: 'Problem to Solution',
    title: 'মুখস্থের চাপ থেকে নিয়মভিত্তিক দক্ষতায়',
    whatIsSarf: 'ইলমুস সরফ কোর্স কী?',
    whatIsSarfDesc: 'আরবি ক্রিয়া, শব্দমূল ও মাসদারের রূপ অসংখ্য। এগুলো আলাদা আলাদা মুখস্থ করা বাস্তবসম্মত নয়। ইলমুস সরফ শব্দের রূপান্তরের নিয়ম, ওজন ও প্যাটার্ন বুঝিয়ে দেয়।',
    ourSolution: 'আমাদের সমাধান',
    ourSolutionDesc: 'এই কোর্সে ধাপে ধাপে সাজানো পদ্ধতিতে শত শত শব্দরূপের প্যাটার্ন শেখানো হয়। ফলে মুখস্থের চাপ কমে, নিয়মভিত্তিক বোঝাপড়া তৈরি হয় এবং আরবি পাঠ সহজ হয়।',
  },
  features: {
    badge: 'Course Intelligence',
    title: 'প্রিমিয়াম বেন্টো লার্নিং সিস্টেম',
    description: 'প্রতিটি ফিচার শিক্ষার্থীকে দ্রুত বোঝা, অনুশীলন, মূল্যায়ন এবং ধারাবাহিক সহায়তার ভেতর রাখে।',
    feature1Title: 'সরাসরি কোরআন আয়াত থেকে অনুশীলন',
    feature1Desc: 'সরাসরি কোরআনের আয়াতের نص বা টেক্সট থেকে প্র্যাকটিক্যাল অনুশীলন।',
    feature2Title: '৫টি ধাপে সাজানো কোর্স',
    feature2Desc: 'প্রতিটি ধাপ অতিক্রম করার জন্য Level Assessment Exam-এ উত্তীর্ণ হওয়া বাধ্যতামূলক।',
    feature3Title: 'নিশ্চিতভাবে পারদর্শীতা',
    feature3Desc: 'সকল ধাপে উত্তীর্ণ হয়ে কোর্স সম্পন্ন করলে ইলমুস সরফে দৃঢ় দক্ষতা তৈরি হবে, ইনশা-আল্লাহ।',
    feature4Title: '২-৩ মাসে কোর্স সম্পন্ন',
    feature4Desc: 'কোর্সটি লেভেল ভিত্তিক হওয়ায় ২-৩ মাসের মধ্যেও সফলভাবে সম্পন্ন করা সম্ভব।',
    feature5Title: '১ মাস ফ্রি টিচিং ও ৫০% ডিসকাউন্ট',
    feature5Desc: 'নির্ধারিত সময়ের চেয়ে বেশি লাগলে আরও এক মাস ফ্রি টিচিং এবং পরবর্তী সময়ে ৫০% ডিসকাউন্টে Admission Renewal Service।',
    feature6Title: 'তত্ত্বীয় বনাম প্র্যাকটিক্যাল',
    feature6Desc: 'প্রতিটি ধাপ বৈজ্ঞানিক পদ্ধতিতে সাজানো; نظري ধারার তুলনায় تطبيقي নির্ভরতা বেশি।',
    feature7Title: 'Extra Support ও Ustaz Helpline',
    feature7Desc: 'পিছিয়ে পড়া শিক্ষার্থীদের জন্য Extra Support, ক্লাস সময়ের বাইরে Ustaz Helpline, সার্টিফিকেট ও টোকেন সুবিধা।',
  },
  qualification: {
    badge: 'Qualification Timeline',
    title: 'কোর্সে অংশগ্রহণের যোগ্যতা',
    step1: 'পবিত্র কোরআন বিশুদ্ধভাবে পড়তে জানতে হবে।',
    step2: 'মৌলিক পর্যায়ের আরবি হাতে লিখতে পারতে হবে।',
    step3: 'স্মার্টফোন ও নিরবিচ্ছিন্ন ইন্টারনেট সংযোগ থাকা।',
    step4: 'একাগ্রতা, পরিশ্রম ও ধারাবাহিকতা বজায় রাখার মানসিকতা থাকা।',
  },
  pricing: {
    badge: 'Pricing 3.0',
    title: 'আপনার ব্যাকগ্রাউন্ড অনুযায়ী ভর্তি প্ল্যান',
    madrashaBg: 'মাদ্রাসা ব্যাকগ্রাউন্ড',
    madrashaPrice: '৩৯০০ টাকা',
    madrashaDuration: 'মেয়াদ',
    madrashaDurationValue: '৪-৫ মাস',
    madrashaTarget: 'টার্গেট',
    madrashaTargetValue: '৮ম শ্রেণী থেকে ফাযিল-কামিল পর্যায়',
    generalBg: 'জেনারেল ব্যাকগ্রাউন্ড',
    generalPrice: '৫৩০০ টাকা',
    generalDuration: 'মেয়াদ',
    generalDurationValue: '৬-৭ মাস',
    generalTarget: 'টার্গেট',
    generalTargetValue: '১০ম শ্রেণী থেকে বিশ্ববিদ্যালয় পর্যায়',
    mostPopular: 'Most Popular',
    duration: 'মেয়াদ',
    target: 'টার্গেট',
    liveClasses: 'Live Classes',
    assessmentExams: 'Assessment Exams',
    helpline: 'Helpline',
    certificate: 'Certificate',
    renewalBenefits: 'Renewal Benefits',
  },
  schedule: {
    badge: 'Program Roadmap',
    title: 'গুরুত্বপূর্ণ তারিখ ও ক্লাস কমান্ড সেন্টার',
    freeClass: 'ফ্রি ক্লাস',
    freeClassDate: '০৫ জুন ২০২৬',
    admissionEnd: 'ভর্তি শেষ',
    admissionEndDate: '১৫ জুন ২০২৬',
    classStart: 'ক্লাস শুরু',
    classStartDate: '২০ জুন ২০২৬',
    classSchedule: 'ক্লাস শিডিউল',
    classScheduleDesc: 'সপ্তাহে ৩ দিন: বৃহস্পতিবার + শনি + সোম অথবা জুমাবার + রবিবার + মঙ্গলবার।',
    classTime: 'ক্লাসের সময়',
    classTimeDesc: 'দিনের স্লট ফজরের পর থেকে শুরু অথবা রাতের স্লট মাগরিবের পর থেকে শুরু।',
    classDuration: 'ক্লাসের ব্যাপ্তিকাল',
    classDurationDesc: 'প্রতিটি সেশন দীর্ঘ ২ ঘণ্টা ব্যাপী অনুষ্ঠিত হবে।',
  },
  payment: {
    badgeContact: 'Office Support',
    contactTitle: 'ভর্তি সহায়তার জন্য সরাসরি যোগাযোগ করুন',
    whatsapp: 'WhatsApp',
    whatsappNumber: 'শুধুমাত্র WhatsApp: 01310787139',
    facebook: 'Facebook',
    facebookDesc: 'অথবা At Taheel Academy-এর Facebook Page-এ নক করুন।',
    badgeSecure: 'Secure Payment Console',
    secureTitle: 'Direct Merchant Payment Terminal',
    verifiedNumbers: 'Verified Payment Numbers',
    sendMoney: 'Send Money করুন',
    personal: 'বিকাশ / নগদ Personal',
  },
  footer: {
    brandDesc: 'একটি প্রিমিয়াম ইসলামিক শিক্ষা প্ল্যাটফর্ম, যেখানে আধুনিক প্রযুক্তি ও ঐতিহ্যবাহী জ্ঞানের সমন্বয়ে আরবি শেখানো হয়।',
    academy: 'Academy',
    about: 'About',
    mission: 'Mission',
    vision: 'Vision',
    courses: 'Courses',
    allCourses: 'All Courses',
    arabicGrammar: 'Arabic Grammar',
    advancedStudies: 'Advanced Studies',
    contact: 'Contact',
    support: 'Support',
    legal: 'Legal',
    privacyPolicy: 'Privacy Policy',
    terms: 'Terms',
    refundPolicy: 'Refund Policy',
    copyright: '© 2026 At Taheel Academy',
  },
  auth: {
    loginTitle: 'লগইন করুন',
    loginSubtitle: 'আপনার অ্যাকাউন্টে প্রবেশ করুন',
    registerTitle: 'নতুন অ্যাকাউন্ট তৈরি করুন',
    registerSubtitle: 'At Taheel Academy-তে যোগ দিন',
    email: 'Email',
    password: 'Password',
    confirmPassword: 'Confirm Password',
    passwordHint: 'নতুন পাসওয়ার্ড তৈরি করুন (৬+ অক্ষর) — ইমেইলের পাসওয়ার্ড নয়!',
    passwordHintShort: 'এই ওয়েবসাইটের জন্য নতুন পাসওয়ার্ড (৬+ অক্ষর)',
    fullName: 'Full Name',
    phone: 'Phone Number',
    whatsapp: 'WhatsApp Number',
    backgroundType: 'Background Type',
    backgroundGeneral: 'General',
    backgroundMadrasha: 'Madrasha',
    currentLevel: 'Current Class / Level',
    city: 'City',
    country: 'Country',
    loginButton: 'লগইন করুন',
    registerButton: 'অ্যাকাউন্ট তৈরি করুন',
    loggingIn: 'লগইন হচ্ছে...',
    registering: 'নিবন্ধন হচ্ছে...',
    noAccount: 'অ্যাকাউন্ট নেই? ',
    hasAccount: 'অ্যাকাউন্ট আছে? ',
    registerLink: 'নিবন্ধন করুন',
    loginLink: 'লগইন করুন',
    passwordMinLength: 'পাসওয়ার্ড কমপক্ষে ৬ অক্ষরের হতে হবে',
    passwordMismatch: 'পাসওয়ার্ড মিলছে না',
    emailRequired: 'ইমেইল আবশ্যক',
    nameRequired: 'নাম আবশ্যক',
    registrationSuccess: 'নিবন্ধন সফল!',
  },
  student: {
    profile: 'প্রোফাইল',
    calendar: 'ক্যালেন্ডার',
    liveClasses: 'লাইভ ক্লাস',
    announcements: 'ঘোষণা',
    learningHistory: 'শিক্ষা ইতিহাস',
    goodMorning: 'সুপ্রভাত',
    goodAfternoon: 'শুভ দুপুর',
    goodEvening: 'শুভ সন্ধ্যা',
    notifications: 'বিজ্ঞপ্তি',
    markAllRead: 'সব পড়ুন',
    noNotifications: 'কোনো বিজ্ঞপ্তি নেই',
    paymentPending: 'পেমেন্ট পর্যালোচনাধীন',
    paymentPendingDesc: 'আপনার পেমেন্ট জমা দেওয়া হয়েছে। ইন্সট্রাক্টর পর্যালোচনা করার পর আপনার ড্যাশবোর্ড অ্যাক্সেস সক্রিয় হবে। অনুগ্রহ করে অপেক্ষা করুন।',
    paymentPendingWait: 'সাধারণত ২৪ ঘণ্টার মধ্যে অনুমোদিত হয়',
    paymentRejected: 'পেমেন্ট প্রত্যাখ্যাত',
    paymentRejectedDesc: 'আপনার পেমেন্ট প্রত্যাখ্যাত করা হয়েছে। অনুগ্রহ করে সঠিক তথ্য দিয়ে আবার জমা দিন।',
    submitPayment: 'পেমেন্ট জমা দিন',
    submitPaymentDesc: 'ড্যাশবোর্ড অ্যাক্সেস পেতে আপনার পেমেন্ট জমা দিন। ইন্সট্রাক্টর অনুমোদনের পর আপনি সম্পূর্ণ ড্যাশবোর্ড ব্যবহার করতে পারবেন।',
    planSelection: 'প্ল্যান নির্বাচন',
    madrasha: 'মাদরাসা',
    general: 'জেনারেল',
    paymentMethod: 'পেমেন্ট মাধ্যম',
    amount: 'পরিমাণ (৳)',
    transactionId: 'ট্রানজেকশন আইডি',
    submitPaymentButton: 'পেমেন্ট জমা দিন',
    submitting: 'জমা হচ্ছে...',
    paymentSubmitted: 'পেমেন্ট জমা হয়েছে!',
    paymentSubmittedDesc: 'আপনার পেমেন্ট সফলভাবে জমা হয়েছে। ইন্সট্রাক্টর পর্যালোচনা করার পর আপনার ড্যাশবোর্ড অ্যাক্সেস সক্রিয় হবে।',
    goToHome: 'হোমপেজে যান',
  },
  instructor: {
    panel: 'ইন্সট্রাক্টর প্যানেল',
    welcome: 'স্বাগতম',
    comingSoon: 'ইন্সট্রাক্টর ড্যাশবোর্ড শীঘ্রই আসছে।',
  },
}

const ar: TranslationStrings = {
  common: {
    loading: 'جار التحميل...',
    submit: 'إرسال',
    cancel: 'إلغاء',
    save: 'حفظ',
    close: 'إغلاق',
    back: 'رجوع',
    next: 'التالي',
    error: 'خطأ',
    success: 'نجاح',
    logout: 'تسجيل الخروج',
    login: 'تسجيل الدخول',
    register: 'التسجيل',
    dashboard: 'لوحة التحكم',
    home: 'الرئيسية',
    or: 'أو',
    yes: 'نعم',
    no: 'لا',
    search: 'بحث',
    noData: 'لا توجد بيانات',
    copy: 'نسخ',
    copied: 'تم النسخ',
  },
  nav: {
    course: 'الدورة',
    instructor: 'المعلم',
    fees: 'الرسوم',
    schedule: 'الجدول',
    payment: 'الدفع',
    enroll: 'التسجيل',
    freeClass: 'فصل مجاني',
    brand: 'AT TAHEEL',
  },
  hero: {
    title: 'دورة علم الصرف عبر الإنترنت',
    gradientText: 'تعلم النحو العربي بسهولة',
    description: 'دورة نحو عربي عبر الإنترنت مصممة خصيصًا للطلاب من خلفية المدارس الدينية والعامة. هيا نتعلم العربية من خلال دروس بسيطة وعملية.',
    enrollNow: 'سجل الآن',
    freeClass: 'شاهد فصلًا مجانيًا',
    instructorName: 'الأستاذ فايز بن محمود',
    instructorTitle1: 'محاضر، (بالنيابة) IIUC',
    instructorTitle2: 'قسم الإدارة والدراسات الإسلامية',
    instructorTitle3: 'الجامعة الإسلامية الدولية Chattagram',
    statCourse: 'دورة من 5 خطوات',
    statCourseSub: 'تعلم منظم',
    statFastTrack: 'اكتمل في 2-3 أشهر',
    statFastTrackSub: 'مسار سريع',
    statLiveSupport: 'دعم مباشر',
    statLiveSupportSub: 'خط مساعدة الأستاذ',
  },
  narrative: {
    badge: 'القصة والطموح',
    title: 'هل بقي حلم فهم القرآن مباشرة من العربية معلقًا؟',
    paragraph1: 'بقي النداء في القلب. تحقيق هذا الحلم شبه مستحيل بدون إتقان علم النحو والصرف. النحو والصرف جزآن لا يتجزآن من قواعد اللغة العربية، كل منهما يعتمد على الآخر.',
    paragraph2: 'بإتقان علم الصرف وعلم النحو، يمكن للطالب اكتساب القدرة على قراءة العربية بدون حركات واستخراج المعنى من النص العربي مباشرة.',
    arabicQuote: 'النحو أبو العلوم والصرف أمها',
    arabicQuoteMeaning: '(أي: النحو هو أبو العلوم العربية، والصرف أمها)',
  },
  comparison: {
    badge: 'من المشكلة إلى الحل',
    title: 'من ضغط الحفظ إلى الكفاءة القائمة على القواعد',
    whatIsSarf: 'ما هي دورة علم الصرف؟',
    whatIsSarfDesc: 'الأفعال والجذور والمصادر العربية لا حصر لها. حفظها بشكل فردي غير عملي. علم الصرف يعلم قواعد تحويل الكلمات وأوزانها وأنماطها.',
    ourSolution: 'حلنا',
    ourSolutionDesc: 'تعلم هذه الدورة أنماط مئات أشكال الكلمات بطريقة منظمة خطوة بخطوة. مما يقلل ضغط الحفظ ويخلق فهمًا قائمًا على القواعد ويجعل القراءة العربية أسهل.',
  },
  features: {
    badge: 'ذكاء الدورة',
    title: 'نظام تعلم بنتو المتميز',
    description: 'كل ميزة تبقي الطالب ضمن الفهم السريع والممارسة والتقييم والدعم المستمر.',
    feature1Title: 'ممارسة مباشرة من آيات القرآن',
    feature1Desc: 'ممارسة عملية مباشرة من نص الآيات القرآنية.',
    feature2Title: 'دورة منظمة من 5 خطوات',
    feature2Desc: 'اجتياز امتحان تقييم المستوى في كل خطوة إلزامي للتقدم.',
    feature3Title: 'إتقان مضمون',
    feature3Desc: 'إكمال الدورة باجتياز جميع الخطوات سيبني كفاءة متينة في علم الصرف، إن شاء الله.',
    feature4Title: 'اكتمال في 2-3 أشهر',
    feature4Desc: 'بما أن الدورة قائمة على المستويات، يمكن إكمالها بنجاح خلال 2-3 أشهر.',
    feature5Title: 'شهر مجاني وخصم 50%',
    feature5Desc: 'إذا استغرق وقتًا أطول من المحدد، شهر تعليم مجاني إضافي وخصم 50% على تجديد القبول.',
    feature6Title: 'نظري مقابل عملي',
    feature6Desc: 'كل خطوة منظمة علميًا؛ الاعتماد العملي أكبر من النظري.',
    feature7Title: 'دعم إضافي وخط مساعدة الأستاذ',
    feature7Desc: 'دعم إضافي للطلاب المتأخرين، خط مساعدة الأستاذ خارج أوقات الفصل، شهادة ومرافق الرمز.',
  },
  qualification: {
    badge: 'الجدول الزمني للمؤهلات',
    title: 'مؤهلات المشاركة في الدورة',
    step1: 'يجب القدرة على قراءة القرآن الكريم بشكل صحيح.',
    step2: 'يجب القدرة على كتابة العربية الأساسية يدويًا.',
    step3: 'يجب أن يكون لديك هاتف ذكي واتصال إنترنت متواصل.',
    step4: 'يجب أن يكون لديك عقلية للحفاظ على التركيز والجهد والاستمرارية.',
  },
  pricing: {
    badge: 'التسعير 3.0',
    title: 'خطة القبول حسب خلفيتك',
    madrashaBg: 'خلفية المدرسة الدينية',
    madrashaPrice: '3,900 تاكا',
    madrashaDuration: 'المدة',
    madrashaDurationValue: '4-5 أشهر',
    madrashaTarget: 'الهدف',
    madrashaTargetValue: 'من الصف الثامن إلى مستوى الفاضل-كامل',
    generalBg: 'خلفية عامة',
    generalPrice: '5,300 تاكا',
    generalDuration: 'المدة',
    generalDurationValue: '6-7 أشهر',
    generalTarget: 'الهدف',
    generalTargetValue: 'من الصف العاشر إلى مستوى الجامعة',
    mostPopular: 'الأكثر شعبية',
    duration: 'المدة',
    target: 'الهدف',
    liveClasses: 'فصول مباشرة',
    assessmentExams: 'امتحانات تقييم',
    helpline: 'خط المساعدة',
    certificate: 'شهادة',
    renewalBenefits: 'مزايا التجديد',
  },
  schedule: {
    badge: 'خارطة طريق البرنامج',
    title: 'التواريخ المهمة ومركز قيادة الفصول',
    freeClass: 'فصل مجاني',
    freeClassDate: '05 يونيو 2026',
    admissionEnd: 'انتهاء القبول',
    admissionEndDate: '15 يونيو 2026',
    classStart: 'بداية الفصول',
    classStartDate: '20 يونيو 2026',
    classSchedule: 'جدول الفصول',
    classScheduleDesc: '3 أيام في الأسبوع: الخميس + السبت + الاثنين أو الجمعة + الأحد + الثلاثاء.',
    classTime: 'وقت الفصل',
    classTimeDesc: 'الفترة النهارية تبدأ بعد الفجر أو الفترة المسائية تبدأ بعد المغرب.',
    classDuration: 'مدة الفصل',
    classDurationDesc: 'كل جلسة تستمر لمدة ساعتين.',
  },
  payment: {
    badgeContact: 'دعم المكتب',
    contactTitle: 'تواصل مباشرة لدعم القبول',
    whatsapp: 'واتساب',
    whatsappNumber: 'واتساب فقط: 01310787139',
    facebook: 'فيسبوك',
    facebookDesc: 'أو تواصل مع صفحة At Taheel Academy على فيسبوك.',
    badgeSecure: 'وحدة الدفع الآمن',
    secureTitle: 'محطة دفع التاجر المباشر',
    verifiedNumbers: 'أرقام الدفع المعتمدة',
    sendMoney: 'أرسل المال',
    personal: 'بيكاش / ناجاد شخصي',
  },
  footer: {
    brandDesc: 'منصة تعليمية إسلامية متميزة حيث تُدرس العربية من خلال الجمع بين التكنولوجيا الحديثة والمعرفة التقليدية.',
    academy: 'الأكاديمية',
    about: 'حول',
    mission: 'الرسالة',
    vision: 'الرؤية',
    courses: 'الدورات',
    allCourses: 'جميع الدورات',
    arabicGrammar: 'النحو العربي',
    advancedStudies: 'الدراسات المتقدمة',
    contact: 'اتصل بنا',
    support: 'الدعم',
    legal: 'قانوني',
    privacyPolicy: 'سياسة الخصوصية',
    terms: 'الشروط',
    refundPolicy: 'سياسة الاسترداد',
    copyright: '© 2026 أكاديمية آت تهيل',
  },
  auth: {
    loginTitle: 'تسجيل الدخول',
    loginSubtitle: 'ادخل إلى حسابك',
    registerTitle: 'إنشاء حساب جديد',
    registerSubtitle: 'انضم إلى أكاديمية آت تهيل',
    email: 'البريد الإلكتروني',
    password: 'كلمة المرور',
    confirmPassword: 'تأكيد كلمة المرور',
    passwordHint: 'أنشئ كلمة مرور جديدة (6+ أحرف) — ليست كلمة مرور بريدك الإلكتروني!',
    passwordHintShort: 'كلمة مرور جديدة لهذه المنصة (6+ أحرف)',
    fullName: 'الاسم الكامل',
    phone: 'رقم الهاتف',
    whatsapp: 'رقم واتساب',
    backgroundType: 'نوع الخلفية',
    backgroundGeneral: 'عام',
    backgroundMadrasha: 'مدرسة دينية',
    currentLevel: 'الصف / المستوى الحالي',
    city: 'المدينة',
    country: 'البلد',
    loginButton: 'تسجيل الدخول',
    registerButton: 'إنشاء حساب',
    loggingIn: 'جار تسجيل الدخول...',
    registering: 'جار التسجيل...',
    noAccount: 'ليس لديك حساب؟ ',
    hasAccount: 'لديك حساب بالفعل؟ ',
    registerLink: 'التسجيل',
    loginLink: 'تسجيل الدخول',
    passwordMinLength: 'يجب أن تكون كلمة المرور 6 أحرف على الأقل',
    passwordMismatch: 'كلمات المرور غير متطابقة',
    emailRequired: 'البريد الإلكتروني مطلوب',
    nameRequired: 'الاسم مطلوب',
    registrationSuccess: 'تم التسجيل بنجاح!',
  },
  student: {
    profile: 'الملف الشخصي',
    calendar: 'التقويم',
    liveClasses: 'الفصول المباشرة',
    announcements: 'الإعلانات',
    learningHistory: 'سجل التعلم',
    goodMorning: 'صباح الخير',
    goodAfternoon: 'مساء الخير',
    goodEvening: 'مساء الخير',
    notifications: 'الإشعارات',
    markAllRead: 'قراءة الكل',
    noNotifications: 'لا توجد إشعارات',
    paymentPending: 'الدفع قيد المراجعة',
    paymentPendingDesc: 'تم إرسال دفعتك. سيتم تفعيل الوصول بعد مراجعة المعلم. يرجى الانتظار.',
    paymentPendingWait: 'عادة يتم الموافقة خلال 24 ساعة',
    paymentRejected: 'تم رفض الدفع',
    paymentRejectedDesc: 'تم رفض دفعتك. يرجى إعادة الإرسال بالمعلومات الصحيحة.',
    submitPayment: 'إرسال الدفع',
    submitPaymentDesc: 'أرسل دفعتك للحصول على الوصول. بعد موافقة المعلم، يمكنك استخدام لوحة التحكم الكاملة.',
    planSelection: 'اختر الخطة',
    madrasha: 'مدرسة دينية',
    general: 'عام',
    paymentMethod: 'طريقة الدفع',
    amount: 'المبلغ (৳)',
    transactionId: 'رقم المعاملة',
    submitPaymentButton: 'إرسال الدفع',
    submitting: 'جار الإرسال...',
    paymentSubmitted: 'تم إرسال الدفع!',
    paymentSubmittedDesc: 'تم إرسال دفعتك بنجاح. سيتم تفعيل الوصول بعد مراجعة المعلم.',
    goToHome: 'الذهاب للرئيسية',
  },
  instructor: {
    panel: 'لوحة المعلم',
    welcome: 'مرحبًا',
    comingSoon: 'لوحة تحكم المعلم قادمة قريبًا.',
  },
}

export const translations: Record<Locale, TranslationStrings> = { en, bn, ar }

export const FALLBACK_LOCALE: Locale = 'bn'

export const localeNames: Record<Locale, string> = {
  en: 'EN',
  bn: 'BN',
  ar: 'AR',
}

export const rtlLocales: Locale[] = ['ar']
