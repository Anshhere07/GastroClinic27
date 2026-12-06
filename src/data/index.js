// Gastro Clinic 27 — Brand & Clinic Data
export const doctorInfo = {
  // Clinic identity (Dr. Vayu is the brand mascot/ambassador, not an individual profile)
  name: "Gastro Clinic 27",
  leadSurgeon: "Dr. Akash",
  mascot: "Dr. Vayu",
  title: "MBBS, MS, DNB, FMAS, FIAGES, FALS",   // credentials held by clinic-associated doctors
  specialization: "Gastroenterology & Laparoscopic Surgery",
  experience: 7,                            // years of clinic service (est. 2019)
  established: "2019",
  location: "Shahjahanpur, Uttar Pradesh",
  phone: "+91 7007311392",
  email: "admin@gastroclinic27.com",
  whatsapp: "+917007311392",
  photo: "/images/doctor.webp",
  tagline: "Better Digestion, Better Life",
  taglineHindi: "स्वस्थ पाचन, बेहतर जीवन",

  bio: "Gastro Clinic 27 is a trusted network of specialist gastroenterology clinics led by Dr. Akash, serving the people of Shahjahanpur and surrounding districts since 2019. Holding MBBS, MS, DNB, FMAS, FIAGES, and FALS qualifications and registered with the National Medical Commission (NMC), Dr. Akash and the clinic team deliver laparoscopic surgery and comprehensive digestive health care at accessible rates right in their hometown.",

  shortBio: "Trusted gastro care across 5 locations in Shahjahanpur region, led by Dr. Akash (MBBS, MS, DNB, FMAS, FIAGES, FALS), NMC-registered surgical specialist.",

  stats: {
    experience: 7,
    patients: 50000,
    clinics: 5,
    certifications: 12,
  },

  specialties: [
    "Laparoscopic Surgery",
    "GI Endoscopy & Colonoscopy (Coming Soon)",
    "Gallbladder Stone Treatment",
    "Hernia & Appendix Surgery",
    "Piles, Fissure & Fistula",
    "Liver & Pancreas Disorders",
    "IBS & Colitis Management",
    "Digestive Issues",
    "Gastrointestinal Ailments",
    "Robotic Surgery (Coming Soon)",
    "Bariatric Procedures (Coming Soon)",
    "Weight Management",
    "Affordable Patient Care",
  ],
};

// Clinic milestones — used on About page timeline
export const clinicMilestones = [
  {
    year: "2019",
    title: "Gastro Clinic 27 Founded",
    institution: "Shahjahanpur, Uttar Pradesh",
    desc: "Established with a mission to bring affordable specialist gastro care to Shahjahanpur and surrounding communities.",
  },
  {
    year: "2022",
    title: "Nigohi & Shahabad Clinics",
    institution: "District Shahjahanpur",
    desc: "Expanded to Nigohi and Shahabad, extending reach to underserved populations in the district.",
  },
  {
    year: "2023",
    title: "10,000 Patients Milestone",
    institution: "Gastro Clinic 27 Network",
    desc: "Crossed 10,000 patients treated — a milestone that affirmed community trust and clinical excellence.",
  },
  {
    year: "2024",
    title: "Tilhar Clinic Launched",
    institution: "Tilhar, Shahjahanpur",
    desc: "Fourth OPD location opened in Tilhar, strengthening our multi-location presence across the region.",
  },
  {
    year: "2025",
    title: "Powayan Clinic & 30,000 Patients",
    institution: "Powayan, Shahjahanpur",
    desc: "Fifth clinic opened in Powayan. Reached 30,000 cumulative patients served across all locations.",
  },
  {
    year: "2026",
    title: "50,000+ Patients Served",
    institution: "Gastro Clinic 27 Network",
    desc: "Crossed the 50,000 patients treated milestone — expanding access to specialist digestive and laparoscopic care across the region.",
  },
];

// Team credentials — held by clinic-associated doctors (not attributed to a named individual)
export const clinicCredentials = [
  "Led by Dr. Akash, registered with the National Medical Commission (NMC)",
  "FMAS – Fellowship in Minimal Access Surgery",
  "FIAGES – Fellow of the Indian Association of Gastrointestinal Endo Surgeons",
  "FALS – Fellowship in Advanced Laparoscopic Surgery (IAGES)",
  "DNB – National Board of Examinations, India",
  "MS (General Surgery) – Government Medical College",
  "Laparoscopic & Minimal Access Surgery clinical specialization",
  "Member – Indian Medical Association (IMA)",
];

// Clinic-level recognition
export const clinicAchievements = [
  { title: "Best Gastro Clinic – Shahjahanpur Region", year: "2023", org: "UP Medical Council" },
  { title: "Excellence in Rural Healthcare Delivery", year: "2022", org: "Healthcare Excellence India" },
  { title: "Affordable Healthcare Initiative Award", year: "2019", org: "Shahjahanpur Medical Association" },
  { title: "Community Health Service Award", year: "2022", org: "Rotary International – UP Chapter" },
];

// Clinics Data – Gastro Clinic 27 (5 Locations)
export const clinics = [
  {
    id: 1,
    name: "Gastro Clinic 27 – Shahjahanpur",
    address: "Main Market Area, Shahjahanpur, Uttar Pradesh",
    area: "Shahjahanpur",
    phone: "+91 9795438953",
    timing: "Mon–Sat: 2:00 PM – 6:00 PM (Closed Sundays)",
    emergency: "Appointment Based – Call",
    mapUrl: "https://maps.google.com/?q=Shahjahanpur+UP",
    mapEmbed: "https://maps.google.com/maps?q=Shahjahanpur,Uttar+Pradesh,India&output=embed",
    color: "from-blue-500 to-primary-600",
    facilities: ["Endoscopy (Coming Soon)", "Laparoscopy", "OPD", "Consultation"],
  },
  {
    id: 2,
    name: "Gastro Clinic 27 – Nigohi",
    address: "Nigohi, District Shahjahanpur, Uttar Pradesh",
    area: "Nigohi",
    phone: "+91 7460838114",
    timing: "Every Friday: 10:00 AM – 1:00 PM",
    emergency: "Appointment Based – Call",
    mapUrl: "https://maps.google.com/?q=Nigohi+Shahjahanpur+UP",
    mapEmbed: "https://maps.google.com/maps?q=Nigohi,Shahjahanpur,Uttar+Pradesh,India&output=embed",
    color: "from-accent-500 to-teal-600",
    facilities: ["OPD", "Consultation", "Pharmacy", "Pathology"],
  },
  {
    id: 3,
    name: "Gastro Clinic 27 – Shahabad",
    address: "Shahabad, District Shahjahanpur, Uttar Pradesh",
    area: "Shahabad",
    phone: "+91 9214603865",
    timing: "Every Tuesday: 10:00 AM – 1:00 PM",
    emergency: "Appointment Based – Call",
    mapUrl: "https://maps.google.com/?q=Shahabad+Shahjahanpur+UP",
    mapEmbed: "https://maps.google.com/maps?q=Shahabad,Shahjahanpur,Uttar+Pradesh,India&output=embed",
    color: "from-violet-500 to-purple-600",
    facilities: ["OPD", "Consultation", "Referral"],
  },
  {
    id: 4,
    name: "Gastro Clinic 27 – Tilhar",
    address: "Tilhar, Tehsil Tilhar, Shahjahanpur, Uttar Pradesh",
    area: "Tilhar",
    phone: "+91 8004927277",
    timing: "Every Thursday: 10:00 AM – 1:00 PM",
    emergency: "Appointment Based – Call",
    mapUrl: "https://maps.google.com/?q=Tilhar+Shahjahanpur+UP",
    mapEmbed: "https://maps.google.com/maps?q=Tilhar,Shahjahanpur,Uttar+Pradesh,India&output=embed",
    color: "from-orange-500 to-amber-600",
    facilities: ["OPD", "Consultation", "Pharmacy", "Pathology"],
  },
  {
    id: 5,
    name: "Gastro Clinic 27 – Powayan",
    address: "Powayan, District Shahjahanpur, Uttar Pradesh",
    area: "Powayan",
    phone: "+91 8853810978",
    timing: "Every Sunday: 2:00 PM – 6:00 PM",
    emergency: "Appointment Based – Call",
    mapUrl: "https://maps.google.com/?q=Powayan+Shahjahanpur+UP",
    mapEmbed: "https://maps.google.com/maps?q=Powayan,Shahjahanpur,Uttar+Pradesh,India&output=embed",
    color: "from-rose-500 to-pink-600",
    facilities: ["OPD", "Consultation", "Pathology"],
  },
];

// Time slots per clinic — keyed by clinic ID (string), aligned to OPD hours
export const clinicTimeSlots = {
  '1': ['2:00 PM', '2:30 PM', '3:00 PM', '3:30 PM', '4:00 PM', '4:30 PM', '5:00 PM', '5:30 PM'],   // Shahjahanpur  Mon–Sat 2–6 PM
  '2': ['10:00 AM', '10:30 AM', '11:00 AM', '11:30 AM', '12:00 PM', '12:30 PM'],                     // Nigohi        Fri 10 AM–1 PM
  '3': ['10:00 AM', '10:30 AM', '11:00 AM', '11:30 AM', '12:00 PM', '12:30 PM'],                     // Shahabad      Tue 10 AM–1 PM
  '4': ['10:00 AM', '10:30 AM', '11:00 AM', '11:30 AM', '12:00 PM', '12:30 PM'],                     // Tilhar        Thu 10 AM–1 PM
  '5': ['2:00 PM', '2:30 PM', '3:00 PM', '3:30 PM', '4:00 PM', '4:30 PM', '5:00 PM', '5:30 PM'],   // Powayan       Sun 2–6 PM
};

// Services Data – Cancer Screening removed per brand guidelines
export const services = [
  {
    id: 1,
    title: "GI Endoscopy (Coming Soon)",
    description: "GI endoscopy and colonoscopy use a thin flexible camera to examine the upper digestive tract and colon for ulcers, bleeding, or polyps; this service is upcoming at Gastro Clinic 27.",
    icon: "Activity",
    color: "bg-blue-50 dark:bg-blue-950/30 text-blue-600",
    features: ["Upper GI Endoscopy (Coming Soon)", "Colonoscopy (Coming Soon)", "Biopsy (Coming Soon)", "Polypectomy (Coming Soon)"],
  },
  {
    id: 2,
    title: "Laparoscopic Surgery",
    description: "Laparoscopic (keyhole) surgery uses small abdominal incisions to treat gallbladder stones, appendicitis, and hernias, evaluated individually for suitability.",
    icon: "Stethoscope",
    color: "bg-green-50 dark:bg-green-950/30 text-green-600",
    features: ["Cholecystectomy", "Appendectomy", "Hernia Repair", "Small Keyhole Incisions"],
  },
  {
    id: 3,
    title: "Gallbladder Stone",
    description: "Gallbladder stone care combines ultrasound (USG) evaluation, diet guidance, and laparoscopic removal (cholecystectomy) when clinically indicated.",
    icon: "Shield",
    color: "bg-yellow-50 dark:bg-yellow-950/30 text-yellow-600",
    features: ["Ultrasound (USG) Diagnosis", "Laparoscopic Removal", "Diet Counseling", "Follow-up Care"],
  },
  {
    id: 4,
    title: "Piles & Fissure",
    description: "Proctology care evaluates piles (hemorrhoids), anal fissures, and fistulas in OPD before advising diet changes, medication, rubber band ligation, or surgery.",
    icon: "Heart",
    color: "bg-red-50 dark:bg-red-950/30 text-red-600",
    features: ["Rubber Band Ligation", "Surgical Treatment", "Diet Advice", "Post-op Care"],
  },
  {
    id: 5,
    title: "IBS & Colitis",
    description: "Comprehensive management for Irritable Bowel Syndrome (IBS), Crohn's disease, and ulcerative colitis using clinical diagnosis, personalized diet plans, and medication.",
    icon: "MessageCircle",
    color: "bg-teal-50 dark:bg-teal-950/30 text-teal-600",
    features: ["Diagnosis & Testing", "Diet Planning", "Medication", "Lifestyle Guidance"],
  },
  {
    id: 6,
    title: "Liver & Pancreas",
    description: "Clinical evaluation and treatment for fatty liver, jaundice, hepatitis, cirrhosis, and pancreatitis using liver function tests (LFT), ultrasound, and specialist referrals.",
    icon: "Users",
    color: "bg-orange-50 dark:bg-orange-950/30 text-orange-600",
    features: ["Liver Function Test (LFT)", "Liver Ultrasound (USG)", "Pancreatitis Care", "Jaundice Treatment"],
  },
  {
    id: 7,
    title: "Hernia Surgery",
    description: "Surgical repair of inguinal, umbilical, and incisional hernias with mesh using laparoscopic or open techniques selected after clinical examination.",
    icon: "Syringe",
    color: "bg-indigo-50 dark:bg-indigo-950/30 text-indigo-600",
    features: ["Laparoscopic Repair", "Mesh Hernioplasty", "Day Surgery Option", "Post-op Follow-up"],
  },
];

// Testimonials — latest verified 5-star Google Reviews for Gastro Clinic 27
export const testimonials = [
  {
    id: 1,
    name: "Vivek Rathour",
    location: "Shahjahanpur",
    rating: 5,
    review: "Dr. Aakash is one of the best Gastrointestinal & Laparoscopic Surgeons. Excellent treatment for stomach problems, digestive disorders, and gastrointestinal diseases. Very professional, experienced, and caring doctor. Highly recommended for gastro and laparoscopic surgery!",
    service: "Gastro & Laparoscopic Care",
    date: "December 2026",
  },
  {
    id: 2,
    name: "Rahul Jauhari",
    location: "Shahjahanpur",
    rating: 5,
    review: "Dr. Akash is an excellent gastroenterologist. He listened to my problem patiently and explained it in simple terms. The medication provided relief within 2-3 days. He was very courteous. Thank you from the bottom of my heart.",
    service: "Gastroenterology Consultation",
    date: "November 2026",
  },
  {
    id: 3,
    name: "Shruti Sharma",
    location: "Shahjahanpur",
    rating: 5,
    review: "Dr. Akash treated my mother, and we had a wonderful experience. He is very patient, listens carefully to patients, and understands the problem in detail. After a proper diagnosis, he immediately provided appropriate treatment. He is a very caring and professional doctor. Highly recommended!",
    service: "Digestive Diagnosis",
    date: "October 2026",
  },
  {
    id: 4,
    name: "Abhimanyu Thakur",
    location: "Shahjahanpur",
    rating: 5,
    review: "Dr aakash panday sir is very good behaviour person",
    service: "OPD Consultation",
    date: "October 2026",
  },
  {
    id: 5,
    name: "Amit Gupta",
    location: "Shahjahanpur",
    rating: 5,
    review: "Good Dr",
    service: "OPD Consultation",
    date: "October 2026",
  },
  {
    id: 6,
    name: "Sajal Dixit",
    location: "Shahjahanpur",
    rating: 5,
    review: "Shahjahanpur best Doctor who listens patiently and doesn’t rush highly recommended for acidity, and other all kind of gastro issue’s",
    service: "Acidity & Gastro Care",
    date: "September 2026",
  },
];

// FAQ — patient-focused answers using verified clinic, doctor, and service data
export const faqs = [
  {
    q: "How do I book an appointment at Gastro Clinic 27?",
    a: "You can book an appointment online on the Appointment page, or by calling or messaging WhatsApp at +91 7007311392. Walk-in patients are also welcome during scheduled OPD hours across all 5 clinic locations.",
    link: { to: "/appointment#appointment-form", label: "Book an appointment" },
  },
  {
    q: "Who is the doctor at Gastro Clinic 27, and what are his qualifications?",
    a: "Dr. Akash is the Consultant Gastrointestinal and Advanced Laparoscopic Surgeon at Gastro Clinic 27. He holds MBBS, MS (General Surgery), DNB, FMAS, FIAGES, and FALS qualifications, is registered with the National Medical Commission (NMC), and is a member of the Indian Medical Association (IMA).",
    link: { to: "/doctor", label: "View Dr. Akash's profile" },
  },
  {
    q: "When should I consult a gastroenterologist or GI surgeon?",
    a: "You should schedule an outpatient (OPD) evaluation if you experience persistent abdominal pain, recurring acidity or ulcers, diagnosed gallbladder stones, hernia swelling, bleeding or pain from piles or fissures, jaundice, fatty liver, or ongoing bowel changes such as IBS.",
    link: { to: "/services", label: "Explore services" },
  },
  {
    q: "What are the OPD timings at Shahjahanpur and other branches?",
    a: "Gastro Clinic 27 Shahjahanpur is open Monday to Saturday from 2:00 PM to 6:00 PM (closed Sundays). Weekly OPDs run in Shahabad (Tuesday, 10:00 AM–1:00 PM), Tilhar (Thursday, 10:00 AM–1:00 PM), Nigohi (Friday, 10:00 AM–1:00 PM), and Powayan (Sunday, 2:00 PM–6:00 PM).",
    link: { to: "/clinics", label: "View all 5 clinic locations" },
  },
  {
    q: "What conditions are treated with laparoscopic (keyhole) surgery?",
    a: "Dr. Akash evaluates and performs laparoscopic surgery at Gastro Clinic 27 for symptomatic gallbladder stones (cholecystectomy), appendicitis (appendectomy), and inguinal, umbilical, or incisional hernias. Final surgical suitability is decided after clinical evaluation.",
    link: { to: "/laparoscopic-surgery", label: "Laparoscopic surgery details" },
  },
  {
    q: "How is laparoscopic surgery different from open surgery?",
    a: "Laparoscopic surgery uses small keyhole incisions with a camera and specialized instruments rather than a single larger abdominal incision. Whether a laparoscopic or open approach (such as for hernia repair) is more appropriate depends on each patient's clinical examination and medical history.",
    link: { to: "/laparoscopic-surgery#hernia-repair", label: "Hernia & surgical options" },
  },
  {
    q: "When is surgery recommended for gallbladder stones?",
    a: "Gallbladder stones are assessed using ultrasound (USG) findings and your symptoms during an OPD consultation. When stones trigger recurrent biliary pain or inflammation, laparoscopic removal of the gallbladder (cholecystectomy) is discussed along with dietary counseling and follow-up care.",
    link: { to: "/laparoscopic-surgery#gallbladder-stone", label: "Gallbladder stone surgery" },
  },
  {
    q: "How are piles, anal fissure, and fistula treated?",
    a: "Treatment depends on the exact diagnosis made during your OPD consultation. Options range from dietary fiber and medical management to minimally invasive rubber band ligation or surgical procedures when required.",
    link: { to: "/services#piles-and-fissure", label: "Piles & fissure treatment" },
  },
  {
    q: "What is the difference between IBS and colitis?",
    a: "Irritable Bowel Syndrome (IBS) is a functional bowel disorder causing cramping, bloating, constipation, or diarrhea without intestinal inflammation, while colitis involves inflammation of the colon (such as ulcerative colitis or Crohn's disease). Both require clinical evaluation for tailored diet and medication.",
    link: { to: "/services#ibs-and-colitis", label: "IBS & colitis management" },
  },
  {
    q: "What are GI endoscopy and colonoscopy, and are they available now?",
    a: "Upper GI endoscopy examines the food pipe, stomach, and upper small intestine, while colonoscopy examines the large intestine using a flexible camera—often used to evaluate ulcers, bleeding, or polyps (preparation instructions are provided by the advising doctor). Both services are currently upcoming (Coming Soon) at Gastro Clinic 27; call +91 7007311392 for availability updates.",
    link: { to: "/services#endoscopy", label: "Endoscopy & colonoscopy status" },
  },
  {
    q: "Does Gastro Clinic 27 treat liver and pancreas disorders?",
    a: "Yes, we evaluate and manage fatty liver, hepatitis, jaundice, cirrhosis, and pancreatitis using liver function tests (LFT), ultrasound review, medical therapy, and specialist referrals when needed.",
    link: { to: "/services#liver-and-pancreas", label: "Liver & pancreas care" },
  },
  {
    q: "Does Gastro Clinic 27 provide diet guidance for gut problems?",
    a: "Yes. Personalized dietary guidance is provided as part of care for Irritable Bowel Syndrome (IBS), colitis, fatty liver, acidity, and post-surgical recovery.",
  },
  {
    q: "What are the consultation charges at Gastro Clinic 27?",
    a: "Consultation and surgical fees are structured to remain affordable for patients across the region. Because exact charges depend on the visit or procedure, please call +91 7007311392 during working hours (Mon–Sat, 10 AM–6 PM) for current fee details.",
  },
  {
    q: "What should I bring to my OPD consultation?",
    a: "Please bring any previous prescriptions, ultrasound (USG) or imaging films/reports, recent blood or liver function test (LFT) results, and a list of medicines you currently take so the doctor can review your history accurately.",
    link: { to: "/appointment#appointment-form", label: "Schedule your OPD visit" },
  },
  {
    q: "What should I do in a gastro emergency?",
    a: "For severe abdominal pain, vomiting blood, or acute symptoms, do not wait for an online slot—call +91 7007311392 immediately or visit the nearest hospital emergency department for urgent care.",
  },
];
