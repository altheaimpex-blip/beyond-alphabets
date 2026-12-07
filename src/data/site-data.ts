export const SITE_CONFIG = {
  name: "Beyond Alphabets",
  tagline: "Signature Analysis, Graphology & Forensic Document Expertise",
  domain: "https://www.beyondalphabets.com",
  founder: {
    name: "Rahul R. Puranik",
    displayTitle: "World Record Signature & Handwriting Analyst",
    experienceSince: 1999,
    city: "Nagpur, Maharashtra, India",
    qualification:
      "Trained at the British School / Institute of Graphology; mentored under Retd. Chief State Examiner D. P. Ahiwale (C.I.D., Crime, Maharashtra State)",
    recordTitle:
      "World Book of Records, London — Certificate No. WBR/RC/082/2018",
  },
  contact: {
    whatsappPrimary: "919545078600",
    whatsappPrimaryDisplay: "+91 95450 78600",
    indiaAltPhone: "+91 98900 93160",
    indiaAltPhoneRaw: "919890093160",
    whatsappOverseas: "919822225556",
    whatsappOverseasDisplay: "+91 98222 25556",
    emailPrimary: "rahulpuranik92@gmail.com",
    emailSecondary: "rahul_puranik92@yahoo.co.in",
    facebook: "https://www.facebook.com/beyondalphabets",
    profilePdf: "/downloads/Rahul-Puranik-Profile.pdf",
  },
};

export function buildWhatsAppUrl(
  message: string,
  region: "india" | "overseas" = "india"
): string {
  const number =
    region === "overseas"
      ? SITE_CONFIG.contact.whatsappOverseas
      : SITE_CONFIG.contact.whatsappPrimary;
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

export const STATS = [
  {
    value: "45,000+",
    label: "Signatures & Scripts Analyzed",
    detail: "Across Marathi, Hindi & English since 1999",
  },
  {
    value: "27,800+",
    label: "World Record Verified Cohort",
    detail: "Certified by World Book of Records, London (UK)",
  },
  {
    value: "500+",
    label: "Celebrities & Leaders Guided",
    detail: "Signature redefinition in India & overseas",
  },
  {
    value: "25+ Yrs",
    label: "Forensic & Graphology Practice",
    detail: "Crime Branch, FSL Hyderabad & RBI advisory",
  },
];

export const INSTITUTIONAL_PARTNERS = [
  {
    name: "World Book of Records, London",
    role: "Certificate No. WBR/RC/082/2018",
    note: "Most Signature & Handwriting Analyses by an Individual",
  },
  {
    name: "Nagpur Crime Branch",
    role: "Forensic Assistance",
    note: "Questioned document decoding & criminal script profiling",
  },
  {
    name: "Forensic Science Lab, Hyderabad",
    role: "Expert Consultation",
    note: "Scientific signature & manuscript verification insights",
  },
  {
    name: "Reserve Bank of India (RBI)",
    role: "Banking & Security",
    note: "Advisory for nationalized & cooperative banking panels",
  },
  {
    name: "ALMA National Excellence Awards",
    role: "2017 National Laureate",
    note: "Honored for handwriting research & societal contribution",
  },
  {
    name: "Gomantak — Goa Outreach",
    role: "Youth & Education",
    note: "Large-scale school & student stress-relief workshops",
  },
];

export const CORE_SERVICES = [
  {
    id: "signature-analysis",
    slug: "signature-analysis",
    title: "Signature Analysis & Redefinition",
    badge: "Flagship Consultation",
    tagline: "Your signature is the last transit period of your subconscious mind.",
    summary:
      "Decode how you project your public persona, confidence, decision power, and boundary dynamics. Through scientific graphotherapy, Rahul Puranik refines self-limiting strokes to cultivate clarity, composure, and leadership presence.",
    deliverables: [
      "Detailed psychological stroke-by-stroke decoding",
      "Custom signature redesign options tailored to your goals",
      "15-to-30 day guided graphotherapy integration plan",
      "1-on-1 personal feedback via WhatsApp / video call",
    ],
    whatsappMessage:
      "Hello Rahul sir, I would like to book a Signature Analysis & Redefinition consultation via Beyond Alphabets.",
  },
  {
    id: "handwriting-analysis",
    slug: "handwriting-analysis",
    title: "Scientific Handwriting Analysis",
    badge: "Behavioral Psychology",
    tagline: "Handwriting is an instantaneous photograph of your mind.",
    summary:
      "Your nervous system acts as an electrical conduit from brain to pen. Inspecting baseline, pressure, slant, zones, and letter formations reveals hidden strengths, emotional patterns, financial habits, and compatibility.",
    deliverables: [
      "116-trait behavioral & subconscious mind assessment",
      "Personal growth, relationship & financial decision clarity",
      "Stress triggers & emotional resilience evaluation",
      "Actionable corrective writing habits (Graphotherapy)",
    ],
    whatsappMessage:
      "Hello Rahul sir, I am interested in a comprehensive Scientific Handwriting Analysis session.",
  },
  {
    id: "forensic-investigations",
    slug: "forensic-investigations",
    title: "Forensic Document Investigations",
    badge: "Legal & Banking",
    tagline: "Objective questioned document & forgery examination.",
    summary:
      "Backed by training under Retd. Chief State Examiner D. P. Ahiwale (C.I.D., Crime, Maharashtra) and active collaboration with Crime Branches, Forensic Labs, and RBI panels for disputed documents and legal proceedings.",
    deliverables: [
      "Forged cheque, will, trust, loan & mortgage verification",
      "Questioned signature comparison & identity theft review",
      "Shredded document reconstruction & ink analysis",
      "Expert witness support & courtroom cross-examination prep",
    ],
    whatsappMessage:
      "Hello Rahul sir, I need confidential guidance regarding a Forensic Document / Disputed Signature investigation.",
  },
  {
    id: "corporate-counselling",
    slug: "corporate-counselling",
    title: "Corporate HR & Executive Risk Advisory",
    badge: "Enterprise & Real Estate",
    tagline: "Hire with precision, allocate responsibility, and mitigate project risk.",
    summary:
      "Trusted by corporate houses, HR leaders, and Real Estate Development teams to evaluate candidate integrity before offer letters, align leadership roles, resolve high-stakes dilemmas, and strengthen execution teams.",
    deliverables: [
      "Pre-appointment executive & candidate script screening",
      "Team role allocation & leadership compatibility mapping",
      "Project risk assessment & high-stakes decision clarity",
      "Specialized advisory for Real Estate & high-capital ventures",
    ],
    whatsappMessage:
      "Hello Rahul sir, we would like to discuss Corporate HR Screening / Project Advisory for our organization.",
  },
  {
    id: "child-psychology",
    slug: "child-psychology",
    title: "Child Psychology & Student Counselling",
    badge: "Academic & Focus",
    tagline: "Build neural focus, willpower, and exam composure early.",
    summary:
      "Neuroimaging proves handwriting activates reading and cognitive specialization circuits far deeper than typing. Ideal for 10th/12th board students and young learners seeking concentration, stress relief, and career clarity.",
    deliverables: [
      "Reduce mental exam anxiety & competitive stress",
      "Boost concentration, memory retention & willpower",
      "Forming an empowering first official signature",
      "Data-backed academic & career stream guidance",
    ],
    whatsappMessage:
      "Hello Rahul sir, I would like to book a Student / Child Counselling handwriting consultation.",
  },
];

export const FORENSIC_CAPABILITIES = [
  "Autograph & Signature Counterfeiting Analysis",
  "Document Reconstruction for Shredded Documents",
  "Employee Document Examination & Vetting",
  "Forensic Signature Authentication",
  "Forged Cheque Verification & Analysis",
  "Forged Document & Alteration Detection",
  "Forged Loan Application Examination",
  "Forensic Graffiti Identification",
  "Comprehensive Handwriting Analysis",
  "Side-by-Side Handwriting Comparison",
  "Handwriting Expert Witness Advisory",
  "Identity Theft Script Investigation",
  "Ink & Pen Stroke Sequencing Analysis",
  "Insurance Document Claim Examination",
  "Legal & Judicial Document Examination",
  "Mortgage & Property Deed Verification",
  "Will, Testament & Lease Signature Authentication",
  "Food Stamp & Financial Instrument Verification",
];

export const COUNSELING_SPECIALIZATIONS = [
  {
    category: "Personal Challenges",
    accent: "Individual Transformation",
    items: [
      "Decisions about personal growth & handling relationships for lasting happiness",
      "Clarity on financial matters, risk appetite & personal investments",
      "Pivotal career transitions and professional positioning",
      "Parenting insights and child behavioral development",
      "Leading a composed, stress-free life through stroke awareness",
    ],
  },
  {
    category: "Corporate & Organizational",
    accent: "Leadership & HR",
    items: [
      "Strategic decision-making aligned with organizational goals",
      "Allocating responsibilities to the right individuals",
      "Resolving executive decision dilemmas at critical junctures",
      "Selecting ideal personnel for specialized high-stakes roles",
      "Evaluating high-risk decisions and eliminating toxic practices",
    ],
  },
  {
    category: "Execution of Projects",
    accent: "Real Estate & Venture Risk",
    items: [
      "Identifying, evaluating, and mitigating project execution risks",
      "Selecting cohesive, high-trust execution teams",
      "Specialized counseling for Real Estate Development projects",
      "Overcoming unforeseen situational challenges and bottlenecks",
    ],
  },
  {
    category: "Students & Youth",
    accent: "Focus & Willpower",
    items: [
      "Reducing academic anxiety and mental stress",
      "Sharpening concentration and goal-oriented focus",
      "Strengthening personal willpower and self-discipline",
      "Scientific guidance in picking the right career path",
      "Coping constructively with competitive exams and life hurdles",
    ],
  },
];

export const MILESTONES = [
  {
    year: "1999",
    title: "Discovery & Apprenticeship in Forensics",
    description:
      "Inspired by investigative forensic programs on Discovery Channel, Rahul Puranik began intensive training under D. P. Ahiwale (Retd. Chief State Examiner of Questioned Documents & Forgeries, C.I.D., Crime, Maharashtra State) and Prasad Dharmadhikari.",
  },
  {
    year: "2005",
    title: "Professional Practice & British Certification",
    description:
      "Established formal graphology & forensic practice after completing training at the British School / Institute of Graphology, expanding across corporate HR, law enforcement, and personal counseling.",
  },
  {
    year: "2012–2014",
    title: "Crime Branch, FSL Hyderabad & Gomantak Outreach",
    description:
      "Assisted Nagpur Crime Branch, Forensic Science Laboratory Hyderabad, and RBI banking panels while leading mass youth and school handwriting workshops across Maharashtra and Goa.",
  },
  {
    year: "2017",
    title: "ALMA National Excellence Award",
    description:
      "Honored at the National Excellence Awards 2017 (ALMA / AIITA) for outstanding scientific contribution to handwriting analysis and personality development.",
  },
  {
    year: "July 2018",
    title: "World Book of Records, London (UK)",
    description:
      "Officially recorded under Certificate No. WBR/RC/082/2018 for 'Most Signature and Handwriting Analysis made by an individual' (26,800–27,800 documented samples), presented in Indore by Dr. Diwakar Sukul and Shri Bappi Lahiri.",
  },
  {
    year: "Present",
    title: "45,000+ Analyses, 500+ Celebrities & Legal Authorship",
    description:
      "Crossed 45,000 lifetime script & signature evaluations worldwide, redefined 500+ celebrity and executive signatures, and co-authored landmark forensic & cross-examination books under BNSS perspectives.",
  },
];

export const BOOKS = [
  {
    id: "medical-jurisprudence-2nd",
    title: "Medical Jurisprudence (2nd Edition)",
    subtitle: "Forensics, Toxicology, Necrophilia & Graphology — As Per New Criminal Laws Perspectives (BNSS)",
    authors: "Yogesh V. Nayyar (Advocate, Supreme Court of India) & Rahul R. Puranik (Forensic, Handwriting & Signature Expert)",
    publisher: "Whitesmann Publishing",
    edition: "2nd Edition • Updated for New Criminal Laws",
    coverImage: "/images/books/book-3.jpg",
    highlights: [
      "Updated alignment with India's new criminal law framework (BNSS)",
      "Special emphasis on Ballistic Evidence, Brain Mapping & Digital Footprints",
      "Comprehensive Handwriting, Fingerprints, DNA & Medico-Legal Expert Opinion",
      "Essential reference for Trial Advocates, Judges, Investigators & Forensic Students",
    ],
  },
  {
    id: "cross-examination",
    title: "Cross Examination of Expert Witness & Investigators",
    subtitle: "21 Golden Rules & Questionnaire on Cross Examination",
    authors: "Yogesh V. Nayyar (Advocate, Supreme Court of India) & Rahul R. Puranik (Forensic, Handwriting & Signature Expert)",
    publisher: "Whitesmann Publishing",
    edition: "Forensic Trial Practice Manual",
    coverImage: "/images/books/book-2.jpg",
    highlights: [
      "21 Golden Rules for dismantling or defending forensic & expert testimonies",
      "Ready-to-use cross-examination questionnaires for Handwriting, DNA, Toxicology & Ballistics",
      "Practical courtroom strategies bridging forensic science and judicial scrutiny",
      "Curated judicial precedents and investigative case frameworks",
    ],
  },
  {
    id: "medical-jurisprudence-1st",
    title: "Medical Jurisprudence (First Edition)",
    subtitle: "Forensics, Toxicology, Necrophilia & Graphology",
    authors: "Yogesh V. Nayyar (Advocate, Supreme Court of India) & Rahul R. Puranik (Forensic, Handwriting & Signature Expert)",
    publisher: "Whitesmann Publishing",
    edition: "1st Classic Edition",
    coverImage: "/images/books/book-1.jpg",
    highlights: [
      "Special emphasis on Injuries, Medical Expert Opinion, Forensics, DNA & Handwriting",
      "Foundational integration of Graphology inside formal medico-legal literature",
      "Bridges clinical jurisprudence with questioned document examination",
    ],
  },
];

export const TESTIMONIALS = [
  {
    id: "anand-fiske",
    quote:
      "All your observations about me, looking at my signature were incredibly true. The tips you gave me to change my subconscious thought process is really working.",
    author: "Anand Fiske",
    role: "CEO, Meddini Agro, Nagpur",
    category: "Executive Leadership",
  },
  {
    id: "prasad-pimprikar",
    quote:
      "Thank you so much for your thoughtful and patient approach in working with me. When I lost my hope completely and did not have the clarity of mind to be able to move on, you worked with me as an amazing Life Coach and helped me clarify my skills and interests and develop the best strategy to market myself. A new look to my signature given by you helped me set realistic goals, define my priorities and promote myself to employers.",
    author: "Prasad Pimprikar",
    role: "Director, Sai Space Designers, Nagpur",
    category: "Signature Redefinition",
  },
  {
    id: "ritesh-chourasiya",
    quote:
      "I just want to thank you for deciphering my Signature and handwriting and to lead me to a new and successful pathway.",
    author: "Ritesh Chourasiya",
    role: "Engage Entertainment Soln., Mumbai",
    category: "Career & Clarity",
  },
  {
    id: "ashwin-chabra",
    quote:
      "Amazing! I am very impressed. You tell everything that is underneath of my heart... Something that I never let it expose to or be faithful to myself. I am sure your readings and tips are most helpful to me. It facilitates changes that I am looking forward to.",
    author: "Ashwin Chabra",
    role: "CEO, Prakash Opticals",
    category: "Behavioral Insight",
  },
];

export interface PressReleaseItem {
  id: string;
  image: string;
  publication: string;
  headline: string;
  date: string;
  language: "English" | "Marathi" | "Hindi";
  category: "World Record" | "Signature & Graphology" | "Corporate & HR";
  summary: string;
}

export const PRESS_RELEASES: PressReleaseItem[] = [
  {
    id: "pr15",
    image: "/images/press/pr15.jpg",
    publication: "The Hitavada",
    headline: "Graphologist Rahul Puranik gets entry into World Book of Records",
    date: "August 2018",
    language: "English",
    category: "World Record",
    summary:
      "Profiled Nagpur graphologist Rahul Puranik's induction into the World Book of Records (Indore ceremony) for analyzing 26,800+ signatures psychologically since 1999, highlighting his corporate HR and student career consultations.",
  },
  {
    id: "pr13",
    image: "/images/press/pr13.jpg",
    publication: "Sakal",
    headline: "राहुल पुराणिक यांचा विक्रम 'वर्ल्ड बुक'मध्ये (26,800 Signatures)",
    date: "August 2018",
    language: "Marathi",
    category: "World Record",
    summary:
      "Detailed feature on Rahul Puranik's two-decade record analyzing signatures across Marathi, Hindi, and English, recognized by World Book of Records examiners on July 5 and felicitated on July 28 in Indore.",
  },
  {
    id: "pr12",
    image: "/images/press/pr12.jpg",
    publication: "Lokmat",
    headline: "'वर्ल्ड बुक रेकॉर्ड'कडून राहुल पुराणिक यांची नोंद",
    date: "August 2018",
    language: "Marathi",
    category: "World Record",
    summary:
      "Coverage of Rahul Puranik's press briefing noting 20 years of graphology mastery trained under the British School of Graphology and verified documentation by WBR examiners.",
  },
  {
    id: "pr14",
    image: "/images/press/pr14.jpg",
    publication: "Punyanagari",
    headline: "राहुल पुराणिक यांच्या विक्रमाची 'वर्ल्ड बुक ऑफ रेकॉर्ड'मध्ये नोंद",
    date: "August 2018",
    language: "Marathi",
    category: "World Record",
    summary:
      "Report detailing how Rahul Puranik unknowingly crossed 26,800 signature and handwriting evaluations before WBR examiners audited twenty years of documented analyses.",
  },
  {
    id: "pr01",
    image: "/images/press/pr01.jpg",
    publication: "The Hitavada",
    headline: "Going beyond alphabets... Decoding Mind & Forgeries",
    date: "July 23, 2013",
    language: "English",
    category: "Signature & Graphology",
    summary:
      "In-depth feature by Abha Indurkar exploring Rahul Puranik's mentorship under D.P. Ahiwale (CID Crime), his signature breakdown of Sachin Tendulkar, forensic forgery cracking, and 15-day graphotherapy results.",
  },
  {
    id: "pr06",
    image: "/images/press/pr06.jpg",
    publication: "Lokmat (Nagpur)",
    headline: "तुमच्या क्षमतांचा आरसा असतात Writing Strokes — Corporate HR Trend",
    date: "January 15, 2014",
    language: "Marathi",
    category: "Corporate & HR",
    summary:
      "Feature on how modern corporate HR teams use graphologists before issuing offer letters and promoting executives, spotlighting Rahul Puranik's 116-trait psychological and forgery-detection methodology.",
  },
  {
    id: "pr11",
    image: "/images/press/pr11.jpg",
    publication: "Maharashtra Times",
    headline: "अक्षरांतून 'वाचा' व्यक्ती — ग्रॅफॉलॉजीची जादुई दुनिया",
    date: "2014",
    language: "Marathi",
    category: "Signature & Graphology",
    summary:
      "Explains 'Dissection of Alphabets' (forensic cheque verification) and 'Analysis of Alphabets' (behavioral psychology), charting Rahul Puranik's journey from Discovery Channel inspiration to CBI/courtroom consultancy.",
  },
  {
    id: "pr04",
    image: "/images/press/pr04.jpg",
    publication: "Maharashtra Times",
    headline: "हस्ताक्षर सांगते सगळं काही (Handwriting Tells Everything)",
    date: "2014",
    language: "Marathi",
    category: "Signature & Graphology",
    summary:
      "Feature showcasing live handwriting counseling sessions and how stroke patterns reveal mindset, stress levels, and potential.",
  },
  {
    id: "pr05",
    image: "/images/press/pr05.jpg",
    publication: "Tarun Bharat",
    headline: "जीवन बदलाचा 'अक्षर' मार्ग (Hot Topic)",
    date: "May 23, 2013",
    language: "Marathi",
    category: "Signature & Graphology",
    summary:
      "Full-page editorial spotlight on graphotherapy and how conscious adjustments in writing habits foster focus and mental resilience.",
  },
  {
    id: "pr02",
    image: "/images/press/pr02.jpg",
    publication: "Navbharat",
    headline: "हस्ताक्षर बदलने से बदल जाता व्यक्तित्व",
    date: "December 2012",
    language: "Hindi",
    category: "Signature & Graphology",
    summary:
      "Hindi special report demonstrating how modifying signature slant, baseline, and ending strokes reshapes self-confidence and clarity.",
  },
  {
    id: "pr07",
    image: "/images/press/pr07.jpg",
    publication: "Dainik Bhaskar / National Print",
    headline: "हस्ताक्षर बदल सकता है जिंदगी — Graphology for All",
    date: "2013",
    language: "Hindi",
    category: "Signature & Graphology",
    summary:
      "Explainer on forensic signature evaluation and behavioral handwriting decoding for professionals and parents.",
  },
  {
    id: "pr08",
    image: "/images/press/pr08.jpg",
    publication: "Regional Press",
    headline: "हस्ताक्षर बदला... आयुष्य घडवा!",
    date: "2013",
    language: "Marathi",
    category: "Signature & Graphology",
    summary:
      "Coverage of Rahul Puranik's public workshops demonstrating live personality readings from brief handwriting and signature samples.",
  },
  {
    id: "pr09",
    image: "/images/press/pr09.jpg",
    publication: "Gomantak (Goa)",
    headline: "स्वाक्षरी बदला... आयुष्य घडवा! (Goa Edition)",
    date: "2013",
    language: "Marathi",
    category: "Signature & Graphology",
    summary:
      "Feature from Rahul Puranik's Goa tour in association with Gomantak, profiling forensic document scrutiny and youth counseling.",
  },
  {
    id: "pr10",
    image: "/images/press/pr10.jpg",
    publication: "Dainik Bhaskar",
    headline: "हैंडराइटिंग है पर्सनैलिटी का आईना",
    date: "2013",
    language: "Hindi",
    category: "Corporate & HR",
    summary:
      "Explores how handwriting serves as a mirror of personality in leadership, interpersonal trust, and stress diagnostics.",
  },
  {
    id: "pr03",
    image: "/images/press/pr03.jpg",
    publication: "Yogiraj Magazine",
    headline: "Editorial Feature on Scientific Graphology",
    date: "2013",
    language: "Marathi",
    category: "Signature & Graphology",
    summary:
      "Two-page magazine article examining the neuroscience of handwriting and practical graphology principles.",
  },
];

export interface GalleryItem {
  id: string;
  image: string;
  title: string;
  caption: string;
  category: "Awards & Records" | "Dignitaries & Conferences" | "Workshops & Outreach";
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "titos-goa-1",
    image: "/images/gallery/titos-goa-1.jpg",
    title: "Corporate Graphology Workshop at Tito's, Goa",
    caption: "Rahul R. Puranik addressing the leadership and hospitality team at Tito's, Goa on how handwriting & signature patterns reflect workplace behavior, communication, and decision-making.",
    category: "Workshops & Outreach",
  },
  {
    id: "titos-goa-2",
    image: "/images/gallery/titos-goa-2.jpg",
    title: "Interactive Session with Tito's Goa Employees",
    caption: "Employees at Tito's, Goa engaging in a live demonstration of graphology and the real-world consequences of signature & stroke dynamics in professional life.",
    category: "Workshops & Outreach",
  },
  {
    id: "vnit-nagpur-1",
    image: "/images/gallery/vnit-nagpur-1.jpg",
    title: "Student Focus & Stress-Management Workshop at VNIT, Nagpur",
    caption: "Rahul R. Puranik guiding first-year engineering students at Visvesvaraya National Institute of Technology (VNIT), Nagpur on overcoming depression, anxiety, and academic pressure through graphology.",
    category: "Workshops & Outreach",
  },
  {
    id: "vnit-nagpur-2",
    image: "/images/gallery/vnit-nagpur-2.jpg",
    title: "VNIT Nagpur First-Year Counselling & Concentration Session",
    caption: "Interactive roundtable at VNIT, Nagpur helping first-year students build emotional resilience, sharpen study concentration, and handle competitive academic pressure.",
    category: "Workshops & Outreach",
  },
  {
    id: "21",
    image: "/images/gallery/21.jpg",
    title: "World Book of Records Certificate (UK)",
    caption: "Official Certificate No. WBR/RC/082/2018 awarded to Mr. Rahul R. Puranik on 05 July 2018 for Most Signature and Handwriting Analysis made by an individual, signed by Dr. Diwakar Sukul and Virendra Sharma, MP (British Parliament).",
    category: "Awards & Records",
  },
  {
    id: "29",
    image: "/images/gallery/29.jpg",
    title: "World Book of Records Felicitations with Shri Bappi Lahiri",
    caption: "Receiving the World Book of Records honor alongside legendary music director Shri Bappi Lahiri and Dr. Diwakar Sukul (Chairman, WBR London).",
    category: "Awards & Records",
  },
  {
    id: "25",
    image: "/images/gallery/25.jpg",
    title: "Indo-UK Cultural Conference Honor",
    caption: "Honored on stage at the Indo-UK Cultural Conference (Marriott Hotel) under the World Book of Records, London banner.",
    category: "Awards & Records",
  },
  {
    id: "23",
    image: "/images/gallery/23.jpg",
    title: "World Book of Records Official Showcase",
    caption: "Rahul R. Puranik presenting the framed World Book of Records London certification.",
    category: "Awards & Records",
  },
  {
    id: "30",
    image: "/images/gallery/30.jpg",
    title: "ALMA National Excellence Awards 2017",
    caption: "Honored at the ALMA National Excellence Awards 2017 with gold medallion, citation plaque, and statuette for excellence in Signature & Handwriting Analysis.",
    category: "Awards & Records",
  },
  {
    id: "26",
    image: "/images/gallery/26.jpg",
    title: "National Excellence Award Medal Ceremony",
    caption: "Being conferred the National Excellence Award medallion on stage in recognition of scientific handwriting research.",
    category: "Awards & Records",
  },
  {
    id: "27",
    image: "/images/gallery/27.jpg",
    title: "National Excellence Citation Presentation",
    caption: "Receiving the National Excellence Citation plaque from distinguished jury dignitaries.",
    category: "Awards & Records",
  },
  {
    id: "28",
    image: "/images/gallery/28.jpg",
    title: "National Excellence Award Trophy",
    caption: "National Excellence Award golden trophy conferred on Beyond Alphabets founder Rahul R. Puranik.",
    category: "Awards & Records",
  },
  {
    id: "22",
    image: "/images/gallery/22.jpg",
    title: "Indo-UK Cultural Conference Citation",
    caption: "On-stage presentation of the World Book of Records citation at the Indo-UK Cultural Conference.",
    category: "Awards & Records",
  },
  {
    id: "24",
    image: "/images/gallery/24.jpg",
    title: "Indo-UK Cultural Conference Stage Address",
    caption: "Addressing dignitaries and delegates at the Indo-UK Cultural Conference.",
    category: "Awards & Records",
  },
  {
    id: "17",
    image: "/images/gallery/17.jpg",
    title: "With Hon. Union Minister Shri Shripad Naik (New Delhi)",
    caption: "Meeting with Hon. Minister for Culture & Tourism (India), Shri Shripad Naik in New Delhi.",
    category: "Dignitaries & Conferences",
  },
  {
    id: "12",
    image: "/images/gallery/12.jpg",
    title: "Leadership & Signature Consultation Session",
    caption: "Private consultation and graphological discussion with Hon. Shri Shripad Naik.",
    category: "Dignitaries & Conferences",
  },
  {
    id: "18",
    image: "/images/gallery/18.jpg",
    title: "Advisory Discussion in Delhi",
    caption: "Collaborative meeting with leadership and advisory representatives.",
    category: "Dignitaries & Conferences",
  },
  {
    id: "19",
    image: "/images/gallery/19.jpg",
    title: "Dignitary Study & Book Presentation",
    caption: "Discussing forensic script principles and leadership insights.",
    category: "Dignitaries & Conferences",
  },
  {
    id: "20",
    image: "/images/gallery/20.jpg",
    title: "Live Signature Review Session",
    caption: "Conducting an on-site handwritten document and signature evaluation.",
    category: "Dignitaries & Conferences",
  },
  {
    id: "01",
    image: "/images/gallery/01.jpg",
    title: "Youth Career & Signature Guidance — Goa",
    caption: "One-on-one handwriting assessment for students during the Gomantak Goa educational outreach series.",
    category: "Workshops & Outreach",
  },
  {
    id: "02",
    image: "/images/gallery/02.jpg",
    title: "Student Sample Review",
    caption: "Reviewing student notebooks and signatures for focus and academic stream guidance.",
    category: "Workshops & Outreach",
  },
  {
    id: "03",
    image: "/images/gallery/03.jpg",
    title: "Interactive Student Q&A",
    caption: "Decoding personality traits live with students at school workshop.",
    category: "Workshops & Outreach",
  },
  {
    id: "04",
    image: "/images/gallery/04.jpg",
    title: "Janata High School Golden Jubilee — Gomantak GT",
    caption: "Keynote workshop hosted at Janata Educational Trust's Golden Jubilee Celebration with Gomantak GT.",
    category: "Workshops & Outreach",
  },
  {
    id: "05",
    image: "/images/gallery/05.jpg",
    title: "Full Auditorium Student Workshop",
    caption: "Addressing hundreds of high-school students on handwriting, focus, and exam stress relief.",
    category: "Workshops & Outreach",
  },
  {
    id: "06",
    image: "/images/gallery/06.jpg",
    title: "Stage Demonstration on Signature Strokes",
    caption: "Demonstrating subconscious stroke dynamics on stage during Goa educational seminar.",
    category: "Workshops & Outreach",
  },
  {
    id: "07",
    image: "/images/gallery/07.jpg",
    title: "Engaged Young Learners",
    caption: "Students taking notes during live graphotherapy session.",
    category: "Workshops & Outreach",
  },
  {
    id: "08",
    image: "/images/gallery/08.jpg",
    title: "Assembly Hall Handwriting Session",
    caption: "Mass counseling seminar focused on student willpower and concentration.",
    category: "Workshops & Outreach",
  },
  {
    id: "09",
    image: "/images/gallery/09.jpg",
    title: "Gomantak GT Seminar Stage",
    caption: "Stage setup for the Gomantak & GT Weekender collaborative awareness event.",
    category: "Workshops & Outreach",
  },
  {
    id: "10",
    image: "/images/gallery/10.jpg",
    title: "Classroom Graphology Session",
    caption: "Teaching students how cursive fluency enhances neural retention.",
    category: "Workshops & Outreach",
  },
  {
    id: "11",
    image: "/images/gallery/11.jpg",
    title: "Senior Secondary Seminar",
    caption: "Helping board students form confident first official signatures.",
    category: "Workshops & Outreach",
  },
  {
    id: "13",
    image: "/images/gallery/13.jpg",
    title: "Senior Citizen & Community Forum",
    caption: "Interactive talk on handwriting neuroscience and emotional well-being.",
    category: "Workshops & Outreach",
  },
  {
    id: "14",
    image: "/images/gallery/14.jpg",
    title: "Community Lecture on Graphotherapy",
    caption: "Explaining practical daily writing exercises to foster peace of mind.",
    category: "Workshops & Outreach",
  },
  {
    id: "15",
    image: "/images/gallery/15.jpg",
    title: "Chalkboard Stroke Anatomy Lecture",
    caption: "Illustrating slant, baseline, and pressure zones during an adult workshop.",
    category: "Workshops & Outreach",
  },
  {
    id: "16",
    image: "/images/gallery/16.jpg",
    title: "Audience Q&A on Forensics",
    caption: "Fielding public questions on questioned documents and graphology myths.",
    category: "Workshops & Outreach",
  },
];

export const GRAPHOLOGY_HISTORY = [
  {
    era: "4000 B.C. — Ancient China",
    title: "Calligraphic Character Assessment",
    text: "Six thousand years ago, scholars in ancient China analyzed brush strokes and calligraphy forms to evaluate integrity, emotional equilibrium, and leadership temperament.",
  },
  {
    era: "384 B.C. – 140 A.D. — Greece & Rome",
    title: "Aristotle & Suetonius",
    text: 'Aristotle observed: "Spoken words are the symbols of mental experience, and written words are the symbols of spoken words." Roman historian Suetonius documented handwriting assessment in Lives of the Caesars.',
  },
  {
    era: "1622 — Bologna, Italy",
    title: "Camillo Baldi's First Treatise",
    text: "Italian physician and philosopher Camillo Baldi published the earliest systematic European book examining how personal character surfaces through handwritten script.",
  },
  {
    era: "1806–1881 — France",
    title: "Abbé Jean-Hippolyte Michon",
    text: "Coined the formal term 'Graphology' after collecting and categorizing thousands of handwriting samples into an empirical taxonomy of stroke indicators.",
  },
  {
    era: "1872–1956 — Germany",
    title: "Dr. Ludwig Klages & Modern Science",
    text: "Bridged graphology with formal psychology and physiology, establishing systematic frameworks for form-level, rhythm, and neuromuscular expression still studied in universities today.",
  },
];

export const GRAPHOLOGY_FAQS = [
  {
    q: "Is graphology related to astrology or fortune-telling?",
    a: "No. Graphology is an empirical behavioral and psychological discipline—not crystal-ball prediction or astrology. Written strokes are produced by electrical impulses traveling from your brain through the central nervous system to your fingers, making handwriting and signatures a direct neurological record of mindset, habits, and personality.",
  },
  {
    q: "What is the difference between a Handwriting Analysis and a Signature Analysis?",
    a: "Your general handwriting represents your authentic private self—how you think, feel, process stress, and operate internally. Your signature is your 'public face'—how you project identity, ambition, and boundaries to the world. Examining both reveals whether your inner drive aligns with your outer persona.",
  },
  {
    q: "How does changing a signature (Graphotherapy) create real change?",
    a: "Because handwriting is neuromuscularly anchored in the subconscious, consciously practicing targeted stroke refinements (such as stabilizing baseline slope, eliminating self-canceling crossbars, or opening cramped loops) stimulates neural feedback loops. Most clients report noticeable shifts in focus, stress control, and confidence within 15 to 30 days.",
  },
  {
    q: "Are Rahul Puranik's forensic investigations distinct from personality readings?",
    a: "Yes. Forensic Document Examination focuses strictly on objective physical and structural comparison—detecting cheque forgeries, altered wills, disguised scripts, loan fraud, ink sequencing, and document tampering for legal, banking, and investigative agencies like Crime Branch and FSL.",
  },
  {
    q: "How do I send my handwriting or signature sample from anywhere in India or abroad?",
    a: "Consultation is completely remote-friendly via WhatsApp. Simply write 10–15 natural lines and sign 3 times on plain unlined white A4 paper using a smooth ballpoint pen, capture a crisp well-lit photo, and share it directly via our WhatsApp Consultation button (+91 95450 78600 for India or +91 98222 25556 for Overseas).",
  },
];
