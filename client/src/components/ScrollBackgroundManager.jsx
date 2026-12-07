import React from 'react';

export const BACKGROUND_SCENES = [
  {
    id: 'hero',
    label: 'Civil Services Leadership',
    // Indian Parliament / Administrative Heritage Architecture
    url: 'https://images.unsplash.com/photo-1587474260584-136574528ed5?auto=format&fit=crop&w=2000&q=85',
    overlay: 'from-white/90 via-white/80 to-orange-50/85'
  },
  {
    id: 'about',
    label: 'Academic Seminar & Mentorship',
    // University Lecture Hall / Focused Classroom Seminar
    url: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=2000&q=85',
    overlay: 'from-slate-50/92 via-white/85 to-slate-100/90'
  },
  {
    id: 'courses',
    label: 'Knowledge & Study Library',
    // Classic Library Books & Competitive Study Space
    url: 'https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=2000&q=85',
    overlay: 'from-white/92 via-orange-50/82 to-white/92'
  },
  {
    id: 'faculty',
    label: 'Interactive Classroom Guidance',
    // Academic Discussion & Mentorship Session
    url: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=2000&q=85',
    overlay: 'from-slate-50/92 via-white/86 to-blue-50/88'
  },
  {
    id: 'contact',
    label: 'Administrative Governance Campus',
    // Grand Civic Governance Building / Maharashtra Administrative Spirit
    url: 'https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=2000&q=85',
    overlay: 'from-white/90 via-slate-50/84 to-orange-50/90'
  }
];

export default function ScrollBackgroundManager({ activeSceneIndex, scrollProgress }) {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none select-none">
      {BACKGROUND_SCENES.map((scene, idx) => {
        const isActive = idx === activeSceneIndex;
        return (
          <div
            key={scene.id}
            className={`absolute inset-0 transition-all duration-1000 ease-out ${
              isActive ? 'opacity-100 scale-100' : 'opacity-0 scale-105'
            }`}
          >
            {/* Google/Unsplash Hosted High-Res Image with Continuous Subtle Motion */}
            <img
              src={scene.url}
              alt={scene.label}
              loading={idx === 0 ? 'eager' : 'lazy'}
              style={{
                transform: `scale(${1.04 + (scrollProgress * 0.06)}) translateY(${(idx - activeSceneIndex) * 18}px)`
              }}
              className="w-full h-full object-cover object-center transition-transform duration-700 ease-out animate-ken-burns"
            />
            {/* Light Readable Editorial Veil */}
            <div className={`absolute inset-0 bg-gradient-to-b ${scene.overlay} backdrop-blur-[2px]`} />
          </div>
        );
      })}

      {/* Subtle Scroll Depth Indicator Pill on Left Edge (Desktop) */}
      <div className="hidden xl:flex fixed left-5 top-1/2 -translate-y-1/2 z-30 flex-col items-center gap-2.5 bg-white/80 backdrop-blur-md border border-slate-200/80 px-2 py-3.5 rounded-full shadow-lg">
        {BACKGROUND_SCENES.map((scene, idx) => (
          <span
            key={scene.id}
            className={`w-2 rounded-full transition-all duration-500 ${
              idx === activeSceneIndex ? 'h-7 bg-orange-600' : 'h-2 bg-slate-300'
            }`}
          />
        ))}
      </div>
    </div>
  );
}
