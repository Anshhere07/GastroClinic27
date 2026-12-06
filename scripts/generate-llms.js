import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  doctorInfo,
  clinicMilestones,
  clinicCredentials,
  clinicAchievements,
  clinics,
  clinicTimeSlots,
  services,
  testimonials,
  faqs,
} from '../src/data/index.js';
import { LAPAROSCOPIC_FAQS } from '../src/seo/routeMeta.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PUBLIC_DIR = path.resolve(__dirname, '../public');

export const SITE_URL = 'https://www.gastroclinic27.com';

const SERVICE_SLUGS = {
  1: 'endoscopy',
  2: 'laparoscopic-surgery',
  3: 'gallbladder-stone',
  4: 'piles-and-fissure',
  5: 'ibs-and-colitis',
  6: 'liver-and-pancreas',
  7: 'hernia-surgery',
};

const CLINIC_DAYS = {
  1: 'Monday to Saturday',
  2: 'Fridays only',
  3: 'Tuesdays only',
  4: 'Thursdays only',
  5: 'Sundays only',
};

function buildLlmsIndex() {
  return `# Gastro Clinic 27

> Specialist gastroenterology, laparoscopic surgery, and digestive healthcare network across 5 clinic locations in the Shahjahanpur region, Uttar Pradesh, India (established ${doctorInfo.established}, ${doctorInfo.stats.patients.toLocaleString()}+ patients treated).

Gastro Clinic 27 is a React + Vite website statically pre-rendered across all 12 routes at build time with embedded JSON-LD structured data, complemented by clean Markdown mirrors (\`.md\`) and a single-file full reference (\`/llms-full.txt\`) at the site root for AI agents, search systems, and developer tools.

- Canonical Site: ${SITE_URL}/
- Helpline / WhatsApp: ${doctorInfo.phone}
- Email: ${doctorInfo.email}
- Lead Surgeon: ${doctorInfo.leadSurgeon} (${doctorInfo.title}, NMC Registered, IMA Member)

## Core Pages

- [Home](${SITE_URL}/index.html.md): Clinic overview, core specialties, quick appointment request form, patient education resources, and regional helpline ([HTML](${SITE_URL}/)).
- [Doctor Profile — Dr. Akash](${SITE_URL}/doctor.md): Verified qualifications (MBBS, MS, DNB, FMAS, FIAGES, FALS), NMC registration, clinical focus areas, and 5-branch OPD schedule ([HTML](${SITE_URL}/doctor)).
- [Specialist Services](${SITE_URL}/services.md): Detailed scope of gastroenterology and digestive care, laparoscopic surgery overview, proctology (piles/fissure/fistula), IBS/colitis, liver/pancreas care, and diagnostic GI endoscopy status (Coming Soon) ([HTML](${SITE_URL}/services)).
- [Laparoscopic Surgery in Shahjahanpur](${SITE_URL}/laparoscopic-surgery.md): Dedicated guide to minimally invasive gallbladder, hernia, and appendix surgery led by Dr. Akash ([HTML](${SITE_URL}/laparoscopic-surgery)).
- [Clinics & OPD Schedule](${SITE_URL}/clinics.md): Regional clinic areas, direct phone numbers, OPD timings, facilities, and map links across Shahjahanpur, Nigohi, Shahabad, Tilhar, and Powayan ([HTML](${SITE_URL}/clinics)).
- [Book an Appointment](${SITE_URL}/appointment.md): Clinic-specific OPD day validation, available consultation time slots, and Web3Forms booking payload structure ([HTML](${SITE_URL}/appointment)).
- [About Gastro Clinic 27](${SITE_URL}/about.md): Founding story since 2019, clinic milestones, Lead Surgeon Dr. Akash & NMC/IMA credentials, and regional recognition awards ([HTML](${SITE_URL}/about)).
- [Patient Testimonials](${SITE_URL}/testimonials.md): Patient recovery reviews mapped to services and clinic locations ([HTML](${SITE_URL}/testimonials)).
- [Contact & FAQs](${SITE_URL}/contact.md): Helpline channels, contact form details, and ${faqs.length} frequently asked patient questions ([HTML](${SITE_URL}/contact)).

## Complete Context & Reference

- [Full Knowledge Base (llms-full.txt)](${SITE_URL}/llms-full.txt): Single-request Markdown bundle containing all clinic data, doctor profile, services, OPD schedules, FAQs, codebase architecture, route registry, and API/environment references.
- [XML Sitemap](${SITE_URL}/sitemap.xml): Canonical list of all 12 public HTML routes.
- [Robots Policy](${SITE_URL}/robots.txt): Crawler directives and sitemap location.

## Developer & Codebase Reference

- **Framework & Build:** React 18.2, Vite 5, Tailwind CSS 3, React Router v6, Framer Motion, Lucide React.
- **Routing, SEO & Pre-Rendering:** \`src/App.jsx\` defines routes and client metadata synchronization; \`src/seo/routeMeta.js\` serves as the single source of truth for page titles, descriptions, \`LAPAROSCOPIC_FAQS\`, and JSON-LD; \`src/entry-server.jsx\` and \`scripts/prerender.js\` statically pre-render all 12 routes into \`dist/\`.
- **Central Data Source:** \`src/data/index.js\` exports \`doctorInfo\`, \`clinics\`, \`clinicTimeSlots\`, \`services\`, \`testimonials\`, \`faqs\`, \`clinicMilestones\`, \`clinicCredentials\`, and \`clinicAchievements\`.
- **Integrations & Env Vars:** Web3Forms (\`VITE_WEB3FORMS_KEY\` via \`src/lib/config.js\`) for appointment/contact forms; OpenRouter (\`VITE_OPENROUTER_API_KEY\` in \`src/components/DrVayuGuide.jsx\`) for the Dr. Vayu AI assistant.
- **Build Automation:** \`npm run build\` runs \`scripts/generate-sitemap.js\` and \`scripts/generate-llms.js\` via \`prebuild\`, builds client + SSR Vite bundles, and runs \`scripts/prerender.js\`.

## Optional

- [Privacy Policy](${SITE_URL}/privacy.md): Patient data handling, Web3Forms HTTPS transmission, and localStorage dark-mode preference ([HTML](${SITE_URL}/privacy)).
- [Terms of Service](${SITE_URL}/terms.md): Appointment confirmation policy, non-emergency notice, and governing law ([HTML](${SITE_URL}/terms)).
- [Medical Disclaimer](${SITE_URL}/disclaimer.md): Informational-use disclaimer, no online doctor-patient relationship, and emergency guidance ([HTML](${SITE_URL}/disclaimer)).
`;
}

function buildClinicsMarkdown() {
  return clinics
    .map((c) => {
      const slots = clinicTimeSlots[String(c.id)] || [];
      return `### ${c.id}. ${c.name}
- **Anchor:** \`${SITE_URL}/clinics#clinic-${c.id}\`
- **Area:** ${c.area}
- **Address:** ${c.address}
- **Phone:** ${c.phone}
- **OPD Timing:** ${c.timing} (${CLINIC_DAYS[c.id]})
- **Available Booking Slots:** ${slots.join(', ')}
- **Facilities:** ${c.facilities.join(', ')}
- **Google Maps:** ${c.mapUrl}
- **Direct Booking Link:** ${SITE_URL}/appointment?clinic=${c.id}#appointment-form`;
    })
    .join('\n\n');
}

function buildServicesMarkdown() {
  return services
    .map((s) => {
      const slug = SERVICE_SLUGS[s.id] || `service-${s.id}`;
      const guideLine = s.id === 2 ? `\n- **Dedicated Hub Page:** ${SITE_URL}/laparoscopic-surgery` : '';
      return `### ${s.id}. ${s.title}
- **Canonical Anchor:** \`${SITE_URL}/services#${slug}\`${guideLine}
- **Description:** ${s.description}
- **Key Features:** ${s.features.join(', ')}`;
    })
    .join('\n\n');
}

function buildPageMarkdownFiles() {
  return {
    'index.html.md': `# Gastro Clinic 27 — Expert Digestive Care in Shahjahanpur

> ${doctorInfo.shortBio}

- **Canonical URL:** ${SITE_URL}/
- **Established:** ${doctorInfo.established} (${doctorInfo.experience}+ years of service)
- **Patients Treated:** ${doctorInfo.stats.patients.toLocaleString()}+
- **Clinic Locations:** ${doctorInfo.stats.clinics} across Shahjahanpur district, Uttar Pradesh
- **Helpline / WhatsApp:** ${doctorInfo.phone}
- **Email:** ${doctorInfo.email}
- **Tagline:** "${doctorInfo.tagline}" (${doctorInfo.taglineHindi})

## Overview

${doctorInfo.bio}

## Core Specialties

${doctorInfo.specialties.map((s) => `- ${s}`).join('\n')}

## Quick Navigation

- [Doctor Profile (Dr. Akash)](${SITE_URL}/doctor.md)
- [All 5 Clinics & OPD Timings](${SITE_URL}/clinics.md)
- [Medical Services](${SITE_URL}/services.md)
- [Laparoscopic Surgery](${SITE_URL}/laparoscopic-surgery.md)
- [Book an Appointment](${SITE_URL}/appointment.md)
- [Contact & FAQs](${SITE_URL}/contact.md)
`,

    'about.md': `# About Gastro Clinic 27

> Overview of Gastro Clinic 27, founded in ${doctorInfo.established} in Shahjahanpur, Uttar Pradesh, delivering specialist gastroenterology and laparoscopic surgery at accessible rates.

- **Canonical URL:** ${SITE_URL}/about

## Our Story

${doctorInfo.bio}

## Associated Doctors' Credentials

${clinicCredentials.map((c) => `- ${c}`).join('\n')}

## Clinic Achievements

${clinicAchievements.map((a) => `- **${a.title}** (${a.year}) — ${a.org}`).join('\n')}

## Growth Milestones

${clinicMilestones.map((m) => `- **${m.year} — ${m.title}** (${m.institution}): ${m.desc}`).join('\n')}
`,

    'doctor.md': `# Dr. Akash — Consultant Gastrointestinal & Advanced Laparoscopic Surgeon

> Consult Dr. Akash (MBBS, MS, DNB, FMAS, FIAGES, FALS), NMC-registered specialist gastro and laparoscopic surgeon at Gastro Clinic 27 across 5 clinics in Shahjahanpur region.

- **Canonical URL:** ${SITE_URL}/doctor
- **Credentials:** MBBS · MS (General Surgery) · DNB · FMAS · FIAGES · FALS
- **Registration & Membership:** National Medical Commission (NMC) Registered · Member, Indian Medical Association (IMA)
- **Clinical Service:** ${doctorInfo.experience}+ years (since ${doctorInfo.established}) · ${doctorInfo.stats.patients.toLocaleString()}+ patients treated
- **Helpline:** ${doctorInfo.phone}

## Verified Qualifications & Fellowships

- **MBBS:** Bachelor of Medicine & Bachelor of Surgery
- **MS:** Master of Surgery (General Surgery) — Government Medical College
- **DNB:** Diplomate of National Board (General Surgery) — National Board of Examinations (NBE), India
- **FMAS:** Fellowship in Minimal Access Surgery
- **FIAGES:** Fellow of Indian Association of Gastrointestinal Endo Surgeons
- **FALS:** Fellowship in Advanced Laparoscopic Surgery — Indian Association of Gastrointestinal Endo Surgeons (IAGES)
- **NMC:** National Medical Commission Registered Medical Practitioner

## Clinical Focus Areas

- [Laparoscopic Gallbladder Surgery](${SITE_URL}/laparoscopic-surgery#gallbladder-stone): Minimally invasive laparoscopic cholecystectomy evaluated for gallstones when clinically indicated.
- [Laparoscopic Hernia & Appendix Surgery](${SITE_URL}/laparoscopic-surgery#hernia-repair): Keyhole mesh repair for inguinal, umbilical, and incisional hernias and laparoscopic appendectomy.
- [Piles, Fissure & Fistula Treatment](${SITE_URL}/services#piles-and-fissure): Anorectal evaluation using dietary guidance, medication, rubber band ligation, or surgical repair when indicated.
- [IBS & Chronic Digestive Disorder Management](${SITE_URL}/services#ibs-and-colitis): Evidence-based care for IBS, ulcerative colitis, Crohn's disease, constipation, and acid peptic disorders.
- [Liver, Gallbladder & Pancreatic Care](${SITE_URL}/services#liver-and-pancreas): Clinical evaluation and treatment for fatty liver, jaundice, hepatitis, and pancreatitis.
- [Diagnostic Endoscopy Guidance & Referral](${SITE_URL}/services#endoscopy): Clinical evaluation and external referral guidance for upper GI endoscopy and colonoscopy (on-site endoscopy is upcoming).

## Consultation Schedule Across 5 Clinics

${clinics.map((c) => `- **${c.area}:** ${c.timing} · Phone: ${c.phone} · [Book](${SITE_URL}/appointment?clinic=${c.id}#appointment-form)`).join('\n')}
`,

    'clinics.md': `# Gastro Clinic 27 — Clinics & OPD Schedule

> Find Gastro Clinic 27 OPD timings, phone numbers, facilities, and map links across 5 locations in Shahjahanpur district, Uttar Pradesh.

- **Canonical URL:** ${SITE_URL}/clinics
- **Central Helpline:** ${doctorInfo.phone}

## Clinic Locations

${buildClinicsMarkdown()}
`,

    'services.md': `# Specialist Digestive & Laparoscopic Services

> Comprehensive, evidence-based gastroenterology and laparoscopic surgical care at Gastro Clinic 27.

- **Canonical URL:** ${SITE_URL}/services

## Services & Procedure Anchors

${buildServicesMarkdown()}
`,

    'laparoscopic-surgery.md': `# Laparoscopic Surgery in Shahjahanpur — Gastro Clinic 27

> Minimally invasive (keyhole) laparoscopic surgery for gallbladder stones, abdominal wall hernias, and appendicitis led by ${doctorInfo.leadSurgeon}.

- **Canonical URL:** ${SITE_URL}/laparoscopic-surgery
- **Lead Surgeon & Clinical Reviewer:** ${doctorInfo.leadSurgeon} (${doctorInfo.title}, NMC Registered, IMA Member)
- **Doctor Profile:** ${SITE_URL}/doctor
- **OPD Centers:** Shahjahanpur, Nigohi, Shahabad, Tilhar, and Powayan (${SITE_URL}/clinics)

## Verified Laparoscopic Procedures

### 1. Laparoscopic Cholecystectomy (Gallbladder Stone Surgery)
- **Anchor:** \`${SITE_URL}/laparoscopic-surgery#gallbladder-stone\`
- **Indication & Evaluation:** Advised when gallstones cause symptomatic biliary colic or gallbladder inflammation (silent asymptomatic stones do not automatically require surgery). Evaluated via abdominal ultrasonography (USG), liver function tests (LFTs), and anaesthetic fitness; bile flows directly from liver to intestine after removal.

### 2. Laparoscopic Hernia Repair
- **Anchor:** \`${SITE_URL}/laparoscopic-surgery#hernia-repair\`
- **Indication & Evaluation:** Adult abdominal wall hernias (inguinal, umbilical, incisional) do not heal without surgical evaluation. Discusses laparoscopic mesh repair versus open repair based on defect size, reducibility, and safety, with urgent review for any firm, painful, non-reducible bulge.

### 3. Laparoscopic Appendectomy (Appendix Surgery)
- **Anchor:** \`${SITE_URL}/laparoscopic-surgery#appendix-surgery\`
- **Indication & Evaluation:** Urgent clinical evaluation, blood counts (CBC), and imaging for right lower quadrant pain, fever, nausea, or vomiting, with individualized surgical planning including open conversion if clinically safer.

## Patient Preparation & Surgical Limitations
- Performed normally under general anaesthesia; temporary abdominal bloating or mild shoulder-tip ache from CO2 gas may occur briefly early post-op.
- Surgical suitability depends on in-person evaluation; prior abdominal scars, severe inflammation, or medical risk factors may require open surgery.
- Recovery duration and observation stay vary per patient. Contact the surgical team promptly for worsening pain, persistent fever, vomiting, jaundice, or incision redness.

## Clinical Scope vs. Medical Education References
- **Clinic Services Provided:** Outpatient consultations and surgical care led by Dr. Akash (cholecystectomy, hernia repair, appendectomy, proctology, IBS/liver OPD care) across Shahjahanpur district; online education does not substitute for individual medical evaluation.
- **Public Medical References (Non-Affiliated):**
  - NIDDK (NIH) Gallstones: https://www.niddk.nih.gov/health-information/digestive-diseases/gallstones
  - NHS Gallbladder Removal: https://www.nhs.uk/conditions/gallbladder-removal/
  - NIDDK (NIH) Inguinal Hernia: https://www.niddk.nih.gov/health-information/digestive-diseases/inguinal-hernia
  - MedlinePlus (NLM) Hernia: https://medlineplus.gov/hernia.html
  - NIDDK (NIH) Appendicitis: https://www.niddk.nih.gov/health-information/digestive-diseases/appendicitis

## Frequently Asked Questions

${LAPAROSCOPIC_FAQS.map((f, idx) => `### ${idx + 1}. ${f.q}\n${f.a}`).join('\n\n')}

## GI Endoscopy Note

- Diagnostic GI Endoscopy & Colonoscopy procedures are marked **Coming Soon**; diagnostic guidance and referral counseling remain available in OPD.
`,

    'appointment.md': `# Book an Appointment — Gastro Clinic 27

> Online appointment request workflow for Gastro Clinic 27's 5 regional clinics in Shahjahanpur district.

- **Canonical URL:** ${SITE_URL}/appointment
- **Form Anchor:** ${SITE_URL}/appointment#appointment-form
- **Submission Backend:** Web3Forms (\`POST https://api.web3forms.com/submit\`, requires \`VITE_WEB3FORMS_KEY\`)
- **Confirmation SLA:** Requests are confirmed via SMS or WhatsApp within 30 minutes during working hours (Mon–Sat, 10 AM – 6 PM).

## Validated Form Fields

- \`type\`: Consultation type (\`In-Person\`)
- \`name\`: Patient full name (required)
- \`mobile\`: 10-digit Indian mobile number matching \`/^[6-9]\\d{9}$/\` (required)
- \`age\`: Numeric age \`1–120\` (required)
- \`gender\`: Selected gender (required)
- \`clinic\`: Clinic ID \`1–5\` (required; supports \`?clinic=<id>\` query parameter)
- \`date\`: Preferred date within next 90 days, validated against clinic OPD days (required)
- \`time\`: Preferred slot from \`clinicTimeSlots[clinic]\` (required)
- \`symptoms\`: Optional symptoms/reason description

## Clinic OPD Day Rules & Time Slots

${clinics
  .map((c) => `- **Clinic ${c.id} — ${c.area}** (${CLINIC_DAYS[c.id]}): ${(clinicTimeSlots[String(c.id)] || []).join(', ')}`)
  .join('\n')}
`,

    'testimonials.md': `# Patient Reviews & Testimonials — Gastro Clinic 27

> Verified patient recovery stories from patients treated for gallbladder surgery, piles, hernia, liver care, and IBS at Gastro Clinic 27.

- **Canonical URL:** ${SITE_URL}/testimonials
- **Summary Stats:** 4.9 / 5 Average Rating · 98% Would Recommend · ${doctorInfo.stats.patients.toLocaleString()}+ Patients Treated

## Patient Reviews

${testimonials
  .map(
    (t) => `### ${t.name} (${t.age ? `Age ${t.age}, ` : ''}${t.location}) — ${t.rating}/5 ★
- **Service:** ${t.service}
- **Date:** ${t.date}
- **Review:** "${t.review}"`
  )
  .join('\n\n')}
`,

    'contact.md': `# Contact Gastro Clinic 27 & Frequently Asked Questions

> Reach Gastro Clinic 27 via phone, email, WhatsApp, or visit any of the 5 regional clinics in Shahjahanpur district.

- **Canonical URL:** ${SITE_URL}/contact
- **Phone / Helpline:** ${doctorInfo.phone} (Mon–Sat, 10 AM – 6 PM)
- **Email:** ${doctorInfo.email}
- **WhatsApp:** https://wa.me/${doctorInfo.whatsapp}
- **Primary Location:** ${doctorInfo.location}
- **Contact Form Endpoint:** \`POST https://api.web3forms.com/submit\` (requires \`VITE_WEB3FORMS_KEY\`)

## Frequently Asked Questions

${faqs.map((f, idx) => `### ${idx + 1}. ${f.q}\n${f.a}`).join('\n\n')}
`,

    'privacy.md': `# Privacy Policy — Gastro Clinic 27

> Privacy policy governing patient contact details, health information, Web3Forms HTTPS submissions, and browser storage on Gastro Clinic 27.

- **Canonical URL:** ${SITE_URL}/privacy
- **Last Updated:** June 2026
- **Privacy Contact:** ${doctorInfo.email} | ${doctorInfo.phone}

## Summary

- **Information Collected:** Voluntary form fields (name, mobile number, age, gender, symptoms/conditions). No financial or payment data is collected on the site.
- **Usage:** Solely to confirm/manage appointments, contact patients via phone/WhatsApp/SMS, and answer inquiries. Data is never sold or rented.
- **Processing & Storage:** Form submissions are transmitted over HTTPS via Web3Forms.
- **Cookies / Storage:** Uses browser \`localStorage\` (\`darkMode\`) for theme preference only; no tracking or advertising cookies.
`,

    'terms.md': `# Terms of Service — Gastro Clinic 27

> Terms governing website use, online appointment requests, non-emergency notice, and jurisdiction for Gastro Clinic 27.

- **Canonical URL:** ${SITE_URL}/terms
- **Last Updated:** June 2026
- **Contact:** ${doctorInfo.email} | ${doctorInfo.phone}

## Summary

- **Appointment Requests:** Online submissions are appointment requests confirmed by SMS/WhatsApp within 30 minutes during working hours (Mon–Sat, 10 AM – 6 PM).
- **Not an Emergency Service:** For medical emergencies, call emergency services or visit the nearest hospital immediately; urgent gastro helpline: ${doctorInfo.phone}.
- **Governing Law:** Republic of India; jurisdiction in courts of Shahjahanpur, Uttar Pradesh.
`,

    'disclaimer.md': `# Medical Disclaimer — Gastro Clinic 27

> Important medical disclaimer clarifying informational scope, absence of an online doctor-patient relationship, and emergency guidance.

- **Canonical URL:** ${SITE_URL}/disclaimer
- **Medical Query Helpline:** ${doctorInfo.phone}

## Summary

- Website content and AI assistant guidance are for general informational purposes only and do not constitute medical advice, diagnosis, or treatment.
- Submitting a form or browsing the site does not create a doctor-patient relationship; that relationship begins only after an in-person consultation.
- All associated doctors are registered with the National Medical Commission (NMC).
- Do not use the contact form for medical emergencies or urgent clinical advice.
`,
  };
}

function buildLlmsFull() {
  const pageFiles = buildPageMarkdownFiles();
  return `# Gastro Clinic 27 — Full Context & Developer Reference

> Complete AI-ready reference for Gastro Clinic 27 (${SITE_URL}/): clinical directory, lead surgeon profile, all 5 branches, 7 specialist services, appointment rules, FAQs, testimonials, and full React/Vite codebase architecture.

---

## 1. Organization & Clinical Identity

- **Name:** ${doctorInfo.name} (Legal Entity: GASTRO CLINIC 27 PRIVATE LIMITED)
- **Canonical URL:** ${SITE_URL}/
- **Established:** ${doctorInfo.established} (${doctorInfo.experience}+ years)
- **Primary Location:** ${doctorInfo.location}
- **Helpline / WhatsApp:** ${doctorInfo.phone} / https://wa.me/${doctorInfo.whatsapp}
- **Email:** ${doctorInfo.email}
- **Tagline:** "${doctorInfo.tagline}" (${doctorInfo.taglineHindi})
- **Lead Surgeon:** Dr. Akash — MBBS, MS (General Surgery), DNB, FMAS, FIAGES, FALS (NMC Registered, IMA Member)
- **AI Assistant Mascot:** ${doctorInfo.mascot} (informational chatbot only; not a real doctor)
- **Scale:** ${doctorInfo.stats.patients.toLocaleString()}+ patients treated across ${doctorInfo.stats.clinics} clinics

---

## 2. Specialist Medical Services (${SITE_URL}/services)

${buildServicesMarkdown()}

### Laparoscopic Surgery Dedicated Hub (${SITE_URL}/laparoscopic-surgery)

${pageFiles['laparoscopic-surgery.md']}

---

## 3. Clinic Locations, Timings & Booking Slots (${SITE_URL}/clinics)

${buildClinicsMarkdown()}

---

## 4. Doctor Profile & Credentials (${SITE_URL}/doctor)

${pageFiles['doctor.md']}

---

## 5. Team Credentials, Achievements & Milestones (${SITE_URL}/about)

### Credentials
${clinicCredentials.map((c) => `- ${c}`).join('\n')}

### Achievements
${clinicAchievements.map((a) => `- **${a.title}** (${a.year}) — ${a.org}`).join('\n')}

### Milestones
${clinicMilestones.map((m) => `- **${m.year} — ${m.title}** (${m.institution}): ${m.desc}`).join('\n')}

---

## 6. Appointment Booking Rules (${SITE_URL}/appointment)

${pageFiles['appointment.md'].split('## Validated Form Fields')[1].trim()}

---

## 7. Frequently Asked Questions (${SITE_URL}/contact)

${faqs.map((f, idx) => `**Q${idx + 1}: ${f.q}**\n${f.a}`).join('\n\n')}

---

## 8. Patient Testimonials (${SITE_URL}/testimonials)

${testimonials.map((t) => `- **${t.name}** (${t.age ? `Age ${t.age}, ` : ''}${t.location}, ${t.date}, ${t.rating}/5 ★, *${t.service}*): "${t.review}"`).join('\n')}

---

## 9. Developer & Codebase Architecture (For Coding Assistants)

### Tech Stack
- **Runtime / Bundler:** React 18.2.0, Vite 5.x (\`"type": "module"\`), Tailwind CSS 3.3.5 (\`darkMode: 'class'\`)
- **Routing & UI:** \`react-router-dom\` 6.20.0, \`framer-motion\` 10.16.4, \`lucide-react\` 0.294.0

### Route Registry (\`src/App.jsx\`)
| Path | Lazy Component | Schema Type | Markdown Mirror |
|---|---|---|---|
| \`/\` | \`HomePage\` | \`WebPage\` | \`/index.html.md\` |
| \`/home\` | \`Navigate -> /\` | — | \`/index.html.md\` |
| \`/about\` | \`AboutPage\` | \`AboutPage\` | \`/about.md\` |
| \`/doctor\` | \`DoctorPage\` | \`MedicalWebPage\` | \`/doctor.md\` |
| \`/clinics\` | \`ClinicsPage\` | \`MedicalWebPage\` | \`/clinics.md\` |
| \`/services\` | \`ServicesPage\` | \`MedicalWebPage\` | \`/services.md\` |
| \`/laparoscopic-surgery\` | \`LaparoscopicSurgeryPage\` | \`MedicalWebPage\` | \`/laparoscopic-surgery.md\` |
| \`/appointment\` | \`AppointmentPage\` | \`MedicalWebPage\` | \`/appointment.md\` |
| \`/testimonials\` | \`TestimonialsPage\` | \`WebPage\` | \`/testimonials.md\` |
| \`/contact\` | \`ContactPage\` | \`ContactPage\` | \`/contact.md\` |
| \`/privacy\` | \`PrivacyPage\` | \`WebPage\` | \`/privacy.md\` |
| \`/terms\` | \`TermsPage\` | \`WebPage\` | \`/terms.md\` |
| \`/disclaimer\` | \`DisclaimerPage\` | \`MedicalWebPage\` | \`/disclaimer.md\` |

### Key Source Modules
- \`src/App.jsx\`: \`BrowserRouter\`, \`AppShell\`, \`UrlNormalizer\`, \`ScrollToTop\`, \`TitleUpdater\`, \`AnimatedRoutes\`.
- \`src/seo/routeMeta.js\`: Centralized \`SITE_URL\`, \`PAGE_METADATA\`, \`LAPAROSCOPIC_FAQS\`, \`PAGE_SCHEMA_CONFIG\`, and \`getRouteStructuredData\`.
- \`src/entry-server.jsx\` & \`scripts/prerender.js\`: Build-time static HTML pre-rendering across all 12 routes into \`dist/\`.
- \`src/data/index.js\`: Single source of truth for \`doctorInfo\`, \`clinics\`, \`clinicTimeSlots\`, \`services\`, \`testimonials\`, \`faqs\`, \`clinicMilestones\`, \`clinicCredentials\`, \`clinicAchievements\`.
- \`src/lib/config.js\`: Exports \`WEB3FORMS_KEY\` from \`import.meta.env.VITE_WEB3FORMS_KEY\`.
- \`src/hooks/useDarkMode.js\`: Hydration-safe theme hook persisting \`dark\` class and \`localStorage.darkMode\`.
- \`src/components/Navbar.jsx\`: Top OPD banner + sticky navigation (7 links: Home, About, Doctor, Clinics, Services, Testimonials, Contact) + dark mode toggle + mobile drawer.
- \`src/components/Footer.jsx\`: Clinic quick links, service links (including \`/laparoscopic-surgery\`), helpline/email, social links, legal links.
- \`src/components/DrVayuGuide.jsx\`: Floating AI chat assistant calling OpenRouter \`https://openrouter.ai/api/v1/chat/completions\` with failover across free models using \`VITE_OPENROUTER_API_KEY\`.
- \`src/components/WhatsAppButton.jsx\`: Fixed WhatsApp quick-chat button targeting \`https://wa.me/${doctorInfo.whatsapp}\`.

### Environment Variables & Scripts
- \`VITE_WEB3FORMS_KEY\`: Web3Forms access key used by \`HomePage\`, \`AppointmentPage\`, and \`ContactPage\`.
- \`VITE_OPENROUTER_API_KEY\`: OpenRouter API key used by \`DrVayuGuide\`.
- \`npm run dev\`: Start Vite development server.
- \`npm run prebuild\`: Runs \`scripts/generate-sitemap.js\` and \`scripts/generate-llms.js\`.
- \`npm run build\`: Generates \`public/sitemap.xml\`, \`public/llms.txt\`, \`public/llms-full.txt\`, \`public/*.md\`, builds client + SSR bundles, and statically pre-renders all 12 routes in \`dist/\`.

### Hosting & SEO Configuration
- \`vercel.json\`: Vite framework preset, \`dist\` output, \`cleanUrls: true\`, \`trailingSlash: false\`, SPA fallback rewrite (\`/(.*) -> /index.html\`), static asset cache headers, and UTF-8 headers for \`/llms.txt\`, \`/llms-full.txt\`, and \`/*.md\`.
- \`index.html\`: Base metadata, Google Fonts (\`DM Sans\`, \`Playfair Display\`), \`MedicalOrganization\` & 5 \`MedicalClinic\` JSON-LD entities, and \`<link rel="alternate" type="text/plain" title="LLMs.txt" href="/llms.txt" />\`.

---

## 10. Legal Summaries

### Privacy Policy (${SITE_URL}/privacy)
${pageFiles['privacy.md'].split('## Summary')[1].trim()}

### Terms of Service (${SITE_URL}/terms)
${pageFiles['terms.md'].split('## Summary')[1].trim()}

### Medical Disclaimer (${SITE_URL}/disclaimer)
${pageFiles['disclaimer.md'].split('## Summary')[1].trim()}
`;
}

export function generateLlmsFiles() {
  const outputs = [];

  const llmsTxtPath = path.join(PUBLIC_DIR, 'llms.txt');
  fs.writeFileSync(llmsTxtPath, buildLlmsIndex(), 'utf-8');
  outputs.push(llmsTxtPath);

  const llmsFullPath = path.join(PUBLIC_DIR, 'llms-full.txt');
  fs.writeFileSync(llmsFullPath, buildLlmsFull(), 'utf-8');
  outputs.push(llmsFullPath);

  const pageFiles = buildPageMarkdownFiles();
  for (const [filename, content] of Object.entries(pageFiles)) {
    const filePath = path.join(PUBLIC_DIR, filename);
    fs.writeFileSync(filePath, content, 'utf-8');
    outputs.push(filePath);
  }

  console.log(`[LLMs] Generated ${outputs.length} files in ${PUBLIC_DIR} (llms.txt, llms-full.txt, and ${Object.keys(pageFiles).length} page .md mirrors)`);
  return outputs;
}

generateLlmsFiles();
