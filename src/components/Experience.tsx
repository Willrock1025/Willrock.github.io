import { Rocket, BookOpen, Code2 } from 'lucide-react';
import useInView from '../hooks/useInView';

interface TimelineItem {
  type: 'learning' | 'milestone';
  icon: typeof Rocket;
  title: string;
  subtitle: string;
  period: string;
  description: string;
  tags: string[];
}

const timeline: TimelineItem[] = [
  {
    type: 'milestone',
    icon: Code2,
    title: 'Building Personal Projects',
    subtitle: 'Self-directed learning',
    period: 'Present',
    description: 'Currently building portfolio projects to solidify my skills. Working with React, TypeScript, and TailwindCSS to create modern web applications from scratch.',
    tags: ['React', 'TypeScript', 'TailwindCSS', 'Git'],
  },
  {
    type: 'learning',
    icon: Rocket,
    title: 'Started My Dev Journey',
    subtitle: 'Self-taught Developer',
    period: '3 months ago',
    description: 'Began learning web development through online resources, tutorials, and hands-on practice. Built my first projects using HTML, CSS, JavaScript, and quickly moved to React.',
    tags: ['HTML', 'CSS', 'JavaScript', 'React'],
  },
  {
    type: 'learning',
    icon: BookOpen,
    title: 'Exploring Computer Science',
    subtitle: 'Continuous Learning',
    period: 'Ongoing',
    description: 'Studying algorithms, data structures, and software engineering principles. Committed to building a strong foundation and growing into a professional developer.',
    tags: ['Algorithms', 'Data Structures', 'Problem Solving', 'CS Fundamentals'],
  },
];

export default function Experience() {
  const { ref, inView } = useInView();

  return (
    <section id="experience" className="py-24 relative" ref={ref}>
      <div className="absolute inset-0 bg-gradient-to-b from-dark-900 via-dark-800/50 to-dark-900 pointer-events-none" />

      <div className="relative z-10 mx-auto max-w-4xl px-6">
        {/* Section Header */}
        <div className={`text-center mb-16 transition-all duration-700 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <span className="text-sm font-mono text-accent-green mb-2 block">{'// my journey'}</span>
          <h2 className="text-3xl sm:text-4xl font-bold text-dark-50 mb-4">
            My Developer Journey
          </h2>
          <p className="text-dark-400 max-w-2xl mx-auto text-lg">
            I'm just getting started, but every line of code I write brings me
            closer to where I want to be.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical Line */}
          <div className="absolute left-6 top-0 bottom-0 w-px bg-dark-600 md:left-1/2 md:-translate-x-px" />

          <div className="space-y-12">
            {timeline.map((item, i) => (
              <div
                key={i}
                className={`relative flex flex-col md:flex-row gap-6 transition-all duration-700 ${
                  inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                } ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}
                style={{ transitionDelay: `${200 + i * 150}ms` }}
              >
                {/* Timeline Dot */}
                <div className="absolute left-6 md:left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-accent-green border-4 border-dark-900 z-10 mt-7" />

                {/* Content */}
                <div className={`flex-1 ml-14 md:ml-0 ${i % 2 === 0 ? 'md:pr-12 md:text-right' : 'md:pl-12'}`}>
                  <div className="bg-dark-800 border border-dark-600 rounded-2xl p-6 hover:border-dark-500 transition-all duration-300 hover:-translate-y-1">
                    <div className={`flex items-center gap-2 mb-3 ${i % 2 === 0 ? 'md:justify-end' : ''}`}>
                      <item.icon className="w-4 h-4 text-accent-green" />
                      <span className="text-xs font-mono text-dark-500">{item.period}</span>
                    </div>

                    <h3 className="text-lg font-bold text-dark-50 mb-1">{item.title}</h3>
                    <p className="text-accent-green text-sm font-medium mb-3">{item.subtitle}</p>
                    <p className="text-dark-400 text-sm leading-relaxed mb-4">{item.description}</p>

                    <div className={`flex flex-wrap gap-2 ${i % 2 === 0 ? 'md:justify-end' : ''}`}>
                      {item.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-3 py-1 text-xs font-mono bg-dark-700/70 text-dark-300 rounded-lg border border-dark-600/50"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Spacer for other side */}
                <div className="hidden md:block flex-1" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
