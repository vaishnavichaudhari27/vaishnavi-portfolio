import { ArrowUp, Mail } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './SocialIcons';
import { PERSONAL_INFO } from '../data/portfolioData';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-purple-500/15 bg-[#06070c]/90 py-10 backdrop-blur-lg">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-5 sm:flex-row sm:px-8">
        <div className="text-center sm:text-left">
          <p className="font-display text-lg font-bold text-white">
            {PERSONAL_INFO.name}
          </p>
          <p className="text-xs font-medium text-purple-300">
            {PERSONAL_INFO.title}
          </p>
          <p className="mt-1.5 text-xs text-slate-400">
            &copy; {currentYear} {PERSONAL_INFO.name}. All rights reserved.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <a
            href={PERSONAL_INFO.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-[#101323] text-slate-300 transition hover:border-purple-400/60 hover:text-white"
          >
            <GithubIcon className="h-4 w-4" />
          </a>
          <a
            href={PERSONAL_INFO.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-[#101323] text-slate-300 transition hover:border-sky-400/60 hover:text-white"
          >
            <LinkedinIcon className="h-4 w-4" />
          </a>
          <a
            href={PERSONAL_INFO.emailHref}
            aria-label="Email"
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-[#101323] text-slate-300 transition hover:border-purple-400/60 hover:text-white"
          >
            <Mail className="h-4 w-4" />
          </a>

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="ml-2 inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-purple-500/35 bg-purple-500/10 px-3.5 py-2.5 text-xs font-semibold text-purple-200 transition hover:border-sky-400/60 hover:bg-purple-500/20 hover:text-white"
          >
            <ArrowUp className="h-4 w-4" />
            <span>Top</span>
          </button>
        </div>
      </div>
    </footer>
  );
}
