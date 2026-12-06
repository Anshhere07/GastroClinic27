import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  Stethoscope, Activity, Heart,
  MessageCircle, Shield, Syringe, Users, CheckCircle, ArrowRight
} from 'lucide-react';
import { services } from '../data';

const iconMap = { Stethoscope, Activity, Heart, MessageCircle, Shield, Syringe, Users, CheckCircle };

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i = 0) => ({ opacity: 1, y: 0, transition: { delay: i * 0.1, duration: 0.6 } }),
};

const SERVICE_SLUGS = {
  1: 'endoscopy',
  2: 'laparoscopic-surgery',
  3: 'gallbladder-stone',
  4: 'piles-and-fissure',
  5: 'ibs-and-colitis',
  6: 'liver-and-pancreas',
  7: 'hernia-surgery',
};

export default function ServicesPage() {
  return (
    <div>
      {/* Hero */}
      <section className="relative bg-[rgb(104,183,164)] py-14 sm:py-20 lg:py-24 overflow-hidden">
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div initial="hidden" animate="visible" variants={fadeUp}>
            <span className="inline-flex items-center gap-2 bg-white/10 border border-white/20 rounded-full px-4 py-2 text-white/80 text-sm mb-6">
              <Stethoscope className="w-4 h-4" /> Medical Services
            </span>
            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">Our Medical Services</h1>
            <p className="text-white/85 text-base sm:text-xl max-w-2xl mx-auto">
              Specialist gastroenterology, laparoscopic surgery, proctology, and liver care across 5 clinics in the Shahjahanpur region.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-[rgba(104,183,164,0.12)] dark:bg-primary-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {services.map((service, i) => {
              const Icon = iconMap[service.icon] || Stethoscope;
              return (
                <motion.div
                  key={service.id}
                  id={SERVICE_SLUGS[service.id] || `service-${service.id}`}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  custom={i}
                  variants={fadeUp}
                  className="card p-7 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 group scroll-mt-24"
                >
                  <div className={`w-14 h-14 rounded-2xl ${service.color} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform`}>
                    <Icon className="w-7 h-7" />
                  </div>
                  <h2 className="font-display text-lg font-bold text-gray-900 dark:text-white mb-3">{service.title}</h2>
                  <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed mb-5">{service.description}</p>
                  <ul className="space-y-2">
                    {service.features.map((f) => (
                      <li key={f} className="flex items-center gap-2.5 text-sm text-gray-600 dark:text-gray-300">
                        <CheckCircle className="w-4 h-4 text-green-500 shrink-0" />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
                    <Link
                      to="/appointment#appointment-form"
                      aria-label={`Book appointment for ${service.title}`}
                      className="flex items-center gap-2 text-sm font-semibold text-primary-600 dark:text-primary-400 group-hover:gap-3 transition-all"
                    >
                      Book Now <ArrowRight className="w-4 h-4" />
                    </Link>
                    {(service.id === 2 || service.id === 3 || service.id === 7) && (
                      <Link
                        to={
                          service.id === 3
                            ? '/laparoscopic-surgery#gallbladder-stone'
                            : service.id === 7
                              ? '/laparoscopic-surgery#hernia-repair'
                              : '/laparoscopic-surgery'
                        }
                        className="text-xs font-semibold text-accent-700 dark:text-accent-400 hover:underline"
                      >
                        {service.id === 3
                          ? 'Laparoscopic Gallbladder Surgery'
                          : service.id === 7
                            ? 'Laparoscopic Hernia Repair'
                            : 'Laparoscopic Surgery Guide'}
                      </Link>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-white dark:bg-primary-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="text-center mb-14">
            <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 dark:text-white mb-4">Why Choose Gastro Clinic 27?</h2>
            <p className="text-gray-500 dark:text-gray-400 max-w-2xl mx-auto">
              Clinical service scope reviewed by{' '}
              <Link to="/doctor" className="text-primary-600 dark:text-primary-400 font-medium hover:underline">Dr. Akash (MBBS, MS, DNB, FMAS, FIAGES, FALS)</Link>{' '}
              across 5 regional clinics in Shahjahanpur district, connecting outpatient digestive care with{' '}
              <Link to="/laparoscopic-surgery" className="text-primary-600 dark:text-primary-400 font-medium hover:underline">laparoscopic surgery</Link>{' '}
              when clinically indicated. See{' '}
              <Link to="/contact" className="text-primary-600 dark:text-primary-400 font-medium hover:underline">patient FAQs</Link>{' '}
              and{' '}
              <Link to="/clinics" className="text-primary-600 dark:text-primary-400 font-medium hover:underline">OPD clinics</Link>.
            </p>
          </motion.div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { title: 'Expert Laparoscopic Surgeons', desc: 'Our NMC-registered surgical team holds MS, DNB, FMAS, FIAGES, and FALS qualifications for minimal-access procedures.', icon: Shield, color: 'bg-blue-100 dark:bg-blue-950 text-blue-600' },
              { title: 'Affordable Gastro Care', desc: 'Quality specialized gastroenterology care at rates accessible to everyone in the Shahjahanpur region.', icon: Heart, color: 'bg-red-100 dark:bg-red-950 text-red-600' },
              { title: 'Advanced Endoscopy (Coming Soon)', desc: 'Upper gastrointestinal (GI) endoscopy and colonoscopy are upcoming services at Gastro Clinic 27 to support evaluation of ulcers, bleeding, and polyps.', icon: Activity, color: 'bg-purple-100 dark:bg-purple-950 text-purple-600' },
              { title: 'Diet & Lifestyle Guidance', desc: 'Personalized diet plans for Irritable Bowel Syndrome (IBS), fatty liver, post-surgery recovery, and other digestive conditions.', icon: CheckCircle, color: 'bg-green-100 dark:bg-green-950 text-green-600' },
            ].map((item, i) => {
              const Icon = item.icon;
              return (
                <motion.div key={item.title} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={i} variants={fadeUp} className="text-center p-6">
                  <div className={`w-14 h-14 rounded-2xl ${item.color} flex items-center justify-center mx-auto mb-4`}>
                    <Icon className="w-7 h-7" />
                  </div>
                  <h3 className="font-display font-bold text-gray-900 dark:text-white mb-2">{item.title}</h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">{item.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-gradient-to-r from-[rgb(104,183,164)] to-primary-500">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
            <h2 className="font-display text-3xl font-bold text-white mb-4">Start Your Gut Health Journey Today</h2>
            <p className="text-white/85 mb-8">Book an appointment at Gastro Clinic 27 and get expert, affordable gastro care close to home.</p>
            <Link to="/appointment#appointment-form" className="inline-flex items-center gap-2 bg-primary-500 hover:bg-primary-600 text-white font-semibold px-8 py-4 rounded-xl transition-all shadow-xl shadow-primary-500/30 hover:-translate-y-0.5">
              Book Appointment <ArrowRight className="w-5 h-5" />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
