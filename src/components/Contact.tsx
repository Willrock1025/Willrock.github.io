import { useState } from 'react';
import { Mail, MapPin, Send, Phone } from 'lucide-react';
import GithubIcon from './GithubIcon';
import { LinkedinIcon, TwitterIcon } from './SocialIcons';
import useInView from '../hooks/useInView';

export default function Contact() {
  const { ref, inView } = useInView();
  const [formState, setFormState] = useState({ 
    name: '',
    email: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
    setFormState({ name: '', email: '', message: '' });
  };

  return (
    <section id="contact" className="py-24 relative" ref={ref}>
      <div className="mx-auto max-w-6xl px-6">
        {/* Section Header */}
        <div className={`text-center mb-16 transition-all duration-700 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <span className="text-sm font-mono text-accent-green mb-2 block">{'// get in touch'}</span>
          <h2 className="text-3xl sm:text-4xl font-bold text-dark-50 mb-4">
            Let's Connect
          </h2>
          <p className="text-dark-400 max-w-2xl mx-auto text-lg">
            I'm actively looking for opportunities to learn and grow.
            Whether it's an internship, collaboration, or just a chat — I'd love to hear from you!
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-8">
          {/* Contact Info */}
          <div className={`lg:col-span-2 space-y-6 transition-all duration-700 delay-200 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <div className="bg-dark-800 border border-dark-600 rounded-2xl p-6">
              <h3 className="text-lg font-bold text-dark-50 mb-6">Contact Info</h3>

              <div className="space-y-4">
                <a href="mailto:william.ackahyensu@icloud.com.com" className="flex items-center gap-4 group">
                  <div className="p-3 bg-accent-green/10 rounded-xl border border-accent-green/20">
                    <Mail className="w-5 h-5 text-accent-green" />
                  </div>
                  <div>
                    <p className="text-xs text-dark-500 mb-0.5">Email</p>
                    <p className="text-sm text-dark-200 group-hover:text-accent-green transition-colors">
                      william.ackahyensu@icloud.com
                    </p>
                    </p> 
                  </div>
                  </div>
                </a>
                 <div className="flex items-center gap-4">
  <div className="p-3 bg-accent-green/10 rounded-xl border border-accent-green/20">
    <Phone className="w-5 h-5 text-accent-green" />
  </div>

  <div>
    <p className="text-xs text-dark-500 mb-0.5">Phone</p>
    <a
      href="tel:YOUR_PHONE_NUMBER"
      className="text-sm text-dark-200 hover:text-accent-green transition-colors"
    >
    0208259913
    </a>
  </div>
</div>
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-accent-blue/10 rounded-xl border border-accent-blue/20">
                    <MapPin className="w-5 h-5 text-accent-blue" />
                  </div>
                  <div>
                    <p className="text-xs text-dark-500 mb-0.5">Location</p>
                    <p className="text-sm text-dark-200">Spintex, Ghana 🇬🇭</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div className="bg-dark-800 border border-dark-600 rounded-2xl p-6">
              <h3 className="text-lg font-bold text-dark-50 mb-4">Follow Me</h3>
              <div className="flex gap-3">
                <a
                  href="https://github.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 bg-dark-700/50 rounded-xl border border-dark-600/50 text-dark-400 hover:text-dark-50 transition-all duration-300 hover:-translate-y-1 hover:border-dark-500"
                  title="GitHub"
                >
                  <GithubIcon className="w-5 h-5" />
                </a>
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 bg-dark-700/50 rounded-xl border border-dark-600/50 text-dark-400 hover:text-accent-blue transition-all duration-300 hover:-translate-y-1 hover:border-dark-500"
                  title="LinkedIn"
                >
                  <LinkedinIcon className="w-5 h-5" />
                </a>
                <a
                  href="https://twitter.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 bg-dark-700/50 rounded-xl border border-dark-600/50 text-dark-400 hover:text-accent-blue transition-all duration-300 hover:-translate-y-1 hover:border-dark-500"
                  title="Twitter/X"
                >
                  <TwitterIcon className="w-5 h-5" />
                </a>
              </div>
            </div>

            {/* Terminal-style callout */}
            <div className="bg-dark-800 border border-dark-600 rounded-2xl p-6">
              <div className="flex items-center gap-2 mb-3">
                <div className="flex gap-1.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-accent-red" />
                  <div className="w-2.5 h-2.5 rounded-full bg-accent-orange" />
                  <div className="w-2.5 h-2.5 rounded-full bg-accent-green" />
                </div>
                <span className="text-dark-500 text-xs font-mono">terminal</span>
              </div>
              <div className="font-mono text-sm space-y-1">
                <p><span className="text-accent-green">$</span> <span className="text-dark-300">npx william-ackah-yensu</span></p>
                <p className="text-dark-400">→ Looking for internships & junior roles</p>
                <p className="text-dark-400">→ Open to freelance projects</p>
                <p className="text-dark-400">→ Ready to learn & build! 🚀</p>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className={`lg:col-span-3 transition-all duration-700 delay-300 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <form onSubmit={handleSubmit} className="bg-dark-800 border border-dark-600 rounded-2xl p-8">
              <h3 className="text-lg font-bold text-dark-50 mb-6">Send a Message</h3>

              <div className="space-y-5">
                <div>
                  <label htmlFor="name" className="block text-sm text-dark-300 font-medium mb-2">
                    Name
                  </label>
                  <input
                    id="name"
                    type="text"
                    value={formState.name}
                    onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                    placeholder="John Doe"
                    className="w-full px-4 py-3 bg-dark-700 border border-dark-600 rounded-xl text-dark-200 placeholder-dark-500 focus:outline-none focus:border-accent-green/50 focus:ring-1 focus:ring-accent-green/25 transition-all duration-200"
                    required
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm text-dark-300 font-medium mb-2">
                    Email
                  </label>
                  <input
                    id="email"
                    type="email"
                    value={formState.email}
                    onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                    placeholder="john@example.com"
                    className="w-full px-4 py-3 bg-dark-700 border border-dark-600 rounded-xl text-dark-200 placeholder-dark-500 focus:outline-none focus:border-accent-green/50 focus:ring-1 focus:ring-accent-green/25 transition-all duration-200"
                    required
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm text-dark-300 font-medium mb-2">
                    Message
                  </label>
                  <textarea
                    id="message"
                    value={formState.message}
                    onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                    placeholder="Tell me about your opportunity..."
                    rows={5}
                    className="w-full px-4 py-3 bg-dark-700 border border-dark-600 rounded-xl text-dark-200 placeholder-dark-500 focus:outline-none focus:border-accent-green/50 focus:ring-1 focus:ring-accent-green/25 transition-all duration-200 resize-none"
                    required
                  />
                </div>

                <button
                  type="submit"
                  className="w-full flex items-center justify-center gap-2 px-8 py-3.5 bg-accent-green text-dark-900 font-semibold rounded-xl hover:bg-accent-green/90 transition-all duration-300 hover:shadow-lg hover:shadow-accent-green/25 hover:-translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed"
                  disabled={submitted}
                >
                  {submitted ? (
                    <>
                      <span>✓</span> Message Sent!
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      Send Message
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
