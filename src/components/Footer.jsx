import { ArrowUp, ExternalLink, Mail } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[#1F2028] bg-[#060608] py-9">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <div>
          <p className="font-serif text-lg font-medium text-[#F5F5F7]">
            {PERSONAL_INFO.name}{' '}
            <span className="text-red-500/70">&middot;</span>{' '}
            <span className="font-sans text-xs font-normal text-[#A1A1AA]">
              Cybersecurity Aspirant
            </span>
          </p>
          <p className="mt-1 text-xs text-[#71717A]">
            &copy; {year} {PERSONAL_INFO.name}. All rights reserved.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4 text-xs">
          <a
            href={`mailto:${PERSONAL_INFO.email}`}
            className="inline-flex items-center gap-1.5 text-[#A1A1AA] transition-colors hover:text-red-300"
          >
            <Mail className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Email</span>
          </a>

          <a
            href={PERSONAL_INFO.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-[#A1A1AA] transition-colors hover:text-red-300"
          >
            <span>LinkedIn</span>
            <ExternalLink className="h-3 w-3" aria-hidden="true" />
          </a>

          <a
            href={PERSONAL_INFO.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-[#A1A1AA] transition-colors hover:text-red-300"
          >
            <span>GitHub</span>
            <ExternalLink className="h-3 w-3" aria-hidden="true" />
          </a>

          <a
            href={PERSONAL_INFO.medium}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-[#A1A1AA] transition-colors hover:text-red-300"
          >
            <span>Medium</span>
            <ExternalLink className="h-3 w-3" aria-hidden="true" />
          </a>

          <a
            href="#top"
            className="inline-flex items-center gap-1 rounded-md border border-[#1F2028] bg-[#0F1014] px-3 py-1.5 text-[#D4D4D8] transition-colors hover:border-red-500/50 hover:text-white"
          >
            <ArrowUp className="h-3 w-3" aria-hidden="true" />
            <span>Back to top</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
