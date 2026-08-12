import useInView from '../hooks/useInView';

interface Skill {
  name: string;
  level: number;
  color: string;
}

interface SkillCategory {
  title: string;
  icon: string;
  skills: Skill[];
}

const skillCategories: SkillCategory[] = [
  {
    title: 'Frontend',
    icon: '🎨',
    skills: [
      { name: 'React / Next.js', level: 95, color: 'bg-accent-blue' },
      { name: 'TypeScript', level: 92, color: 'bg-accent-blue' },
      { name: 'Tailwind CSS', level: 90, color: 'bg-accent-cyan' },
      { name: 'Vue.js', level: 80, color: 'bg-accent-green' },
      { name: 'HTML / CSS', level: 95, color: 'bg-accent-orange' },
    ],
  },
  {
    title: 'Backend',
    icon: '⚙️',
    skills: [
      { name: 'Node.js', level: 90, color: 'bg-accent-green' },
      { name: 'Python', level: 85, color: 'bg-accent-blue' },
      { name: 'PostgreSQL', level: 85, color: 'bg-accent-purple' },
      { name: 'GraphQL', level: 82, color: 'bg-accent-pink' },
      { name: 'REST APIs', level: 92, color: 'bg-accent-cyan' },
    ],
  },
  {
    title: 'DevOps & Tools',
    icon: '🚀',
    skills: [
      { name: 'Docker', level: 85, color: 'bg-accent-blue' },
      { name: 'AWS / GCP', level: 78, color: 'bg-accent-orange' },
      { name: 'CI/CD', level: 88, color: 'bg-accent-green' },
      { name: 'Git / GitHub', level: 95, color: 'bg-accent-purple' },
      { name: 'Linux', level: 82, color: 'bg-accent-cyan' },
    ],
  },
];

const techStack = [
  { name: 'React', emoji: '⚛️' },
  { name: 'Next.js', emoji: '▲' },
  { name: 'TypeScript', emoji: '📘' },
  { name: 'Node.js', emoji: '💚' },
  { name: 'Python', emoji: '🐍' },
  { name: 'PostgreSQL', emoji: '🐘' },
  { name: 'Docker', emoji: '🐳' },
  { name: 'AWS', emoji: '☁️' },
  { name: 'GraphQL', emoji: '🔮' },
  { name: 'Redis', emoji: '🔴' },
  { name: 'MongoDB', emoji: '🍃' },
  { name: 'TailwindCSS', emoji: '🌊' },
  { name: 'Prisma', emoji: '💎' },
  { name: 'Git', emoji: '📦' },
  { name: 'Figma', emoji: '🎨' },
  { name: 'Vite', emoji: '⚡' },
];

export default function Skills() {
  const { ref, inView } = useInView();

  return (
    <section id="skills" className="py-24 relative" ref={ref}>
      <div className="mx-auto max-w-6xl px-6">
        {/* Section Header */}
        <div className={`text-center mb-16 transition-all duration-700 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <span className="text-sm font-mono text-accent-green mb-2 block">{'// tech stack'}</span>
          <h2 className="text-3xl sm:text-4xl font-bold text-dark-50 mb-4">
            Skills & Technologies
          </h2>
          <p className="text-dark-400 max-w-2xl mx-auto text-lg">
            A breakdown of the technologies and tools I use daily to build
            amazing products.
          </p>
        </div>

        {/* Skill Bars */}
        <div className="grid lg:grid-cols-3 gap-6 mb-16">
          {skillCategories.map((category, ci) => (
            <div
              key={category.title}
              className={`bg-dark-800 border border-dark-600 rounded-2xl p-6 hover:border-dark-500 transition-all duration-500 ${
                inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: `${200 + ci * 150}ms` }}
            >
              <div className="flex items-center gap-3 mb-6">
                <span className="text-2xl">{category.icon}</span>
                <h3 className="text-lg font-bold text-dark-50">{category.title}</h3>
              </div>

              <div className="space-y-4">
                {category.skills.map((skill) => (
                  <div key={skill.name}>
                    <div className="flex justify-between mb-1.5">
                      <span className="text-sm text-dark-300 font-medium">{skill.name}</span>
                      <span className="text-xs text-dark-500 font-mono">{skill.level}%</span>
                    </div>
                    <div className="w-full h-2 bg-dark-700 rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full ${skill.color} transition-all duration-1000 ease-out`}
                        style={{ width: inView ? `${skill.level}%` : '0%' }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Tech Stack Grid */}
        <div className={`transition-all duration-700 delay-500 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <h3 className="text-center text-lg font-semibold text-dark-200 mb-8">Technologies I work with</h3>
          <div className="grid grid-cols-4 sm:grid-cols-8 gap-3">
            {techStack.map((tech, i) => (
              <div
                key={tech.name}
                className="group flex flex-col items-center gap-2 p-4 bg-dark-800/50 border border-dark-600/50 rounded-xl hover:border-dark-500 hover:bg-dark-700/50 transition-all duration-300 hover:-translate-y-1 cursor-default"
                style={{ transitionDelay: `${i * 30}ms` }}
              >
                <span className="text-2xl group-hover:scale-110 transition-transform duration-300">{tech.emoji}</span>
                <span className="text-[10px] sm:text-xs text-dark-400 text-center font-medium">{tech.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
