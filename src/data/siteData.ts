export type RoutePath =
  | '/'
  | '/about'
  | '/courses'
  | '/faculty'
  | '/results'
  | '/why-cube'
  | '/gallery'
  | '/contact'
  | '/demo-class';

export const IMAGES = {
  logo: '/assets/logo/cube-tutorials-logo.png',
  favicon: '/favicon.png',
  heroClassroom: '/src/assets/images/hero_classroom_1798033887545.jpg',
  aboutMentoring: '/src/assets/images/about_mentoring_1798033887978.jpg',
  courseFoundation: '/src/assets/images/course_foundation_1798033889099.jpg',
  courseCompetitive: '/src/assets/images/course_competitive_1798033888557.jpg',
  campusInterior: '/src/assets/images/campus_interior_1798033888479.jpg',
} as const;

export const SITE_INFO = {
  name: 'Cube Tutorials',
  founder: 'Mr. Amit Shah',
  established: 2009,
  phoneDisplay: '+91 76000 10106',
  phoneHref: 'tel:+917600010106',
  whatsappNumber: '917600010106',
  whatsappUrl: 'https://wa.me/917600010106?text=Hello%20Cube%20Tutorials',
  email: 'cubeeducation@gmail.com',
  emailHref: 'mailto:cubeeducation@gmail.com',
  shortAddress: '202 Sun South Trade, South Bopal, Ahmedabad',
  fullAddress:
    '202 Sun South Trade, Opposite Bopal Police Station, South Bopal, Ahmedabad, Gujarat – 380058',
  hoursShort: 'Mon–Sat: 12 PM – 8 PM | Sun: 10 AM – 2 PM',
  hoursFull: 'Monday–Saturday: 12 PM – 8 PM | Sunday: 10 AM – 2 PM',
  mapEmbedUrl:
    'https://www.google.com/maps?q=Cube+Tutorials+202+Sun+South+Trade+South+Bopal+Ahmedabad&output=embed',
  mapDirectionsUrl:
    'https://www.google.com/maps/search/?api=1&query=Cube+Tutorials+202+Sun+South+Trade+South+Bopal+Ahmedabad',
  googleReviewsUrl:
    'https://www.google.com/search?q=Cube+Tutorials+South+Bopal+Ahmedabad+reviews',
} as const;

export const NAV_ITEMS: { label: string; mobileLabel: string; path: RoutePath }[] = [
  { label: 'Home', mobileLabel: 'Home', path: '/' },
  { label: 'About', mobileLabel: 'About Us', path: '/about' },
  { label: 'Courses', mobileLabel: 'Courses', path: '/courses' },
  { label: 'Faculty', mobileLabel: 'Faculty', path: '/faculty' },
  { label: 'Results', mobileLabel: 'Results & Achievements', path: '/results' },
  { label: 'Why Cube', mobileLabel: 'Why Choose Cube', path: '/why-cube' },
  { label: 'Gallery', mobileLabel: 'Gallery', path: '/gallery' },
  { label: 'Contact', mobileLabel: 'Contact Us', path: '/contact' },
];

export interface CourseItem {
  id: string;
  category: 'foundation' | 'science' | 'jee' | 'neet' | 'gujcet';
  title: string;
  shortTitle: string;
  tag: string;
  suitableFor: string;
  summary: string;
  detailSummary: string;
  subjects: string[];
  homePills: string[];
  highlights: string[];
  demoCourseParam: string;
  image: string;
  alt: string;
}

export const COURSES: CourseItem[] = [
  {
    id: 'foundation',
    category: 'foundation',
    title: 'Class IX–X Foundation',
    shortTitle: 'Class IX–X Foundation',
    tag: 'Class IX – X',
    suitableFor: 'Suitable for: Class IX & X Students',
    summary:
      'Strong Science & Mathematics fundamentals with early JEE/NEET orientation, NTSE, and Olympiad preparation.',
    detailSummary:
      'Designed to build rock-solid Science and Mathematics fundamentals early while introducing analytical thinking for future competitive exams.',
    subjects: ['Science', 'Mathematics', 'NTSE & Olympiads'],
    homePills: ['Science & Maths', 'Olympiads'],
    highlights: [
      'Strong Science and Mathematics fundamentals',
      'Early JEE and NEET orientation',
      'NTSE and Olympiad preparation',
      'Regular tests and individual feedback',
    ],
    demoCourseParam: 'Class IX-X Foundation',
    image: IMAGES.courseFoundation,
    alt: 'Class IX-X Foundation Coaching',
  },
  {
    id: 'science',
    category: 'science',
    title: 'Class XI–XII Science (PCM / PCB)',
    shortTitle: 'Class XI–XII Science',
    tag: 'Class XI – XII',
    suitableFor: 'Suitable for: Class XI & XII (GSEB / CBSE)',
    summary:
      'Comprehensive Gujarat Board & CBSE coaching aligned with GUJCET, weekly tests, and personal mentoring.',
    detailSummary:
      'Complete board and competitive-aligned classroom coaching for PCM and PCB streams across Gujarat Board and CBSE.',
    subjects: ['Physics', 'Chemistry', 'Maths / Biology'],
    homePills: ['GSEB & CBSE', 'PCM / PCB'],
    highlights: [
      'Gujarat Board and CBSE aligned curriculum',
      'Dedicated PCM and PCB streams',
      'Integrated board + GUJCET preparation',
      'Weekly tests and academic mentoring',
    ],
    demoCourseParam: 'Class XI-XII Science',
    image: IMAGES.courseCompetitive,
    alt: 'Class XI-XII Science Coaching',
  },
  {
    id: 'jee',
    category: 'jee',
    title: 'JEE Main & Advanced',
    shortTitle: 'JEE Main & Advanced',
    tag: 'Engineering',
    suitableFor: 'Suitable for: Class XI, XII & Droppers',
    summary:
      'In-depth Physics, Chemistry, and Mathematics with daily practice problems, full-length mock tests, and doubt solving.',
    detailSummary:
      'Rigorous offline coaching for engineering aspirants targeting NITs, IIITs, and IITs through deep conceptual problem solving.',
    subjects: ['Physics', 'Chemistry', 'Mathematics'],
    homePills: ['Physics', 'Chemistry', 'Maths'],
    highlights: [
      'Concept-to-advanced problem-solving sessions',
      'Daily Practice Problems (DPPs)',
      'Full-length NTA-pattern mock tests',
      'Dedicated face-to-face doubt-clearing support',
    ],
    demoCourseParam: 'JEE Main & Advanced',
    image: IMAGES.heroClassroom,
    alt: 'JEE Main and Advanced Coaching',
  },
  {
    id: 'neet',
    category: 'neet',
    title: 'NEET Preparation',
    shortTitle: 'NEET Preparation',
    tag: 'Medical',
    suitableFor: 'Suitable for: Class XI, XII & Droppers',
    summary:
      'NCERT-focused Physics, Chemistry, and Biology with previous-year question analysis and NTA-pattern mock tests.',
    detailSummary:
      'Focused medical entrance coaching anchored in NCERT mastery, speed, and high-accuracy MCQ solving.',
    subjects: ['Physics', 'Chemistry', 'Biology'],
    homePills: ['NCERT Focus', 'Biology'],
    highlights: [
      'Line-by-line NCERT-focused preparation',
      'Previous-year question (PYQ) analysis',
      'Weekly NTA-pattern mock tests',
      'Same-day test analysis & doubt solving',
    ],
    demoCourseParam: 'NEET Preparation',
    image: IMAGES.aboutMentoring,
    alt: 'NEET Medical Entrance Coaching',
  },
  {
    id: 'gujcet',
    category: 'gujcet',
    title: 'GUJCET Preparation',
    shortTitle: 'GUJCET Preparation',
    tag: 'State Entrance',
    suitableFor: 'Suitable for: Class XII Science (GSEB/CBSE)',
    summary:
      'Targeted GUJCET pattern practice, chapter-wise preparation, board-aligned learning, and timed mock tests.',
    detailSummary:
      'Structured state-level entrance preparation seamlessly aligned with Class XII board syllabi for maximum score efficiency.',
    subjects: ['Physics', 'Chemistry', 'Maths / Biology'],
    homePills: ['Board Aligned', 'Mock Tests'],
    highlights: [
      'GUJCET exam-pattern MCQ practice',
      'Chapter-wise revision and speed drills',
      'Board-aligned conceptual learning',
      'Full-length timed mock tests',
    ],
    demoCourseParam: 'GUJCET',
    image: IMAGES.campusInterior,
    alt: 'GUJCET Coaching in South Bopal',
  },
];

export interface FacultyMember {
  initials: string;
  subject: string;
  name: string;
  role: string;
  experience: string;
  shortMeta: string;
  bio: string;
  credentials: string[];
}

export const FACULTY: FacultyMember[] = [
  {
    initials: 'AG',
    subject: 'Physics',
    name: 'Abhishek Goyal',
    role: 'Head of Physics',
    experience: '10+ Years Experience',
    shortMeta: '10+ Years Experience · M.Sc Physics · JEE Advanced Preparation',
    bio: 'Holds an M.Sc in Physics and specializes in JEE Advanced preparation, guiding students from foundational mechanics and electromagnetism to complex multi-concept problems.',
    credentials: ['M.Sc Physics', 'JEE Advanced Specialist'],
  },
  {
    initials: 'RS',
    subject: 'Chemistry',
    name: 'Rajkumar Sachanandani',
    role: 'Head of Chemistry',
    experience: '9+ Years Experience',
    shortMeta: '9+ Years Experience · M.Sc, B.Ed · NEET & GUJCET Preparation',
    bio: 'Holds M.Sc and B.Ed degrees with deep expertise in NEET and GUJCET preparation, helping students master Physical, Organic, and Inorganic Chemistry with clarity.',
    credentials: ['M.Sc, B.Ed', 'NEET & GUJCET'],
  },
  {
    initials: 'AS',
    subject: 'Mathematics',
    name: 'Mrs. Ami Shah',
    role: 'Head of Mathematics',
    experience: '22+ Years Experience',
    shortMeta: '22+ Years Experience · Senior Mathematics Mentor',
    bio: 'Brings over 22 years of dedicated classroom teaching experience, known for building strong analytical confidence and systematic problem-solving habits.',
    credentials: ['22+ Years Teaching', 'Board & Competitive Maths'],
  },
  {
    initials: 'WH',
    subject: 'Biology',
    name: 'Dr. Wasim Hakim',
    role: 'Head of Biology',
    experience: '10+ Years Experience',
    shortMeta: '10+ Years Experience · M.Sc · NCERT-Focused Preparation',
    bio: 'Holds an M.Sc and leads NCERT-focused Biology preparation for NEET and Class XI–XII PCB students with structured diagram and concept retention techniques.',
    credentials: ['M.Sc', 'NCERT-Focused NEET'],
  },
];

export interface Testimonial {
  initials: string;
  name: string;
  source: string;
  quote: string;
}

export const TESTIMONIALS: Testimonial[] = [
  {
    initials: 'BS',
    name: 'Brijkishor Sharma',
    source: 'Verified Google Review',
    quote:
      'The faculty are experienced and genuinely knowledgeable. They give personal attention to every student, and each has a way of teaching that makes learning effective and enjoyable.',
  },
  {
    initials: 'AR',
    name: 'Abhishek Rupala',
    source: 'Verified Google Review',
    quote:
      'A really great institute. I had an excellent experience at Cube for my Class 11 and 12, a strong environment and great guidance throughout.',
  },
  {
    initials: 'PJ',
    name: 'Pranjal Joshi',
    source: 'Verified Google Review',
    quote:
      'All faculties are experienced and knowledgeable. They make difficult topics easy to understand and track every student closely.',
  },
];

export interface FaqItem {
  question: string;
  answer: string;
  hasDemoLink?: boolean;
}

export const FAQS: FaqItem[] = [
  {
    question: 'Which courses does Cube Tutorials offer?',
    answer:
      'We offer Class IX–X Foundation, Class XI–XII Science (PCM and PCB for Gujarat Board and CBSE), JEE Main & Advanced, NEET Preparation, and GUJCET coaching — all conducted 100% offline in South Bopal, Ahmedabad.',
  },
  {
    question: 'Do you offer online or recorded classes?',
    answer:
      'No. Cube Tutorials is 100% offline and face-to-face. We believe live classroom teaching provides instant doubt resolution, genuine accountability, and the focused exam temperament that recorded lectures cannot replace.',
  },
  {
    question: 'What is the maximum batch size?',
    answer:
      "Every batch is strictly limited to a maximum of 25 to 27 students so that our faculty can track every student's classwork, test scores, and doubts personally.",
  },
  {
    question: 'How can I book a Free Demo Class or check fee details?',
    answer:
      'You can request a free demo class online via our Demo Class page, call us at +91 76000 10106, or visit our South Bopal campus during opening hours for current batch timings and fee details.',
    hasDemoLink: true,
  },
];

export const HOME_FEATURES = [
  {
    icon: 'chalkboard',
    title: '100% Offline Learning',
    description:
      'Live, in-person classes build real exam temperament, instant doubt resolution, and genuine classroom accountability.',
  },
  {
    icon: 'users',
    title: '25–27 Students Per Batch',
    description:
      'Strictly capped batch sizes ensure every student sits close to the board and receives individual mentor attention.',
  },
  {
    icon: 'file-pen',
    title: 'Weekly NTA-Pattern Tests',
    description:
      'Regular weekly testing with same-day test analysis identifies conceptual gaps early and builds speed and accuracy.',
  },
  {
    icon: 'list-check',
    title: 'Daily Practice Problems',
    description:
      'Structured chapter-wise DPPs reinforce classroom concepts every single day without overwhelming students.',
  },
  {
    icon: 'graduation-cap',
    title: 'Subject Specialists',
    description:
      'Dedicated Heads of Department for Physics, Chemistry, Mathematics, and Biology with 9 to 22+ years of experience.',
  },
  {
    icon: 'languages',
    title: 'English & Hindi Teaching',
    description:
      'Clear bilingual explanations help students from both CBSE and Gujarat Board backgrounds grasp complex ideas effortlessly.',
  },
] as const;

export const WHY_CUBE_PRACTICES = [
  {
    icon: 'school',
    title: '1. 100% Offline Learning',
    description:
      'Every class is live and face-to-face. No recorded video lectures—students stay engaged and focused in a real classroom.',
  },
  {
    icon: 'presentation',
    title: '2. Experienced Subject Specialists',
    description:
      'Dedicated Heads of Department for Physics, Chemistry, Mathematics, and Biology with 9 to 22+ years of teaching experience.',
  },
  {
    icon: 'users',
    title: '3. Max 25–27 Students Per Batch',
    description:
      'Strictly capped classroom strength prevents overcrowding and ensures every student is visible and heard.',
  },
  {
    icon: 'heart',
    title: '4. Personal Attention',
    description:
      'Faculty track individual notebooks, homework completion, and concept clarity rather than teaching only to the top rankers.',
  },
  {
    icon: 'calendar',
    title: '5. Weekly Tests',
    description:
      'Consistent weekly evaluations keep students exam-ready throughout the year instead of cramming before finals.',
  },
  {
    icon: 'file-check',
    title: '6. NTA-Pattern Mock Tests',
    description:
      'Simulated competitive exam papers aligned with current NTA JEE and NEET formats build real test-taking stamina.',
  },
  {
    icon: 'zap',
    title: '7. Same-Day Test Analysis',
    description:
      'Prompt same-day review helps students understand exactly where marks were lost while the questions are still fresh.',
  },
  {
    icon: 'book-open',
    title: '8. Daily Practice Problems (DPPs)',
    description:
      'Structured daily problem sets reinforce each lecture and build the speed and accuracy required for competitive exams.',
  },
  {
    icon: 'compass',
    title: '9. Academic Mentoring',
    description:
      'Mentors guide students on time management, study schedules, and exam temperament—and keep parents informed.',
  },
  {
    icon: 'languages',
    title: '10. English & Hindi Teaching',
    description:
      'Balanced English and Hindi classroom explanation ensures complete conceptual comfort for every student.',
  },
] as const;

export const METHODOLOGY_STEPS = [
  {
    step: 'Step 01',
    title: 'Concept Mastery',
    description:
      'Interactive offline lectures starting from NCERT fundamentals and building up to competitive problem-solving.',
  },
  {
    step: 'Step 02',
    title: 'Daily Practice (DPPs)',
    description:
      'Targeted daily practice problems assigned after each class to strengthen speed and application.',
  },
  {
    step: 'Step 03',
    title: 'Weekly Testing',
    description:
      'Regular board-aligned and NTA-pattern mock exams to build real exam-hall temperament.',
  },
  {
    step: 'Step 04',
    title: 'Same-Day Analysis',
    description:
      'Immediate test review and one-on-one mentor feedback so mistakes are corrected right away.',
  },
];

export interface GalleryItem {
  id: string;
  category: 'classrooms' | 'teaching' | 'mentoring' | 'environment';
  badge: string;
  caption: string;
  note: string;
  image: string;
  alt: string;
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'classroom-layout',
    category: 'classrooms',
    badge: 'Classrooms',
    caption: '25–27 Seat Classroom Layout',
    note: 'Small-batch offline seating arrangement',
    image: IMAGES.campusInterior,
    alt: 'Small-batch classroom layout at Cube Tutorials',
  },
  {
    id: 'interactive-lecture',
    category: 'teaching',
    badge: 'Teaching Sessions',
    caption: 'Interactive Whiteboard Lecture',
    note: 'Live face-to-face Physics & Maths instruction',
    image: IMAGES.heroClassroom,
    alt: 'Live offline lecture session',
  },
  {
    id: 'doubt-resolution',
    category: 'mentoring',
    badge: 'Mentoring',
    caption: 'One-on-One Doubt Resolution',
    note: 'Dedicated post-class faculty guidance',
    image: IMAGES.aboutMentoring,
    alt: 'Small-group doubt solving session',
  },
  {
    id: 'foundation-session',
    category: 'teaching',
    badge: 'Teaching Sessions',
    caption: 'Class IX–X Foundation Session',
    note: 'Collaborative Science & Mathematics fundamentals',
    image: IMAGES.courseFoundation,
    alt: 'Foundation batch study session',
  },
  {
    id: 'competitive-practice',
    category: 'environment',
    badge: 'Environment',
    caption: 'Focused JEE & NEET Practice',
    note: 'Calm, timed NTA-pattern test environment',
    image: IMAGES.courseCompetitive,
    alt: 'Competitive exam practice environment',
  },
];

export const LEGAL_CONTENT = {
  privacy: {
    title: 'Privacy Policy — Cube Tutorials',
    paragraphs: [
      'Cube Tutorials respects the privacy of students and parents visiting our website.',
      'This informational website does not store your form submissions on a backend server or database. When you submit a Demo Class or Contact enquiry, your entered details are formatted into a direct WhatsApp message to our official admissions number (+91 76000 10106) so our team can respond to you personally.',
      'For any questions regarding student data or admissions, please email cubeeducation@gmail.com or visit 202 Sun South Trade, South Bopal, Ahmedabad – 380058.',
    ],
  },
  terms: {
    title: 'Terms & Conditions — Cube Tutorials',
    paragraphs: [
      'All academic programmes at Cube Tutorials are conducted 100% offline in small batches (maximum 25–27 students) at our South Bopal, Ahmedabad campus.',
      'Submitting an online Free Demo Class request initiates an enquiry via WhatsApp and does not automatically confirm seat allocation. Batch timings, fee structures, and demo schedules are confirmed directly by Cube Tutorials management.',
      'Historical results or student reviews displayed on this website are presented for informational context only and do not guarantee specific exam ranks.',
    ],
  },
} as const;
