import React, { useState, useEffect, useRef } from 'react';
import {
  BookOpen,
  Award,
  Users,
  CheckCircle2,
  ArrowRight,
  PhoneCall,
  MapPin,
  Clock,
  GraduationCap,
  ShieldCheck,
  Sparkles,
  Send
} from 'lucide-react';
import ScrollBackgroundManager, { BACKGROUND_SCENES } from './components/ScrollBackgroundManager.jsx';

const COURSES = [
  {
    badge: 'Flagship Program',
    title: 'MPSC Rajyaseva Integrated Batch 2027',
    subtitle: 'Prelims + Mains (Descriptive Pattern) + Interview Mentorship',
    duration: '12 Months • Offline & Live Hybrid',
    highlights: ['New Descriptive Answer Writing Lab', 'Maharashtra Economy & Polity Focus', 'Weekly CSAT & GS Prelims Tests']
  },
  {
    badge: 'Foundation Track',
    title: 'UPSC Civil Services (IAS / IPS) Foundation',
    subtitle: 'NCERT Base-Building to Advanced Mains Enrichment',
    duration: '14 Months • Personal Mentor Assigned',
    highlights: ['Daily Editorial & Current Affairs Notes', 'Ethics (GS-IV) Case Study Workshops', 'All-India Mains Test Series']
  },
  {
    badge: 'Group B & C',
    title: 'MPSC Combine (PSI / STI / ASO) Target Batch',
    subtitle: 'High-Speed Accuracy & Revision Module for Prelims + Mains',
    duration: '6 Months • Intensive Practice',
    highlights: ['Previous 10-Year PYQ Analytics', 'Marathi & English Grammar Mastery', 'Physical & Interview Guidance']
  }
];

export default function App() {
  const [activeSceneIndex, setActiveSceneIndex] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    exam: 'MPSC Rajyaseva 2027',
    city: '',
    message: ''
  });

  const sectionRefs = useRef([]);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0);

      const viewportCenter = window.innerHeight * 0.45;
      sectionRefs.current.forEach((section, index) => {
        if (!section) return;
        const rect = section.getBoundingClientRect();
        if (rect.top <= viewportCenter && rect.bottom >= viewportCenter) {
          setActiveSceneIndex(index);
        }
      });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleWhatsAppSubmit = (e) => {
    e.preventDefault();
    const whatsappNumber = '919699689749';
    const text = [
      '*New Admission Enquiry — SETU IAS*',
      `*Name:* ${formData.name}`,
      `*Phone:* ${formData.phone}`,
      `*Target Exam:* ${formData.exam}`,
      `*City:* ${formData.city || 'Not specified'}`,
      formData.message ? `*Query:* ${formData.message}` : ''
    ]
      .filter(Boolean)
      .join('\n');

    window.open(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="relative min-h-screen text-slate-900">
      <ScrollBackgroundManager activeSceneIndex={activeSceneIndex} scrollProgress={scrollProgress} />

      {/* Top Navigation */}
      <header className="sticky top-0 z-40 bg-white/85 backdrop-blur-md border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 py-3.5 flex items-center justify-between">
          <a href="#hero" className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-orange-600 to-amber-500 text-white flex items-center justify-center font-extrabold text-lg shadow-md shadow-orange-600/20">
              S
            </div>
            <div>
              <span className="font-extrabold text-xl tracking-tight text-slate-900 block leading-none">
                SETU <span className="text-orange-600">IAS</span>
              </span>
              <span className="text-[11px] font-semibold tracking-wider uppercase text-slate-500">
                MPSC &amp; UPSC Academy
              </span>
            </div>
          </a>

          <nav className="hidden md:flex items-center gap-8 text-sm font-semibold text-slate-700">
            <a href="#about" className="hover:text-orange-600 transition-colors">Methodology</a>
            <a href="#courses" className="hover:text-orange-600 transition-colors">Batches</a>
            <a href="#faculty" className="hover:text-orange-600 transition-colors">Mentorship</a>
            <a href="#contact" className="hover:text-orange-600 transition-colors">Counselling</a>
          </nav>

          <a
            href="#contact"
            className="btn-shine inline-flex items-center gap-2 bg-orange-600 hover:bg-orange-700 text-white text-sm font-bold px-4 py-2.5 rounded-xl shadow-md shadow-orange-600/20 transition-all"
          >
            <PhoneCall className="w-4 h-4" />
            <span>Free Counselling</span>
          </a>
        </div>
      </header>

      {/* Scene 0: Hero */}
      <section
        id="hero"
        ref={(el) => (sectionRefs.current[0] = el)}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-24 lg:pt-24 lg:pb-28"
      >
        <div className="grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-orange-100/90 border border-orange-200 text-orange-800 text-xs font-bold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5 text-orange-600" />
              <span>Admissions Open • MPSC Descriptive &amp; UPSC 2027</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 leading-[1.12]">
              Bridging Ambition to{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-600 to-amber-600">
                Administrative Excellence
              </span>
            </h1>

            <p className="text-lg text-slate-700 max-w-2xl leading-relaxed font-medium">
              Structured mentorship, daily descriptive answer evaluation, and Maharashtra-focused governance insights designed to turn dedicated aspirants into Class-I officers.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#contact"
                className="btn-shine inline-flex items-center gap-2.5 bg-orange-600 hover:bg-orange-700 text-white font-bold px-6 py-3.5 rounded-xl shadow-lg shadow-orange-600/25 transition-all"
              >
                <span>Book 1-on-1 Strategy Session now</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="#courses"
                className="inline-flex items-center gap-2 bg-white/90 hover:bg-white text-slate-800 font-bold px-6 py-3.5 rounded-xl border border-slate-200 shadow-sm transition-all"
              >
                <BookOpen className="w-4 h-4 text-orange-600" />
                <span>Explore Batches</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="glass-card rounded-3xl p-6 sm:p-8 shadow-xl space-y-6">
              <div className="flex items-center justify-between border-b border-slate-200/80 pb-4">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-orange-600">Active Scene</p>
                  <p className="text-base font-bold text-slate-900">{BACKGROUND_SCENES[activeSceneIndex]?.label}</p>
                </div>
                <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold">
                  Pune &amp; Online
                </span>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 rounded-2xl bg-white/90 border border-slate-100 shadow-sm">
                  <p className="text-2xl font-extrabold text-orange-600">1:15</p>
                  <p className="text-xs font-semibold text-slate-600 mt-1">Mentor-to-Aspirant Ratio</p>
                </div>
                <div className="p-4 rounded-2xl bg-white/90 border border-slate-100 shadow-sm">
                  <p className="text-2xl font-extrabold text-slate-900">120+</p>
                  <p className="text-xs font-semibold text-slate-600 mt-1">Evaluated Mains Tests</p>
                </div>
                <div className="p-4 rounded-2xl bg-white/90 border border-slate-100 shadow-sm">
                  <p className="text-2xl font-extrabold text-slate-900">Daily</p>
                  <p className="text-xs font-semibold text-slate-600 mt-1">Loksatta &amp; Hindu Synopsis</p>
                </div>
                <div className="p-4 rounded-2xl bg-white/90 border border-slate-100 shadow-sm">
                  <p className="text-2xl font-extrabold text-orange-600">100%</p>
                  <p className="text-xs font-semibold text-slate-600 mt-1">New Pattern Alignment</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Scene 1: About / Methodology */}
      <section
        id="about"
        ref={(el) => (sectionRefs.current[1] = el)}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20"
      >
        <div className="glass-card rounded-3xl p-8 sm:p-12 shadow-lg">
          <div className="max-w-3xl">
            <span className="text-xs font-bold uppercase tracking-widest text-orange-600">Why SETU IAS</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mt-2">
              A Disciplined Ecosystem Built for the New Descriptive Era
            </h2>
            <p className="text-slate-600 mt-4 leading-relaxed">
              We eliminate information overload with curated micro-notes, weekly answer-writing drills, and direct feedback from experienced civil services mentors.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 mt-10">
            {[
              {
                icon: GraduationCap,
                title: 'Concept-to-Mains Integration',
                desc: 'Every NCERT and standard reference module connects directly to MPSC Rajyaseva & UPSC Mains PYQs.'
              },
              {
                icon: ShieldCheck,
                title: '48-Hour Copy Evaluation',
                desc: 'Line-by-line model structure, introduction-body-conclusion scoring, and personalized improvement remarks.'
              },
              {
                icon: Users,
                title: 'Bilingual Comfort (Marathi & English)',
                desc: 'Seamless conceptual clarity and dedicated terminology support for both Marathi and English medium aspirants.'
              }
            ].map((item) => (
              <div key={item.title} className="bg-white/95 rounded-2xl p-6 border border-slate-200/70 shadow-sm">
                <div className="w-11 h-11 rounded-xl bg-orange-100 text-orange-600 flex items-center justify-center mb-4">
                  <item.icon className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-bold text-slate-900">{item.title}</h3>
                <p className="text-sm text-slate-600 mt-2 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Scene 2: Courses */}
      <section
        id="courses"
        ref={(el) => (sectionRefs.current[2] = el)}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20"
      >
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-bold uppercase tracking-widest text-orange-600">Academic Programs</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mt-2">
            Structured Batches for Every Stage
          </h2>
        </div>

        <div className="grid lg:grid-cols-3 gap-7">
          {COURSES.map((course) => (
            <div
              key={course.title}
              className="glass-card rounded-3xl p-7 shadow-lg flex flex-col justify-between hover:-translate-y-1 transition-transform duration-300"
            >
              <div>
                <span className="inline-block px-3 py-1 rounded-full bg-orange-100 text-orange-700 text-xs font-bold">
                  {course.badge}
                </span>
                <h3 className="text-xl font-extrabold text-slate-900 mt-4">{course.title}</h3>
                <p className="text-sm text-slate-600 mt-1.5">{course.subtitle}</p>
                <div className="flex items-center gap-2 text-xs font-semibold text-slate-500 mt-4 pb-4 border-b border-slate-200/80">
                  <Clock className="w-4 h-4 text-orange-600" />
                  <span>{course.duration}</span>
                </div>

                <ul className="space-y-2.5 mt-5">
                  {course.highlights.map((pt) => (
                    <li key={pt} className="flex items-start gap-2.5 text-sm text-slate-700 font-medium">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <a
                href="#contact"
                className="mt-7 w-full inline-flex items-center justify-center gap-2 bg-slate-900 hover:bg-orange-600 text-white text-sm font-bold py-3 rounded-xl transition-colors"
              >
                <span>Request Brochure &amp; Fee Details</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* Scene 3: Mentorship & Study Environment */}
      <section
        id="faculty"
        ref={(el) => (sectionRefs.current[3] = el)}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20"
      >
        <div className="glass-card rounded-3xl p-8 sm:p-12 shadow-lg grid lg:grid-cols-2 gap-8 items-center">
          <div className="space-y-4">
            <span className="text-xs font-bold uppercase tracking-widest text-orange-600">Personal Accountability</span>
            <h2 className="text-3xl font-extrabold text-slate-900">
              Weekly Progress Audits &amp; Dedicated Reading Room Support
            </h2>
            <p className="text-slate-600 leading-relaxed">
              Every enrolled student follows a fortnightly study target tracked by a personal mentor—ensuring syllabus completion well ahead of Prelims and Mains.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            {[
              { label: 'Prelims Test Series', value: '35 Full-Length GS + CSAT' },
              { label: 'Current Affairs', value: 'Monthly Maharashtra + National Digest' },
              { label: 'Interview Panel', value: 'Mock Boards with Retired Bureaucrats' },
              { label: 'Doubt Resolution', value: 'Daily Offline & Live Mentor Desk' }
            ].map((stat) => (
              <div key={stat.label} className="bg-white/95 p-5 rounded-2xl border border-slate-200/80 shadow-sm">
                <Award className="w-5 h-5 text-orange-600 mb-2" />
                <p className="text-xs font-bold uppercase text-slate-500">{stat.label}</p>
                <p className="text-sm font-bold text-slate-900 mt-1">{stat.value}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Scene 4: Contact & Direct WhatsApp Form */}
      <section
        id="contact"
        ref={(el) => (sectionRefs.current[4] = el)}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-24"
      >
        <div className="glass-card rounded-3xl p-8 sm:p-12 shadow-xl grid lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5 space-y-5">
            <span className="text-xs font-bold uppercase tracking-widest text-orange-600">Connect With Us</span>
            <h2 className="text-3xl font-extrabold text-slate-900">
              Start Your Civil Services Roadmap Today
            </h2>
            <p className="text-slate-600 text-sm leading-relaxed">
              Fill out the enquiry form to send your details directly to our academic counsellor on WhatsApp for batch timings, fee structure, and scholarship test dates.
            </p>

            <div className="space-y-3 pt-2 text-sm text-slate-700 font-medium">
              <div className="flex items-center gap-3">
                <PhoneCall className="w-4 h-4 text-orange-600" />
                <span>+91 96996 89749</span>
              </div>
              <div className="flex items-center gap-3">
                <MapPin className="w-4 h-4 text-orange-600" />
                <span>Sadashiv Peth, Pune, Maharashtra</span>
              </div>
            </div>
          </div>

          <form onSubmit={handleWhatsAppSubmit} className="lg:col-span-7 grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">Full Name *</label>
              <input
                type="text"
                required
                placeholder="e.g. Rohan Deshmukh"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-4 py-3 rounded-xl bg-white border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">WhatsApp Mobile Number *</label>
              <input
                type="tel"
                required
                placeholder="e.g. 9876543210"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="w-full px-4 py-3 rounded-xl bg-white border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">Target Examination</label>
              <select
                value={formData.exam}
                onChange={(e) => setFormData({ ...formData, exam: e.target.value })}
                className="w-full px-4 py-3 rounded-xl bg-white border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500"
              >
                <option>MPSC Rajyaseva 2027</option>
                <option>UPSC Civil Services (IAS/IPS)</option>
                <option>MPSC Combine Group B &amp; C</option>
                <option>Mains Answer Writing &amp; Test Series</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">District / City</label>
              <input
                type="text"
                placeholder="e.g. Pune / Buldhana"
                value={formData.city}
                onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                className="w-full px-4 py-3 rounded-xl bg-white border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-bold text-slate-700 mb-1.5">Your Question (Optional)</label>
              <textarea
                rows={3}
                placeholder="Ask about batch start dates, medium, or hostel guidance..."
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="w-full px-4 py-3 rounded-xl bg-white border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500"
              />
            </div>

            <div className="sm:col-span-2">
              <button
                type="submit"
                className="btn-shine w-full inline-flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3.5 px-6 rounded-xl shadow-lg shadow-emerald-600/20 transition-all"
              >
                <Send className="w-4 h-4" />
                <span>Send Enquiry on WhatsApp</span>
              </button>
            </div>
          </form>
        </div>
      </section>

      <footer className="bg-white/90 border-t border-slate-200/80 py-6 text-center text-xs text-slate-500 font-medium">
        © {new Date().getFullYear()} SETU IAS Academy. All Rights Reserved.
      </footer>
    </div>
  );
}
