import { Link } from 'react-router-dom';
import {
  Stethoscope,
  CheckCircle2,
  Calendar,
  Phone,
  ArrowRight,
  ShieldCheck,
  FileText,
  Clock,
  MapPin,
  AlertCircle,
} from 'lucide-react';
import { doctorInfo, clinics } from '../data';
import { LAPAROSCOPIC_FAQS } from '../seo/routeMeta';

const SURGERY_COMPARISON_ROWS = [
  {
    aspect: 'Incision & Access',
    laparoscopic: 'Several small keyhole openings with a camera (laparoscope) and fine instruments',
    open: 'Single larger abdominal incision allowing direct visual and manual access',
  },
  {
    aspect: 'When Considered',
    laparoscopic: 'Evaluated when imaging and prior history support safe internal visualization',
    open: 'Chosen when severe inflammation, dense adhesions, or safety factors favour wider access',
  },
  {
    aspect: 'Surgical Note',
    laparoscopic: 'May transition to an open procedure intraoperatively if needed for patient safety',
    open: 'Direct anatomical exposure without reliance on gas insufflation',
  },
];

const VERIFIED_PROCEDURES = [
  {
    id: 'gallbladder-stone',
    title: 'Laparoscopic Cholecystectomy (Gallbladder Stone Surgery)',
    tag: 'Gallbladder & Biliary Care',
    summary:
      'Laparoscopic cholecystectomy is the keyhole removal of the gallbladder, advised when gallstones trigger repeated biliary colic, post-meal pain, or gallbladder inflammation—rather than removing stones alone so new stones cannot keep forming inside a diseased gallbladder.',
    whenEvaluated:
      'Silent gallstones found incidentally on a scan do not automatically require surgery. Operative treatment is discussed when ultrasonography (USG) findings match recurring pain, nausea, or complications, and patients can live normally afterward as bile flows directly from the liver into the small intestine.',
    howPerformed:
      'Performed under general anaesthesia via small abdominal ports to visualize the bile ducts clearly and remove the gallbladder safely.',
    evaluationPoints: [
      'Symptom review (right upper abdominal pain, acidity overlap, or fever)',
      'Abdominal ultrasonography (USG) and liver function tests (LFTs)',
      'Pre-anaesthetic screening and review of earlier abdominal operations',
    ],
    recoveryNote:
      'Hospital observation time, wound tenderness, and transition from lighter lower-fat foods back to regular meals vary per patient and surgical findings.',
    serviceLink: '/services#gallbladder-stone',
    serviceLinkLabel: 'Gallbladder Stone Care on Services',
  },
  {
    id: 'hernia-repair',
    title: 'Laparoscopic Hernia Repair',
    tag: 'Abdominal Wall Surgery',
    summary:
      'Laparoscopic hernia repair uses small keyhole incisions and surgical mesh to reinforce a weakened abdominal wall opening where tissue pushes outward. Adult inguinal (groin), umbilical (navel), and incisional hernias do not heal on their own without surgical assessment.',
    whenEvaluated:
      'Consultation is recommended when a bulge worsens on coughing, standing, or lifting, or causes aching discomfort. Urgent medical review is essential if a hernia suddenly turns firm, severely painful, swollen, or fails to settle when lying down.',
    howPerformed:
      'After reducing the hernia contents safely, supportive mesh reinforces the abdominal wall from behind, with open mesh repair selected instead whenever clinically safer.',
    evaluationPoints: [
      'Physical check of hernia location, defect size, and reducibility',
      'Individual comparison of keyhole versus open mesh repair techniques',
      'Post-operative avoidance of heavy lifting while tissue heals securely',
    ],
    recoveryNote:
      'Follow-up visits monitor wound healing and guide gradual return to routine physical activity and lifting limits safely.',
    serviceLink: '/services#hernia-surgery',
    serviceLinkLabel: 'Hernia Surgery Details on Services',
  },
  {
    id: 'appendix-surgery',
    title: 'Laparoscopic Appendectomy (Appendix Surgery)',
    tag: 'Acute & Elective Surgical Care',
    summary:
      'Laparoscopic appendectomy is the minimally invasive removal of an inflamed appendix for suspected or confirmed acute or recurrent appendicitis, performed promptly following clinical and diagnostic verification.',
    whenEvaluated:
      'Seek timely in-person evaluation if pain shifts to the right lower abdomen with fever, loss of appetite, nausea, or vomiting. Prompt surgical assessment helps manage inflammation before rupture or deeper abdominal infection occurs.',
    howPerformed:
      'Once diagnosed, the appendix is inspected with a laparoscope through small ports and removed; open surgery remains an option if severe inflammation requires direct exposure.',
    evaluationPoints: [
      'Urgent clinical abdominal examination for localized tenderness',
      'Blood counts (CBC) and abdominal imaging to verify appendicitis',
      'Coordinated post-op observation and wound review in OPD',
    ],
    recoveryNote:
      'Post-operative stay and antibiotic needs depend on whether appendicitis is uncomplicated or accompanied by localized inflammation.',
    serviceLink: '/services#hernia-surgery',
    serviceLinkLabel: 'Explore Surgical Services',
  },
];

const PATIENT_GUIDANCE_CARDS = [
  {
    title: 'What Tests & Records Are Needed Before Surgery?',
    summary:
      'Pre-operative assessment relies on targeted diagnostic scans, blood panels, and review of your ongoing health conditions to confirm surgical fitness.',
    points: [
      'Prior abdominal ultrasound (USG), CT, or blood reports (CBC, LFTs)',
      'Complete list of current medicines, including blood thinners or diabetes drugs',
      'Evaluation of blood pressure, blood sugar, heart, or thyroid conditions',
    ],
  },
  {
    title: 'What Happens With Anaesthesia & Early Post-Op Sensations?',
    summary:
      'Laparoscopic operations are normally performed under general anaesthesia, with patient monitoring guided by your surgical team.',
    points: [
      'Gentle CO2 gas used during surgery to create viewing space is released before closure',
      'Mild temporary abdominal bloating or brief shoulder-tip ache may follow early on',
      'Incision tenderness and observation stay vary based on the exact procedure',
    ],
  },
  {
    title: 'What Are the Risks, Limitations & Urgent Warning Signs?',
    summary:
      'No surgery is risk-free, and not every patient is suited for laparoscopy when scar tissue, severe inflammation, or medical risks require open surgery.',
    points: [
      'Potential risks such as bleeding, wound infection, or anaesthesia reactions are reviewed pre-op',
      'Intraoperative conversion to open surgery is chosen whenever clinically safer',
      'Contact the clinic promptly for persistent fever, worsening pain, vomiting, jaundice, or wound discharge',
    ],
  },
  {
    title: 'What Questions Should You Ask Your Surgeon Before Surgery?',
    summary:
      'Asking direct questions during OPD helps clarify your diagnosis, alternatives, and follow-up plan before scheduling any operation.',
    points: [
      'Is surgery needed now, or are watchful waiting and medical therapy options?',
      'Am I a suitable candidate for a laparoscopic approach versus open surgery?',
      'What preparation, lifting restrictions, and follow-up dates apply after discharge?',
    ],
  },
];

export default function LaparoscopicSurgeryPage() {
  const mainClinic = clinics[0];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Section 1: Hero & Introduction */}
      <section className="relative bg-[rgb(104,183,164)] dark:bg-teal-950 text-white py-14 sm:py-16 md:py-20 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-4xl">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/15 backdrop-blur-sm text-white text-xs sm:text-sm font-medium mb-4">
              <Stethoscope className="w-4 h-4" />
              Minimally Invasive Surgical Care · Shahjahanpur
            </span>
            <h1 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold leading-tight mb-4">
              Laparoscopic Surgery in Shahjahanpur
            </h1>
            <p className="text-base sm:text-lg text-white/95 leading-relaxed mb-4">
              Gastro Clinic 27 offers outpatient evaluation and minimally invasive (keyhole) laparoscopic surgery for symptomatic gallbladder stones, hernias, and appendicitis—led by{' '}
              <Link to="/doctor" className="underline font-semibold hover:text-white">
                {doctorInfo.leadSurgeon} ({doctorInfo.title})
              </Link>
              , across Shahjahanpur, Nigohi, Shahabad, Tilhar, and Powayan.
            </p>
            <p className="text-xs sm:text-sm text-white/85 mb-6">
              Clinical education reviewed by {doctorInfo.leadSurgeon} ({doctorInfo.title}), NMC Registered Specialist · In-house GI Endoscopy &amp; Colonoscopy remain Coming Soon.
            </p>
            <div className="flex flex-wrap items-center gap-3 sm:gap-4">
              <Link
                to="/appointment#appointment-form"
                className="inline-flex items-center gap-2 px-5 sm:px-6 py-3 rounded-xl bg-white text-primary-900 font-semibold text-sm sm:text-base shadow-md hover:bg-primary-50 transition-colors"
              >
                <Calendar className="w-4 h-4" />
                Book Surgical Consultation
              </Link>
              <a
                href={`tel:${doctorInfo.phone.replace(/\s+/g, '')}`}
                className="inline-flex items-center gap-2 px-5 sm:px-6 py-3 rounded-xl border border-white/60 text-white font-semibold text-sm sm:text-base hover:bg-white/10 transition-colors"
              >
                <Phone className="w-4 h-4" />
                Call {doctorInfo.phone}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: What Is Laparoscopic Surgery */}
      <section className="py-12 md:py-16 px-4 sm:px-6 bg-white dark:bg-gray-900 border-b border-gray-100 dark:border-gray-800">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7">
            <span className="section-tag">How Keyhole Surgery Works</span>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mt-2 mb-4">
              What Is Laparoscopic Surgery &amp; How Does It Differ From Open Surgery?
            </h2>
            <p className="text-gray-600 dark:text-gray-300 leading-relaxed mb-4">
              Laparoscopic surgery (keyhole surgery) is a minimally invasive technique performed through small abdominal incisions rather than a single larger cut used in conventional open surgery. A narrow telescope with a camera (laparoscope) sends magnified internal views to a monitor so the surgeon can operate using fine surgical instruments under anaesthesia.
            </p>
            <p className="text-gray-600 dark:text-gray-300 leading-relaxed mb-5">
              When clinically suitable, keyhole access limits cutting across wide abdominal muscle layers. However, whether laparoscopic or open surgery is chosen depends on individual diagnosis, imaging results, scar tissue from prior surgeries, and clinical safety.
            </p>

            {/* Concise Laparoscopic vs Open Comparison Table */}
            <div className="overflow-x-auto rounded-xl border border-gray-200 dark:border-gray-700 mb-5">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-white">
                    <th className="py-3 px-4 font-semibold border-b border-gray-200 dark:border-gray-700">Factor</th>
                    <th className="py-3 px-4 font-semibold border-b border-gray-200 dark:border-gray-700">Laparoscopic Approach</th>
                    <th className="py-3 px-4 font-semibold border-b border-gray-200 dark:border-gray-700">Open Approach</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 dark:divide-gray-800 text-gray-600 dark:text-gray-300">
                  {SURGERY_COMPARISON_ROWS.map((row) => (
                    <tr key={row.aspect}>
                      <td className="py-3 px-4 font-semibold text-gray-900 dark:text-white align-top whitespace-nowrap">
                        {row.aspect}
                      </td>
                      <td className="py-3 px-4 align-top">{row.laparoscopic}</td>
                      <td className="py-3 px-4 align-top">{row.open}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="p-4 rounded-xl bg-primary-50/70 dark:bg-primary-950/40 border border-primary-100 dark:border-primary-900/50 text-sm text-gray-700 dark:text-gray-300 flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-primary-600 dark:text-primary-400 shrink-0 mt-0.5" />
              <p>
                <strong>Medical Note:</strong> Recovery speed, pain levels, and hospital observation time vary by patient and clinical condition. Final treatment decisions follow an in-person consultation with{' '}
                <Link to="/doctor" className="text-primary-700 dark:text-primary-400 font-semibold hover:underline">
                  Dr. Akash
                </Link>
                .
              </p>
            </div>
          </div>

          <div className="lg:col-span-5 card p-6 bg-gray-50 dark:bg-gray-800/70 border border-gray-200 dark:border-gray-700">
            <h3 className="font-display text-xl font-bold text-gray-900 dark:text-white mb-4">
              How Is a Patient Evaluated Before Surgery?
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed mb-4">
              Accurate diagnosis matters before recommending surgery so abdominal pain from ulcers, acidity, or urinary issues is not confused with surgical disease.
            </p>
            <ol className="space-y-3 text-sm sm:text-base text-gray-700 dark:text-gray-300 list-none">
              <li className="flex items-start gap-2.5">
                <span className="w-5 h-5 rounded-full bg-primary-600 text-white text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">1</span>
                <span>Clinical symptom history and physical abdominal examination</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="w-5 h-5 rounded-full bg-primary-600 text-white text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">2</span>
                <span>Ultrasound (USG) or imaging plus blood tests (CBC, LFTs)</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="w-5 h-5 rounded-full bg-primary-600 text-white text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">3</span>
                <span>Treatment suitability review comparing laparoscopic vs open surgery</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="w-5 h-5 rounded-full bg-primary-600 text-white text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">4</span>
                <span>Anaesthesia fitness screening and planned OPD follow-up</span>
              </li>
            </ol>
            <div className="mt-5 pt-4 border-t border-gray-200 dark:border-gray-700 flex flex-wrap gap-3 text-sm font-semibold">
              <a href="#gallbladder-stone" className="text-primary-700 dark:text-primary-400 hover:underline">
                Gallbladder Surgery →
              </a>
              <a href="#hernia-repair" className="text-primary-700 dark:text-primary-400 hover:underline">
                Hernia Repair →
              </a>
              <a href="#appendix-surgery" className="text-primary-700 dark:text-primary-400 hover:underline">
                Appendix Surgery →
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Verified Laparoscopic Procedures */}
      <section className="py-12 md:py-16 px-4 sm:px-6 bg-gray-50 dark:bg-gray-950">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl mb-8 md:mb-10">
            <span className="section-tag">Verified Surgical Services</span>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mt-2 mb-3">
              Verified Laparoscopic Procedures at Gastro Clinic 27
            </h2>
            <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
              Following clinical confirmation, Gastro Clinic 27 offers three minimally invasive abdominal procedures—gallbladder stone surgery (cholecystectomy), hernia repair, and appendix surgery (appendectomy).
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {VERIFIED_PROCEDURES.map((proc) => (
              <article
                key={proc.id}
                id={proc.id}
                className="card p-6 flex flex-col justify-between bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 scroll-mt-24"
              >
                <div>
                  <span className="inline-block text-xs font-semibold px-2.5 py-1 rounded-full bg-primary-50 dark:bg-primary-950 text-primary-700 dark:text-primary-300 mb-3">
                    {proc.tag}
                  </span>
                  <h3 className="font-display text-xl font-bold text-gray-900 dark:text-white mb-3">
                    {proc.title}
                  </h3>
                  <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300 leading-relaxed mb-4">
                    {proc.summary}
                  </p>

                  <div className="space-y-3 mb-4 text-sm text-gray-600 dark:text-gray-300">
                    <div>
                      <p className="font-semibold text-gray-900 dark:text-white text-xs uppercase tracking-wider mb-1">
                        When Evaluated
                      </p>
                      <p className="leading-relaxed">{proc.whenEvaluated}</p>
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900 dark:text-white text-xs uppercase tracking-wider mb-1">
                        General Surgical Approach
                      </p>
                      <p className="leading-relaxed">{proc.howPerformed}</p>
                    </div>
                  </div>

                  <p className="text-xs font-semibold uppercase tracking-wider text-primary-700 dark:text-primary-400 mb-2">
                    Pre-Surgical Assessment Includes
                  </p>
                  <ul className="space-y-2 mb-4">
                    {proc.evaluationPoints.map((pt) => (
                      <li
                        key={pt}
                        className="flex items-start gap-2 text-sm text-gray-700 dark:text-gray-300"
                      >
                        <CheckCircle2 className="w-4 h-4 text-accent-600 shrink-0 mt-0.5" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>

                  <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed mb-5 p-3 rounded-lg bg-gray-50 dark:bg-gray-800/70">
                    {proc.recoveryNote}
                  </p>
                </div>

                <div className="pt-4 border-t border-gray-100 dark:border-gray-800 flex flex-wrap items-center justify-between gap-3">
                  <Link
                    to="/appointment#appointment-form"
                    className="btn-primary text-sm py-2 px-4 inline-flex items-center gap-1.5"
                  >
                    Book Consultation
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <Link
                    to={proc.serviceLink}
                    className="text-sm font-medium text-primary-700 dark:text-primary-400 hover:underline"
                  >
                    {proc.serviceLinkLabel}
                  </Link>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-8 p-5 rounded-xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="text-sm text-gray-600 dark:text-gray-300">
              <strong className="text-gray-900 dark:text-white">Diagnostic GI Endoscopy &amp; Colonoscopy Status:</strong>{' '}
              In-house GI endoscopy and colonoscopy procedures are currently marked{' '}
              <span className="font-semibold text-amber-700 dark:text-amber-400">Coming Soon</span>. Pre-procedure diagnostic guidance and external referral counseling are provided during OPD consultation.
            </div>
            <Link
              to="/services"
              className="text-sm font-semibold text-primary-700 dark:text-primary-400 hover:underline shrink-0 inline-flex items-center gap-1"
            >
              All Medical Services
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Section 4: Who Performs Laparoscopic Surgery */}
      <section className="py-12 md:py-16 px-4 sm:px-6 bg-white dark:bg-gray-900 border-y border-gray-100 dark:border-gray-800">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-4">
            <div className="overflow-hidden rounded-2xl border border-gray-200 dark:border-gray-800 bg-gray-100 dark:bg-gray-800 max-w-sm mx-auto">
              <img
                src="/images/dr-akash.webp"
                alt="Dr. Akash, Consultant Gastrointestinal and Advanced Laparoscopic Surgeon at Gastro Clinic 27"
                className="w-full h-auto object-cover"
                width="782"
                height="1024"
                loading="lazy"
                decoding="async"
              />
            </div>
          </div>
          <div className="lg:col-span-8">
            <span className="section-tag">Lead Laparoscopic Surgeon</span>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mt-2 mb-3">
              Who Performs Laparoscopic Surgery at Gastro Clinic 27?
            </h2>
            <p className="text-sm sm:text-base font-medium text-primary-700 dark:text-primary-400 mb-3">
              {doctorInfo.leadSurgeon} — Consultant Gastrointestinal &amp; Advanced Laparoscopic Surgeon ({doctorInfo.title})
            </p>
            <p className="text-gray-600 dark:text-gray-300 leading-relaxed mb-4">
              Laparoscopic and digestive surgical evaluations at Gastro Clinic 27 are led by{' '}
              <Link to="/doctor" className="text-primary-700 dark:text-primary-400 font-semibold hover:underline">
                Dr. Akash
              </Link>
              , who holds MBBS, MS (General Surgery), DNB, FMAS, FIAGES, and FALS qualifications and has practiced in the Shahjahanpur region since {doctorInfo.established} (with over 50,000 patients cared for across our five OPD centers).
            </p>
            <p className="text-gray-600 dark:text-gray-300 leading-relaxed mb-5">
              As a gastrointestinal and minimal-access surgeon, Dr. Akash evaluates both surgical conditions (gallbladder stones requiring cholecystectomy, inguinal/umbilical/incisional hernias, appendicitis, piles, and fissures) and medical digestive or liver complaints. Outpatient evaluations and report reviews are held at{' '}
              <Link to="/clinics#clinic-1" className="text-primary-700 dark:text-primary-400 font-medium hover:underline">Shahjahanpur (Mon–Sat, 2:00 PM – 6:00 PM)</Link>{' '}
              and weekly regional clinics in Shahabad, Tilhar, Nigohi, and Powayan.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
              <div className="p-3.5 rounded-xl bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 flex items-center gap-3">
                <ShieldCheck className="w-5 h-5 text-accent-600 shrink-0" />
                <span className="text-sm font-medium text-gray-800 dark:text-gray-200">
                  NMC Registered Medical Specialist
                </span>
              </div>
              <div className="p-3.5 rounded-xl bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 flex items-center gap-3">
                <FileText className="w-5 h-5 text-primary-600 shrink-0" />
                <span className="text-sm font-medium text-gray-800 dark:text-gray-200">
                  Member, Indian Medical Association (IMA)
                </span>
              </div>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link to="/doctor" className="btn-primary inline-flex items-center gap-2 text-sm sm:text-base">
                Consult Dr. Akash — Full Profile
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link to="/clinics" className="btn-outline inline-flex items-center gap-2 text-sm sm:text-base">
                <MapPin className="w-4 h-4" />
                View All 5 OPD Clinics
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Section 5: What Patients Should Know Before & After Surgery */}
      <section className="py-12 md:py-16 px-4 sm:px-6 bg-gray-50 dark:bg-gray-950">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl mb-8">
            <span className="section-tag">Patient Guidance</span>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mt-2 mb-3">
              Pre-Operative Assessment, Surgical Decisions &amp; Recovery Guidance
            </h2>
            <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
              Surgical plans vary by anatomy, prior scars, inflammation severity, and medical fitness. Your surgeon explains why a specific approach is advised, what tests confirm the diagnosis, and which warning signs warrant urgent follow-up.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {PATIENT_GUIDANCE_CARDS.map((item) => (
              <div
                key={item.title}
                className="card p-6 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800"
              >
                <h3 className="font-display text-lg font-bold text-gray-900 dark:text-white mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed mb-3">
                  {item.summary}
                </p>
                <ul className="space-y-2">
                  {item.points.map((pt) => (
                    <li
                      key={pt}
                      className="flex items-start gap-2 text-sm text-gray-700 dark:text-gray-300"
                    >
                      <CheckCircle2 className="w-4 h-4 text-accent-600 shrink-0 mt-0.5" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Scope Distinction & External Public Medical References */}
          <div className="mt-8 card p-6 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div>
              <h3 className="font-display text-lg font-bold text-gray-900 dark:text-white mb-2">
                Clinic Care vs. General Medical Education
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
                This page distinguishes general patient education from individualized medical care. At Gastro Clinic 27,{' '}
                <Link to="/doctor" className="text-primary-700 dark:text-primary-400 font-medium hover:underline">Dr. Akash</Link>{' '}
                provides outpatient consultations and surgical evaluation for gallbladder stones, hernias, and appendicitis across 5 OPD centers, while in-house GI Endoscopy &amp; Colonoscopy remain Coming Soon. Online explanations are informational only and do not diagnose individual conditions; see our{' '}
                <Link to="/disclaimer" className="text-primary-700 dark:text-primary-400 font-medium hover:underline">Medical Disclaimer</Link>.
              </p>
            </div>
            <div>
              <h3 className="font-display text-lg font-bold text-gray-900 dark:text-white mb-2">
                Independent Medical Education References
              </h3>
              <ul className="space-y-1.5 text-sm text-primary-700 dark:text-primary-400">
                <li>
                  <a href="https://www.niddk.nih.gov/health-information/digestive-diseases/gallstones" target="_blank" rel="noopener noreferrer" className="hover:underline">
                    NIDDK (NIH): Gallstones Overview &amp; Treatment →
                  </a>
                </li>
                <li>
                  <a href="https://www.nhs.uk/conditions/gallbladder-removal/" target="_blank" rel="noopener noreferrer" className="hover:underline">
                    NHS: Gallbladder Removal (Laparoscopic Cholecystectomy) →
                  </a>
                </li>
                <li>
                  <a href="https://www.niddk.nih.gov/health-information/digestive-diseases/inguinal-hernia" target="_blank" rel="noopener noreferrer" className="hover:underline">
                    NIDDK (NIH): Inguinal Hernia &amp; MedlinePlus Hernia Guide →
                  </a>{' '}
                  ·{' '}
                  <a href="https://medlineplus.gov/hernia.html" target="_blank" rel="noopener noreferrer" className="hover:underline">
                    MedlinePlus (NLM) →
                  </a>
                </li>
                <li>
                  <a href="https://www.niddk.nih.gov/health-information/digestive-diseases/appendicitis" target="_blank" rel="noopener noreferrer" className="hover:underline">
                    NIDDK (NIH): Appendicitis Symptoms &amp; Urgent Care →
                  </a>
                </li>
              </ul>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">
                Listed solely as independent public medical reading; no institutional affiliation or endorsement is implied.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 6: Frequently Asked Questions */}
      <section className="py-12 md:py-16 px-4 sm:px-6 bg-white dark:bg-gray-900 border-t border-gray-100 dark:border-gray-800">
        <div className="max-w-4xl mx-auto">
          <div className="mb-8">
            <span className="section-tag">Patient FAQs</span>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mt-2 mb-3">
              Frequently Asked Questions About Laparoscopic Surgery
            </h2>
            <p className="text-gray-600 dark:text-gray-300">
              Concise, direct answers on keyhole surgery, gallbladder stones, hernia repair, appendicitis, and OPD consultation in Shahjahanpur.
            </p>
          </div>

          <div className="space-y-4">
            {LAPAROSCOPIC_FAQS.map((faq) => (
              <div
                key={faq.q}
                className="card p-5 sm:p-6 bg-gray-50 dark:bg-gray-800/60 border border-gray-200 dark:border-gray-700"
              >
                <h3 className="font-display text-base sm:text-lg font-bold text-gray-900 dark:text-white mb-2">
                  {faq.q}
                </h3>
                <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300 leading-relaxed">
                  {faq.a}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 7: Appointment & Helpline CTA */}
      <section className="py-12 md:py-16 px-4 sm:px-6 bg-primary-950 text-white">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-2xl">
            <h2 className="font-display text-2xl sm:text-3xl font-bold mb-3">
              Consult a Laparoscopic Surgeon in Shahjahanpur
            </h2>
            <p className="text-primary-100 leading-relaxed mb-4">
              Consult Dr. Akash in person at our Shahjahanpur main clinic ({mainClinic.timing}) or weekly OPDs in Nigohi, Shahabad, Tilhar, and Powayan for surgical evaluation and ultrasound review.
            </p>
            <div className="flex flex-wrap items-center gap-4 text-sm text-primary-200">
              <span className="inline-flex items-center gap-1.5">
                <Clock className="w-4 h-4 text-accent-400" />
                {mainClinic.area}: {mainClinic.timing}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-accent-400" />
                5 Clinics in Shahjahanpur District
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              to="/appointment#appointment-form"
              className="btn-primary bg-accent-500 hover:bg-accent-600 text-white border-0 inline-flex items-center gap-2"
            >
              <Calendar className="w-4 h-4" />
              Book Appointment Online
            </Link>
            <Link
              to="/contact"
              className="px-5 py-3 rounded-xl border border-white/30 text-white font-semibold hover:bg-white/10 transition-colors inline-flex items-center gap-2"
            >
              Contact &amp; Helplines
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
