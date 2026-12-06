import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  Stethoscope, Award, BadgeCheck, Calendar, Phone, MapPin, Clock,
  CheckCircle, ArrowRight, Shield, Activity, Heart, MessageSquare,
  Sparkles, FileText, UserCheck, ChevronRight
} from 'lucide-react';
import { doctorInfo, clinicCredentials, clinics } from '../data';

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.08, duration: 0.5, ease: 'easeOut' },
  }),
};

// Verified educational & fellowship qualifications
const qualifications = [
  {
    code: 'MBBS',
    title: 'Bachelor of Medicine & Bachelor of Surgery',
    institution: 'NMC-Recognized Medical College',
    desc: 'Foundational medical education with clinical training across medical and surgical disciplines.',
  },
  {
    code: 'MS',
    title: 'Master of Surgery (General Surgery)',
    institution: 'Government Medical College',
    desc: 'Postgraduate surgical residency with hands-on training in open and emergency gastrointestinal procedures.',
  },
  {
    code: 'DNB',
    title: 'Diplomate of National Board (General Surgery)',
    institution: 'National Board of Examinations (NBE), India',
    desc: 'National-level specialty certification in general surgery.',
  },
  {
    code: 'FMAS',
    title: 'Fellowship in Minimal Access Surgery',
    institution: 'Minimal Access Surgery Training Institute',
    desc: 'Post-graduate fellowship focused on laparoscopic keyhole surgical techniques.',
  },
  {
    code: 'FIAGES',
    title: 'Fellow of Indian Association of Gastrointestinal Endo Surgeons',
    institution: 'Indian Association of Gastrointestinal Endo Surgeons',
    desc: 'Fellowship recognition for proficiency in endo-laparoscopic surgical methodologies.',
  },
  {
    code: 'FALS',
    title: 'Fellowship in Advanced Laparoscopic Surgery',
    institution: 'Indian Association of Gastrointestinal Endo Surgeons (IAGES)',
    desc: 'Specialized advanced fellowship certification in complex minimal access and laparoscopic abdominal interventions.',
  },
  {
    code: 'NMC',
    title: 'National Medical Commission Registration',
    institution: 'Registered Medical Practitioner',
    desc: 'Fully registered and compliant with National Medical Commission ethical practice guidelines.',
  },
];

// Core surgical and clinical specializations linked to verified existing service pages
const clinicalFocusAreas = [
  {
    title: 'Laparoscopic Gallbladder Surgery',
    desc: 'Minimally invasive laparoscopic cholecystectomy evaluated for gallbladder stones when clinically indicated.',
    link: '/laparoscopic-surgery#gallbladder-stone',
    badge: 'Minimally Invasive',
  },
  {
    title: 'Laparoscopic Hernia & Appendix Surgery',
    desc: 'Keyhole mesh repair for inguinal, umbilical, and incisional hernias along with acute and elective laparoscopic appendectomy.',
    link: '/laparoscopic-surgery#hernia-repair',
    badge: 'Laparoscopy',
  },
  {
    title: 'Piles, Fissure & Fistula Treatment',
    desc: 'Anorectal evaluation and care for piles (hemorrhoids), anal fissures, and fistulas using dietary guidance, medication, rubber band ligation, or surgical repair when clinically indicated.',
    link: '/services#piles-and-fissure',
    badge: 'Proctology',
  },
  {
    title: 'IBS & Chronic Digestive Disorder Management',
    desc: 'Evidence-based management of Irritable Bowel Syndrome, ulcerative colitis, Crohn’s disease, chronic constipation, and acid peptic disorders.',
    link: '/services#ibs-and-colitis',
    badge: 'Gastroenterology',
  },
  {
    title: 'Liver, Gallbladder & Pancreatic Care',
    desc: 'Detailed clinical assessment and targeted treatment plans for fatty liver disease, jaundice, viral hepatitis, and acute or chronic pancreatitis.',
    link: '/services#liver-and-pancreas',
    badge: 'Hepato-Biliary',
  },
  {
    title: 'Diagnostic Endoscopy Guidance & Referral',
    desc: 'Clinical evaluation, pre-procedure counseling, and external referral guidance for upper gastrointestinal (GI) endoscopy and colonoscopy (on-site endoscopy procedures are upcoming at Gastro Clinic 27).',
    link: '/services#endoscopy',
    badge: 'Upcoming On-Site',
  },
];

export default function DoctorPage() {
  return (
    <div className="bg-white dark:bg-primary-950 text-gray-800 dark:text-gray-100 transition-colors duration-300">

      {/* ───── 1. HERO SECTION ───── */}
      <section className="relative bg-[rgb(104,183,164)] py-14 sm:py-20 lg:py-24 overflow-hidden">
        {/* Subtle decorative circles */}
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <div className="absolute top-10 right-10 w-64 h-64 rounded-full border-4 border-white" />
          <div className="absolute bottom-10 left-10 w-40 h-40 rounded-full border-2 border-white" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div initial="hidden" animate="visible" variants={fadeUp}>
            {/* Page Eyebrow Tag */}
            <span className="inline-flex items-center gap-2 bg-white/10 border border-white/20 rounded-full px-4 py-2 text-white/90 text-sm mb-6">
              <Stethoscope className="w-4 h-4 text-white" /> Specialist Surgical & Gastro Care
            </span>

            {/* Primary H1 */}
            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-3">
              Dr. Akash
            </h1>

            {/* Subheading / Professional Designation */}
            <p className="text-white/95 text-lg sm:text-xl lg:text-2xl font-medium max-w-3xl mx-auto mb-4">
              Consultant Gastrointestinal & Advanced Laparoscopic Surgeon
            </p>

            {/* Verified Credentials Summary */}
            <p className="text-white/80 text-sm sm:text-base font-medium max-w-2xl mx-auto mb-8">
              MBBS · MS (Surgery) · DNB · FMAS · FIAGES · FALS · Registered with National Medical Commission
            </p>

            {/* Call to Actions */}
            <div className="flex flex-wrap justify-center items-center gap-4">
              <Link
                to="/appointment#appointment-form"
                className="inline-flex items-center gap-2 bg-primary-500 hover:bg-primary-600 text-white font-semibold px-7 py-3.5 rounded-xl transition-all shadow-xl shadow-primary-500/30 hover:-translate-y-0.5"
              >
                <Calendar className="w-4 h-4" /> Book Consultation
              </Link>
              <a
                href={`tel:${doctorInfo.phone}`}
                className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white border border-white/30 font-semibold px-7 py-3.5 rounded-xl transition-all hover:-translate-y-0.5"
              >
                <Phone className="w-4 h-4" /> Call Clinic Helpline
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ───── 2. DOCTOR PROFILE & BIOGRAPHY ───── */}
      <section className="py-16 sm:py-20 lg:py-24 bg-white dark:bg-primary-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-start">

            {/* Left Column — Doctor Image & Quick Stats Card */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              className="lg:col-span-5 flex flex-col items-center"
            >
              <div className="relative w-full max-w-md">
                {/* Decorative glow / backdrop */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary-200/50 to-accent-200/50 dark:from-primary-900/30 dark:to-accent-900/30 rounded-3xl blur-2xl transform -rotate-1" />

                {/* Doctor Photo Container */}
                <div className="relative z-10 card overflow-hidden border-2 border-gray-100 dark:border-primary-900 shadow-xl">
                  <div className="aspect-[4/5] w-full overflow-hidden bg-gray-50 dark:bg-primary-900">
                    <img
                      src="/images/dr-akash.webp"
                      alt="Dr. Akash - Consultant Gastroenterologist and Laparoscopic Surgeon at Gastro Clinic 27"
                      className="w-full h-full object-cover object-top"
                      width="782"
                      height="1024"
                      loading="lazy"
                      decoding="async"
                    />
                  </div>

                  {/* Doctor Card Footer */}
                  <div className="p-6 bg-white dark:bg-primary-950/90 border-t border-gray-100 dark:border-primary-900">
                    <p className="font-display text-xl font-bold text-gray-900 dark:text-white mb-1">
                      Dr. Akash
                    </p>
                    <p className="text-sm font-semibold text-primary-600 dark:text-primary-400 mb-4">
                      Gastroenterology & Laparoscopic Surgery
                    </p>

                    <div className="space-y-2.5 text-xs text-gray-600 dark:text-gray-300">
                      <div className="flex items-center gap-2">
                        <BadgeCheck className="w-4 h-4 text-accent-500 shrink-0" />
                        <span>NMC Registered Surgeon</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Award className="w-4 h-4 text-accent-500 shrink-0" />
                        <span>Fellowships: FMAS · FIAGES · FALS</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <MapPin className="w-4 h-4 text-accent-500 shrink-0" />
                        <span>Practicing in Shahjahanpur Region since 2019</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Stat Badges */}
                <div className="grid grid-cols-2 gap-3 mt-4">
                  <div className="bg-primary-50 dark:bg-primary-900/40 border border-primary-100 dark:border-primary-800 rounded-xl p-3.5 text-center">
                    <p className="font-display text-2xl font-bold text-primary-700 dark:text-primary-300">7+ Years</p>
                    <p className="text-xs text-gray-600 dark:text-gray-400 font-medium">Clinic Network Since 2019</p>
                  </div>
                  <div className="bg-accent-50 dark:bg-accent-950/40 border border-accent-100 dark:border-accent-900 rounded-xl p-3.5 text-center">
                    <p className="font-display text-2xl font-bold text-accent-700 dark:text-accent-300">50,000+</p>
                    <p className="text-xs text-gray-600 dark:text-gray-400 font-medium">Patients Treated</p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Right Column — Professional Profile & Practice Philosophy */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              className="lg:col-span-7 space-y-6"
            >
              <div>
                <span className="section-tag">
                  <Award className="w-4 h-4" /> Professional Profile
                </span>
                <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 dark:text-white mt-2 mb-4 leading-tight">
                  Who Is Dr. Akash &amp; What Does He Treat?
                </h2>
                <p className="text-gray-600 dark:text-gray-300 leading-relaxed text-base mb-4">
                  Dr. Akash is a Consultant Gastrointestinal and Advanced Laparoscopic Surgeon at Gastro Clinic 27 (serving Shahjahanpur since 2019 across{' '}
                  <Link to="/clinics" className="text-primary-600 dark:text-primary-400 font-medium hover:underline">5 clinics in the Shahjahanpur region</Link>
                  ), holding MBBS, MS (General Surgery), DNB, FMAS, FIAGES, and FALS qualifications and registered with the National Medical Commission (NMC) alongside IMA membership. He evaluates both surgical conditions—such as gallbladder stones, inguinal and abdominal hernias, appendicitis, piles, anal fissures, and fistulas—and non-surgical digestive disorders including IBS, colitis, fatty liver, and pancreatic care.
                </p>
                <p className="text-gray-600 dark:text-gray-300 leading-relaxed text-base">
                  Whether a patient needs dietary and medical management or{' '}
                  <Link to="/laparoscopic-surgery" className="text-primary-600 dark:text-primary-400 font-medium hover:underline">keyhole laparoscopic surgery</Link>, treatment options are decided only after an in-person clinical evaluation (on-site GI endoscopy and colonoscopy services are upcoming). Explore our{' '}
                  <Link to="/services" className="text-primary-600 dark:text-primary-400 font-medium hover:underline">gastroenterology and surgical services</Link>{' '}
                  or review common{' '}
                  <Link to="/contact" className="text-primary-600 dark:text-primary-400 font-medium hover:underline">patient FAQs</Link>.
                </p>
              </div>

              {/* Guiding Clinical Philosophy Quote */}
              <div className="relative bg-primary-50 dark:bg-primary-950/60 rounded-2xl p-6 border-l-4 border-primary-600 shadow-sm">
                <p className="text-primary-900 dark:text-primary-100 text-lg sm:text-xl font-bold italic leading-snug">
                  “If a healthcare solution is not affordable, it is not a solution.”
                </p>
                <p className="text-primary-700 dark:text-primary-400 text-xs sm:text-sm font-medium mt-2">
                  — Core clinical philosophy guiding care at Gastro Clinic 27
                </p>
              </div>

              {/* Practice Commitments */}
              <div className="grid sm:grid-cols-2 gap-4 pt-2">
                <div className="flex items-start gap-3 p-4 rounded-xl bg-gray-50 dark:bg-primary-900/30 border border-gray-100 dark:border-primary-800">
                  <Shield className="w-5 h-5 text-primary-600 dark:text-primary-400 shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-semibold text-gray-900 dark:text-white text-sm">Minimally Invasive Techniques</h3>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                      Prioritizing keyhole laparoscopic surgery for minimal blood loss, low post-op pain, and fast recovery.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-4 rounded-xl bg-gray-50 dark:bg-primary-900/30 border border-gray-100 dark:border-primary-800">
                  <Heart className="w-5 h-5 text-accent-600 dark:text-accent-400 shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-semibold text-gray-900 dark:text-white text-sm">Affordable Patient Care</h3>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                      Committed to keeping high-end surgical procedures accessible to families from all economic backgrounds.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-4 rounded-xl bg-gray-50 dark:bg-primary-900/30 border border-gray-100 dark:border-primary-800">
                  <UserCheck className="w-5 h-5 text-primary-600 dark:text-primary-400 shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-semibold text-gray-900 dark:text-white text-sm">Ethical Medical Practice</h3>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                      Recommending surgical intervention only when genuinely indicated following accurate clinical diagnosis.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-4 rounded-xl bg-gray-50 dark:bg-primary-900/30 border border-gray-100 dark:border-primary-800">
                  <MapPin className="w-5 h-5 text-accent-600 dark:text-accent-400 shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-semibold text-gray-900 dark:text-white text-sm">5 Regional OPD Locations</h3>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                      Regular OPD visits across Shahjahanpur, Nigohi, Shahabad, Tilhar, and Powayan for patient convenience.
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* ───── 3. VERIFIED QUALIFICATIONS & CREDENTIALS ───── */}
      <section className="py-16 sm:py-20 bg-[rgba(104,183,164,0.12)] dark:bg-primary-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="text-center max-w-3xl mx-auto mb-12 sm:mb-16"
          >
            <span className="section-tag">
              <BadgeCheck className="w-4 h-4" /> Professional Credentials
            </span>
            <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Verified Qualifications & Memberships
            </h2>
            <p className="text-gray-600 dark:text-gray-300 text-sm sm:text-base">
              National Medical Commission registered surgical specialist holding recognized post-graduate and minimal-access fellowships.
            </p>
          </motion.div>

          {/* Qualifications Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {qualifications.map((item, i) => (
              <motion.div
                key={item.code}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                custom={i}
                variants={fadeUp}
                className="card p-6 flex flex-col justify-between hover:shadow-md transition-shadow"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="px-3 py-1 rounded-lg text-xs font-bold bg-primary-100 dark:bg-primary-900 text-primary-700 dark:text-primary-300 tracking-wider">
                      {item.code}
                    </span>
                    <CheckCircle className="w-5 h-5 text-accent-500" />
                  </div>
                  <h3 className="font-display font-bold text-gray-900 dark:text-white text-base mb-1">
                    {item.title}
                  </h3>
                  <p className="text-xs font-semibold text-primary-600 dark:text-primary-400 mb-3">
                    {item.institution}
                  </p>
                  <p className="text-xs text-gray-600 dark:text-gray-400 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Institutional Affirmation */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="mt-8 p-4 sm:p-5 rounded-2xl bg-white dark:bg-primary-900/40 border border-gray-100 dark:border-primary-800 text-center max-w-3xl mx-auto"
          >
            <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-300">
              <strong className="text-gray-900 dark:text-white">Professional Affiliations:</strong> Registered with the National Medical Commission (NMC) and Member of the Indian Medical Association (IMA).
            </p>
          </motion.div>
        </div>
      </section>

      {/* ───── 4. AREAS OF SPECIALIZATION & SERVICES ───── */}
      <section className="py-16 sm:py-20 lg:py-24 bg-white dark:bg-primary-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="text-center max-w-3xl mx-auto mb-12 sm:mb-16"
          >
            <span className="section-tag">
              <Activity className="w-4 h-4" /> Clinical Specialization
            </span>
            <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Areas of Specialization & Procedures
            </h2>
            <p className="text-gray-600 dark:text-gray-300 text-sm sm:text-base">
              Providing focused surgical solutions and evidence-backed clinical management across digestive diseases.
            </p>
          </motion.div>

          {/* Focus Areas Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {clinicalFocusAreas.map((area, i) => (
              <motion.div
                key={area.title}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                custom={i}
                variants={fadeUp}
                className="card p-6 flex flex-col justify-between hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-medium text-accent-700 dark:text-accent-300 bg-accent-50 dark:bg-accent-950 px-2.5 py-1 rounded-full">
                      {area.badge}
                    </span>
                    <CheckCircle className="w-4 h-4 text-primary-500" />
                  </div>
                  <h3 className="font-display font-bold text-gray-900 dark:text-white text-lg mb-2">
                    {area.title}
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed mb-6">
                    {area.desc}
                  </p>
                </div>

                <Link
                  to={area.link}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300 transition-colors pt-3 border-t border-gray-100 dark:border-primary-900"
                >
                  View Service Details <ChevronRight className="w-4 h-4" />
                </Link>
              </motion.div>
            ))}
          </div>

          <div className="flex flex-wrap justify-center gap-6 mt-10">
            <Link
              to="/laparoscopic-surgery"
              className="inline-flex items-center gap-2 text-primary-600 dark:text-primary-400 hover:text-primary-700 font-semibold text-sm hover:underline"
            >
              Read our Laparoscopic Surgery Guide <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/services"
              className="inline-flex items-center gap-2 text-primary-600 dark:text-primary-400 hover:text-primary-700 font-semibold text-sm hover:underline"
            >
              Explore all medical services offered at Gastro Clinic 27 <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ───── 5. PATIENT CONSULTATION & CLINIC SCHEDULE ───── */}
      <section className="py-16 sm:py-20 bg-[rgba(104,183,164,0.12)] dark:bg-primary-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="text-center max-w-3xl mx-auto mb-12 sm:mb-16"
          >
            <span className="section-tag">
              <Clock className="w-4 h-4" /> OPD Consultation Hours
            </span>
            <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Consultation Schedule Across 5 Clinics
            </h2>
            <p className="text-gray-600 dark:text-gray-300 text-sm sm:text-base">
              Consult with Dr. Akash at your nearest branch during established outpatient timings.
            </p>
          </motion.div>

          {/* Clinic Cards */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
            {clinics.map((clinic, i) => (
              <motion.div
                key={clinic.id}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                custom={i}
                variants={fadeUp}
                className="card p-5 flex flex-col justify-between hover:shadow-md transition-shadow bg-white dark:bg-primary-900/50"
              >
                <div>
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-primary-600 dark:text-primary-400 uppercase tracking-wider mb-2">
                    <MapPin className="w-3.5 h-3.5" /> {clinic.area}
                  </div>
                  <h3 className="font-display font-bold text-gray-900 dark:text-white text-base mb-2">
                    {clinic.name.replace('Gastro Clinic 27 – ', '')}
                  </h3>
                  <div className="space-y-1.5 text-xs text-gray-600 dark:text-gray-300 mb-4">
                    <div className="flex items-start gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-accent-500 mt-0.5 shrink-0" />
                      <span>{clinic.timing}</span>
                    </div>
                    <div className="flex items-start gap-1.5">
                      <Phone className="w-3.5 h-3.5 text-accent-500 mt-0.5 shrink-0" />
                      <a href={`tel:${clinic.phone}`} className="hover:underline">{clinic.phone}</a>
                    </div>
                  </div>
                </div>

                <div className="pt-3 border-t border-gray-100 dark:border-primary-800 flex flex-col gap-2">
                  <Link
                    to={`/appointment?clinic=${clinic.id}#appointment-form`}
                    className="w-full text-center text-xs font-semibold py-2 px-3 rounded-lg bg-primary-50 dark:bg-primary-950 text-primary-700 dark:text-primary-300 hover:bg-primary-100 dark:hover:bg-primary-900 transition-colors"
                  >
                    Book for {clinic.area}
                  </Link>
                  <Link
                    to={`/clinics#clinic-${clinic.id}`}
                    className="text-center text-[11px] text-gray-500 hover:text-gray-700 dark:hover:text-gray-300"
                  >
                    View Clinic Info
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="mt-8 text-center">
            <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400">
              Walk-in consultations are welcome during OPD hours. Patients are advised to book an online appointment slot to minimize waiting time.
            </p>
          </div>
        </div>
      </section>

      {/* ───── 6. CALL TO ACTION ───── */}
      <section className="py-16 sm:py-20 bg-gradient-to-r from-[rgb(104,183,164)] to-primary-500 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-white mb-4">
              Schedule Your Consultation With Dr. Akash
            </h2>
            <p className="text-white/90 text-base sm:text-lg mb-8 max-w-2xl mx-auto">
              Get an accurate clinical evaluation and compassionate treatment guidance from our specialist surgical team.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link
                to="/appointment#appointment-form"
                className="inline-flex items-center gap-2 bg-white text-primary-700 hover:bg-primary-50 font-bold px-8 py-4 rounded-xl transition-all shadow-xl hover:-translate-y-0.5"
              >
                <Calendar className="w-5 h-5 text-primary-600" /> Book An Appointment Online
              </Link>
              <a
                href={`tel:${doctorInfo.phone}`}
                className="inline-flex items-center gap-2 border-2 border-white/50 text-white hover:bg-white/10 font-bold px-8 py-4 rounded-xl transition-all hover:-translate-y-0.5"
              >
                <Phone className="w-5 h-5" /> Call Helpline: {doctorInfo.phone}
              </a>
            </div>
          </motion.div>
        </div>
      </section>

    </div>
  );
}
