import { Code2, Zap, Users, Coffee } from 'lucide-react';
import useInView from '../hooks/useInView';

const highlights = [
  {
    icon: Code2,
    title: 'Eager Learner',
    description: 'Constantly learning new frameworks, languages, and best practices to level up my skills every day.',
    color: 'text-accent-green',
    bg: 'bg-accent-green/10',
    border: 'border-accent-green/20',
  },
  {
    icon: Zap,
    title: 'Fast Builder',
    description: 'I enjoy turning ideas into working products quickly while keeping the code clean and maintainable.',
    color: 'text-accent-blue',
    bg: 'bg-accent-blue/10',
    border: 'border-accent-blue/20',
  },
  {
    icon: Users,
    title: 'Team Player',
    description: 'I thrive in collaborative environments and love sharing knowledge and learning from others.',
    color: 'text-accent-purple',
    bg: 'bg-accent-purple/10',
    border: 'border-accent-purple/20',
  },
  {
    icon: Coffee,
    title: 'Passion Driven',
    description: 'Fueled by curiosity and a genuine passion for building things that solve real-world problems.',
    color: 'text-accent-orange',
    bg: 'bg-accent-orange/10',
    border: 'border-accent-orange/20',
  },
];

export default function About() {
  const { ref, inView } = useInView();

  return (
    <section id="about" className="py-24 relative" ref={ref}>
      <div className="mx-auto max-w-6xl px-6">
        {/* Section Header */}
        <div className={`text-center mb-16 transition-all duration-700 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <span className="text-sm font-mono text-accent-green mb-2 block">{'// about me'}</span>
          <h2 className="text-3xl sm:text-4xl font-bold text-dark-50 mb-4">
            Getting Started in Tech
          </h2>
          <p className="text-dark-400 max-w-2xl mx-auto text-lg">
            I'm a junior developer with 3 months of hands-on experience, driven by
            a deep passion for web development and an eagerness to grow.
          </p>
        </div>

        {/* Bio + Stats */}
        <div className={`grid lg:grid-cols-2 gap-12 mb-16 transition-all duration-700 delay-200 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <div className="space-y-6">
            <div className="bg-dark-800 border border-dark-600 rounded-2xl p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-accent-red" />
                  <div className="w-3 h-3 rounded-full bg-accent-orange" />
                  <div className="w-3 h-3 rounded-full bg-accent-green" />
                </div>
                <span className="text-dark-500 text-sm font-mono">about.md</span>
              </div>
              <div className="font-mono text-sm space-y-3 text-dark-300 leading-relaxed">
                <p>
                  <span className="text-accent-purple">##</span>{' '}
                  <span className="text-dark-100">Hello World! 👋</span>
                </p>
                <p>
                  I'm <span className="text-dark-100 font-semibold">William Ackah-Yensu</span>, a
                  self-motivated developer based in{' '}
                  <span className="text-accent-blue">Spintex, Ghana</span>. I'm building my
                  skills in{' '}
                  <span className="text-accent-blue">React</span>,{' '}
                  <span className="text-accent-green">Node.js</span>, and{' '}
                  <span className="text-accent-cyan">TypeScript</span>.
                </p>
                <p>
                  With 3 months of experience under my belt, I'm focused on
                  learning by doing — building{' '}
                  <span className="text-accent-orange">personal projects</span>,
                  following tutorials, and contributing to the developer community.
                </p>
                <p>
                  I believe that every expert was once a beginner, and I'm committed
                  to putting in the work to become a{' '}
                  <span className="text-accent-green">great developer</span>. 💪
                </p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {[
              { value: '12', label: 'Projects Built', color: 'from-accent-green/20 to-accent-green/5' },
              { value: '3', label: 'Months Experience', color: 'from-accent-blue/20 to-accent-blue/5' },
              { value: '5+', label: 'Technologies Learned', color: 'from-accent-purple/20 to-accent-purple/5' },
              { value: '∞', label: 'Motivation to Grow', color: 'from-accent-orange/20 to-accent-orange/5' },
            ].map((stat) => (
              <div
                key={stat.label}
                className={`bg-gradient-to-br ${stat.color} border border-dark-600 rounded-2xl p-6 flex flex-col justify-center items-center text-center hover:border-dark-500 transition-all duration-300 hover:-translate-y-1`}
              >
                <div className="text-3xl font-bold text-dark-50 mb-1">{stat.value}</div>
                <div className="text-sm text-dark-400">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Highlight Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {highlights.map((item, i) => (
            <div
              key={item.title}
              className={`group bg-dark-800 border border-dark-600 rounded-2xl p-6 hover:border-dark-500 transition-all duration-500 hover:-translate-y-1 ${
                inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: `${300 + i * 100}ms` }}
            >
              <div className={`inline-flex p-3 rounded-xl ${item.bg} border ${item.border} mb-4`}>
                <item.icon className={`w-6 h-6 ${item.color}`} />
              </div>
              <h3 className="text-dark-50 font-semibold mb-2">{item.title}</h3>
              <p className="text-dark-400 text-sm leading-relaxed">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
