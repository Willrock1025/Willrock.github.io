import { Heart } from 'lucide-react';
import GithubIcon from './GithubIcon';

export default function Footer() {
  return (
    <footer className="border-t border-dark-700 py-12">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo */}
          <a href="#" className="flex items-center gap-3">
            <GithubIcon className="w-6 h-6 text-accent-green" />
            <span className="text-sm font-bold text-dark-200 tracking-tight">
              william<span className="text-accent-green">.dev</span>
            </span>
          </a>

          {/* Center Text */}
          <p className="flex items-center gap-1.5 text-sm text-dark-400">
            Built with <Heart className="w-4 h-4 text-accent-red fill-accent-red" /> using React & Tailwind CSS
          </p>

          {/* Copyright */}
          <p className="text-sm text-dark-500">
            © {new Date().getFullYear()} William Ackah-Yensu
          </p>
        </div>
      </div>
    </footer>
  );
}
