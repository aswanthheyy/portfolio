import { useState } from 'react';
import { ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';
import { useReveal } from '../hooks/useReveal';
import ProjectDrawer from './ProjectDrawer';
import SectionHeader from './SectionHeader';

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);
  const [ref, isVisible] = useReveal();

  return (
    <section id="projects" className="border-t border-[#1F2028] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Projects & Hands-On Labs"
          title="Practical lab practice and academic research."
          subtitle="Applied security lab exercises and collaborative undergraduate project work."
        />

        <div
          ref={ref}
          className={`reveal ${isVisible ? 'is-visible' : ''} grid gap-8 lg:grid-cols-2`}
        >
          {PROJECTS.map((project) => (
            <article
              key={project.id}
              className="dark-card-hover flex flex-col justify-between p-7 sm:p-8"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="rounded-md border border-red-500/30 bg-red-600/12 px-2.5 py-1 text-xs font-medium text-red-300">
                    {project.badge}
                  </span>
                  <span className="text-xs font-medium text-[#A1A1AA]">
                    {project.platform}
                  </span>
                </div>

                <h3 className="mt-5 font-serif text-2xl font-medium tracking-tight text-[#FAFAFA]">
                  {project.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA]">
                  {project.summary}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {project.tools.map((tool) => (
                    <span
                      key={tool}
                      className="rounded-md border border-[#1F2028] bg-[#060608] px-2.5 py-1 font-mono text-xs text-[#E4E4E7]"
                    >
                      {tool}
                    </span>
                  ))}
                </div>

                <div className="mt-6 border-t border-[#1F2028] pt-5">
                  <p className="font-mono text-[11px] font-medium tracking-wider text-[#71717A] uppercase">
                    Key Focus &amp; Highlights
                  </p>
                  <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                    {project.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-xs leading-relaxed text-[#D4D4D8]"
                      >
                        <CheckCircle2
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-red-400"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-7 flex items-center justify-between border-t border-[#1F2028] pt-5">
                <span className="text-xs text-[#71717A]">
                  Documentation &amp; artifact slots ready
                </span>
                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-red-500/35 bg-[#060608] px-4 py-2 text-xs font-medium text-[#F5F5F7] transition-colors hover:border-red-500 hover:bg-red-600 hover:text-white"
                >
                  <span>Project Details</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      <ProjectDrawer
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
