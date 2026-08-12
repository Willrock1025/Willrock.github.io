import { ExternalLink, Star, GitFork, Eye } from 'lucide-react';
import GithubIcon from './GithubIcon';
import useInView from '../hooks/useInView';

const projects = [
  {
    title: 'DataViz Dashboard',
    description: 'A real-time analytics dashboard with interactive charts, data filtering, and customizable widgets. A personal project to practice data visualization.',
    image: '/images/project1.jpg',
    tags: ['React', 'TypeScript', 'D3.js', 'TailwindCSS'],
    stars: 8,
    forks: 2,
    language: 'TypeScript',
    languageColor: 'bg-accent-blue',
    link: '#',
    github: '#',
  },
  {
    title: 'AI Chat Interface',
    description: 'A chat UI that integrates with OpenAI\'s API to create a conversational assistant. Built to learn API integration and state management.',
    image: '/images/project2.jpg',
    tags: ['Next.js', 'OpenAI API', 'TailwindCSS'],
    stars: 5,
    forks: 1,
    language: 'TypeScript',
    languageColor: 'bg-accent-blue',
    link: '#',
    github: '#',
  },
  {
    title: 'EcoShop Landing Page',
    description: 'A responsive e-commerce landing page with product cards, filtering, and a shopping cart. Focused on building clean, mobile-first UI.',
    image: '/images/project3.jpg',
    tags: ['React', 'CSS Modules', 'Responsive Design'],
    stars: 6,
    forks: 3,
    language: 'JavaScript',
    languageColor: 'bg-accent-orange',
    link: '#',
    github: '#',
  },
  {
    title: 'TaskFlow Todo App',
    description: 'A full-featured task management app with drag-and-drop, categories, and local storage persistence. My first React project!',
    image: '/images/project4.jpg',
    tags: ['React', 'JavaScript', 'LocalStorage', 'CSS'],
    stars: 5,
    forks: 1,
    language: 'JavaScript',
    languageColor: 'bg-accent-orange',
    link: '#',
    github: '#',
  },
];

export default function Projects() {
  const { ref, inView } = useInView();

  return (
    <section id="projects" className="py-24 relative" ref={ref}>
      {/* Background accent */}
      <div className="absolute inset-0 bg-gradient-to-b from-dark-900 via-dark-800/50 to-dark-900 pointer-events-none" />

      <div className="relative z-10 mx-auto max-w-6xl px-6">
        {/* Section Header */}
        <div className={`text-center mb-16 transition-all duration-700 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <span className="text-sm font-mono text-accent-green mb-2 block">{'// my projects'}</span>
          <h2 className="text-3xl sm:text-4xl font-bold text-dark-50 mb-4">
            Things I've Built
          </h2>
          <p className="text-dark-400 max-w-2xl mx-auto text-lg">
            Personal projects I've built while learning and growing as a developer.
            Each one taught me something new.
          </p>
        </div>

        {/* Project Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project, i) => (
            <div
              key={project.title}
              className={`group bg-dark-800 border border-dark-600 rounded-2xl overflow-hidden hover:border-dark-500 transition-all duration-500 hover:-translate-y-1 hover:shadow-xl hover:shadow-black/20 ${
                inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: `${200 + i * 100}ms` }}
            >
              {/* Project Image */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark-800 via-dark-800/20 to-transparent" />

                {/* Overlay Links */}
                <div className="absolute top-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <a
                    href={project.github}
                    className="p-2.5 bg-dark-800/90 rounded-xl border border-dark-600 hover:border-dark-500 text-dark-300 hover:text-dark-50 transition-all"
                  >
                    <GithubIcon className="w-4 h-4" />
                  </a>
                  <a
                    href={project.link}
                    className="p-2.5 bg-dark-800/90 rounded-xl border border-dark-600 hover:border-dark-500 text-dark-300 hover:text-dark-50 transition-all"
                  >
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </div>
              </div>

              {/* Project Info */}
              <div className="p-6">
                <div className="flex items-center gap-2 mb-3">
                  <div className={`w-3 h-3 rounded-full ${project.languageColor}`} />
                  <span className="text-xs text-dark-400 font-mono">{project.language}</span>
                </div>

                <h3 className="text-xl font-bold text-dark-50 mb-2 group-hover:text-accent-green transition-colors">
                  {project.title}
                </h3>

                <p className="text-dark-400 text-sm leading-relaxed mb-4">
                  {project.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 text-xs font-mono bg-dark-700/70 text-dark-300 rounded-lg border border-dark-600/50"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Stats */}
                <div className="flex items-center gap-4 text-dark-400">
                  <span className="flex items-center gap-1.5 text-sm">
                    <Star className="w-4 h-4" />
                    {project.stars}
                  </span>
                  <span className="flex items-center gap-1.5 text-sm">
                    <GitFork className="w-4 h-4" />
                    {project.forks}
                  </span>
                  <span className="flex items-center gap-1.5 text-sm ml-auto">
                    <Eye className="w-4 h-4" />
                    View Project
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View More */}
        <div className={`text-center mt-12 transition-all duration-700 delay-700 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-3.5 border border-dark-600 text-dark-200 font-semibold rounded-xl hover:bg-dark-700/50 hover:border-dark-500 transition-all duration-300 hover:-translate-y-0.5"
          >
            <GithubIcon className="w-5 h-5" />
            View All Repositories
          </a>
        </div>
      </div>
    </section>
  );
}
