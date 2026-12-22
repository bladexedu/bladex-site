import React from 'react';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { solidButton } from '@/utils/glassStyles';
import { ArrowRight, GraduationCap, MessageCircle, Stethoscope, Users } from 'lucide-react';
import { motion } from 'framer-motion';

const programs = [
  {
    Icon: MessageCircle,
    label: 'Program 1',
    title: 'One-on-One Consulting',
    description: 'Talk through your study abroad plans and decide what to do next.',
    highlights: [
      'Explore majors and careers',
      'Compare study destinations',
      'Shortlist universities',
      'Review admission criteria',
      'Plan your applications',
    ],
  },
  {
    Icon: Users,
    label: 'Program 2',
    title: 'Mentorship Program',
    description: 'Work with a mentor who knows the study abroad process firsthand.',
    highlights: [
      'Set academic goals',
      'Plan study milestones',
      'Track application deadlines',
      'Get application feedback',
      'Check in as your plans evolve',
    ],
  },
  {
    Icon: GraduationCap,
    label: 'Program 3',
    isNew: true,
    title: 'Career & Future Guidance Program',
    description: 'See how your interests and degree can lead to different careers.',
    highlights: [
      'Compare career paths',
      'Identify transferable skills',
      'Learn about different industries',
      'Explore internships and co-ops',
      'Get résumé guidance',
    ],
  },
  {
    Icon: Stethoscope,
    label: 'Program 4',
    isNew: true,
    title: 'Medicine & Healthcare Majors Guidance Program',
    description: 'Learn from consultants who studied medicine or health sciences abroad.',
    highlights: [
      'Compare healthcare programs',
      'Review entry requirements',
      'Compare education systems',
      'Discuss clinical placements',
      'Explore training and licensing',
    ],
  },
];

function ProgramCard({ program }) {
  const Icon = program.Icon;

  return (
    <article className="relative row-span-5 mb-10 grid grid-rows-subgrid items-start rounded-3xl border border-blue-400 bg-white shadow-sm transition-shadow duration-300 hover:shadow-lg">
      <span className="absolute left-1/2 top-0 z-10 -translate-x-1/2 -translate-y-1/2 text-[11px] font-bold uppercase tracking-wider text-white bg-blue-600 px-3 py-1 rounded-full">
        {program.label}
      </span>
      {program.isNew && (
        <div className="absolute right-0 top-0 h-20 w-20 overflow-hidden rounded-tr-3xl">
          <span className="absolute right-[-20px] top-[11px] w-[76px] rotate-45 bg-[#db233a] text-white text-center text-[8px] font-bold uppercase leading-[14px] tracking-wide">
            New
          </span>
        </div>
      )}
      <div className="flex w-full justify-center pt-7">
        <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center">
          <Icon className="w-5 h-5 text-blue-500" strokeWidth={1.75} aria-hidden />
        </div>
      </div>
      <h3 className="w-full px-4 mt-3 self-center text-balance text-center text-base font-bold leading-snug text-slate-900">{program.title}</h3>
      <p className="w-full px-4 pt-2 pb-4 text-pretty text-center text-sm leading-5 text-slate-500">{program.description}</p>
      <div className="w-full border-t border-slate-200" />
      <ul className="w-full space-y-2 px-4 py-5">
        {program.highlights.map((h) => (
          <li key={h} className="flex items-start gap-2.5 text-sm text-slate-600">
            <span aria-hidden className="mt-1.5 w-1.5 h-1.5 rotate-45 bg-blue-600 shrink-0" />
            {h}
          </li>
        ))}
      </ul>
    </article>
  );
}

export default function ProgramsPreview() {
  return (
    <section className="relative py-24 bg-white">
      <div className="max-w-[90rem] mx-auto px-4 sm:px-6 lg:px-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.35, ease: 'easeOut' }}
          className="text-center mb-14"
        >
          <span className="text-blue-600 font-semibold text-xs uppercase tracking-widest">What We Offer</span>
          <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mt-3 mb-5 leading-tight">
            Guidance for Every Step of Your<br className="hidden sm:block" /> Journey
          </h2>
          <div className="text-slate-500 max-w-2xl mx-auto space-y-4 leading-relaxed">
            <p>
              From exploring your options to preparing for your next chapter, BladeX Education connects Myanmar students with the{' '}
              <span className="text-blue-600">guidance</span>,{' '}
              <span className="text-violet-600">experience</span>, and{' '}
              <span className="text-emerald-600">support</span>{' '}
              they need to pursue their ambitions abroad.
            </p>
            <p>Our complimentary programs are designed to meet you where you are, whether you're just starting to explore studying abroad or already have a plan and need someone to help you move forward.</p>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 gap-x-5 sm:grid-cols-2 lg:grid-cols-4">
          {programs.map((program) => (
            <ProgramCard key={program.title} program={program} />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.35, ease: 'easeOut' }}
          className="text-center"
        >
          <Link to={createPageUrl('Programs')} className="inline-block transition-transform duration-200 hover:scale-105">
            <button className={`group ${solidButton.navySolid} ${solidButton.md}`}>
              <span>See full program details</span>
              <ArrowRight className="w-4 h-4 shrink-0 transition-[transform,margin] duration-500 ease-out group-hover:translate-x-2 group-hover:scale-110" />
            </button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
