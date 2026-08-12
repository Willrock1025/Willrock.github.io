import { ArrowDown, MapPin, Calendar } from 'lucide-react';
import ContributionGraph from './ContributionGraph';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-accent-green/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent-blue/5 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-accent-purple/3 rounded-full blur-3xl" />
      </div>

      {/* Grid pattern */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.1) 1px, transparent 1px)`,
          backgroundSize: '60px 60px',
        }}
      />

      <div className="relative z-10 mx-auto max-w-6xl px-6 w-full">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
          {/* Left Content */}
          <div className="flex-1 text-center lg:text-left">
            <div className="animate-fade-in-up opacity-0">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-accent-green/30 bg-accent-green/10 text-accent-green text-sm font-medium mb-6">
                <span className="w-2 h-2 bg-accent-green rounded-full animate-pulse" />
                Open to opportunities
              </div>
            </div>

            <h1 className="animate-fade-in-up opacity-0 delay-100 text-4xl sm:text-5xl lg:text-6xl font-bold text-dark-50 leading-tight mb-4">
              Hi, I'm{' '}
              <span className="bg-gradient-to-r from-accent-green via-accent-cyan to-accent-blue bg-clip-text text-transparent animate-gradient">
                William
              </span>
            </h1>

            <h2 className="animate-fade-in-up opacity-0 delay-200 text-xl sm:text-2xl text-dark-300 font-medium mb-6">
              Aspiring Full-Stack Developer
            </h2>

            <p className="animate-fade-in-up opacity-0 delay-300 text-dark-400 text-lg leading-relaxed max-w-xl mx-auto lg:mx-0 mb-8">
              I'm a passionate developer starting my journey in web development.
              I love building clean, modern applications and I'm eager to grow,
              learn, and contribute to exciting projects.
            </p>

            {/* Stats */}
            <div className="animate-fade-in-up opacity-0 delay-400 flex flex-wrap gap-6 justify-center lg:justify-start mb-8">
              <div className="flex items-center gap-2 text-dark-300">
                <MapPin className="w-4 h-4 text-accent-blue" />
                <span className="text-sm">Spintex, Ghana</span>
              </div>
              <div className="flex items-center gap-2 text-dark-300">
                <Calendar className="w-4 h-4 text-accent-orange" />
                <span className="text-sm">3 months exp</span>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="animate-fade-in-up opacity-0 delay-500 flex flex-wrap gap-4 justify-center lg:justify-start">
              <a
                href="#projects"
                className="px-8 py-3.5 bg-accent-green text-dark-900 font-semibold rounded-xl hover:bg-accent-green/90 transition-all duration-300 hover:shadow-lg hover:shadow-accent-green/25 hover:-translate-y-0.5"
              >
                View My Work
              </a>
              <a
                href="#contact"
                className="px-8 py-3.5 border border-dark-600 text-dark-200 font-semibold rounded-xl hover:bg-dark-700/50 hover:border-dark-500 transition-all duration-300 hover:-translate-y-0.5"
              >
                Get in Touch
              </a>
            </div>
          </div>

          {/* Right - Profile Card */}
          <div className="animate-fade-in-up opacity-0 delay-300 flex-shrink-0">
            <div className="relative">
              <div className="absolute -inset-1 bg-gradient-to-r from-accent-green via-accent-blue to-accent-purple rounded-3xl blur-lg opacity-30 animate-gradient" />
              <div className="relative bg-dark-800 border border-dark-600 rounded-3xl p-6 w-[320px]">
                {/* Profile Image */}
                <div className="flex justify-center mb-4">
                  <div className="relative">
                    <img
                      src="/images/avatar.jpg"
                      alt="William Ackah-Yensu"
                      className="w-28 h-28 rounded-full object-cover border-4 border-dark-700"
                    />
                    <div className="absolute bottom-1 right-1 w-5 h-5 bg-accent-green rounded-full border-4 border-dark-800" />
                  </div>
                </div>

                <h3 className="text-center text-lg font-bold text-dark-50">William Ackah-Yensu</h3>
                <p className="text-center text-sm text-dark-400 mb-4">@williamay</p>

                <p className="text-sm text-dark-300 text-center mb-5 leading-relaxed">
                  Building my future in tech, one commit at a time. 🚀
                </p>

                {/* GitHub Stats */}
                <div className="grid grid-cols-3 gap-3 mb-5">
                  {[
                    { label: 'Repos', value: '12' },
                    { label: 'Stars', value: '24' },
                    { label: 'Followers', value: '38' },
                  ].map((stat) => (
                    <div key={stat.label} className="text-center bg-dark-700/50 rounded-xl py-3">
                      <div className="text-lg font-bold text-dark-50">{stat.value}</div>
                      <div className="text-xs text-dark-400">{stat.label}</div>
                    </div>
                  ))}
                </div>

                {/* Contribution Graph Mini */}
                <div className="bg-dark-700/50 rounded-xl p-3">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs text-dark-400">284 contributions</span>
                    <span className="text-xs text-dark-500">this year</span>
                  </div>
                  <ContributionGraph />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <a href="#about" className="flex flex-col items-center gap-2 text-dark-500 hover:text-dark-300 transition-colors">
            <span className="text-xs">Scroll</span>
            <ArrowDown className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
