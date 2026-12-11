import { useEffect, useState } from 'react';
import { CheckCircle2, FileText, FolderGit2, Image, X } from 'lucide-react';

export default function ProjectDrawer({ project, onClose }) {
  const [activeTab, setActiveTab] = useState('overview');

  useEffect(() => {
    setActiveTab('overview');
  }, [project]);

  useEffect(() => {
    if (!project) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [project, onClose]);

  if (!project) return null;

  const tabs = [
    { id: 'overview', label: 'Overview' },
    { id: 'takeaways', label: 'Key Takeaways' },
    { id: 'artifacts', label: 'Artifacts & Links' },
  ];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-drawer-title"
      className="fixed inset-0 z-50 flex justify-end bg-black/80 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="flex h-full w-full max-w-xl flex-col border-l border-[#1F2028] bg-[#090A0D] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-[#1F2028] bg-[#0F1014] px-6 py-5">
          <div>
            <p className="text-xs font-medium text-red-400">{project.platform}</p>
            <h3
              id="project-drawer-title"
              className="mt-1 font-serif text-2xl font-medium text-[#FAFAFA]"
            >
              {project.title}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="rounded-lg border border-[#1F2028] bg-[#060608] p-2 text-[#A1A1AA] transition-colors hover:border-red-500/45 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div
          role="tablist"
          aria-label="Project detail tabs"
          className="flex gap-2 border-b border-[#1F2028] bg-[#0F1014] px-6"
        >
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={activeTab === tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`border-b-2 px-3 py-3 text-xs font-medium transition-colors ${
                activeTab === tab.id
                  ? 'border-red-500 text-red-300'
                  : 'border-transparent text-[#A1A1AA] hover:text-[#F5F5F7]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          {activeTab === 'overview' && (
            <div className="space-y-6">
              <div className="dark-card p-5">
                <h4 className="font-mono text-[11px] font-medium tracking-wider text-[#71717A] uppercase">
                  Approach &amp; Summary
                </h4>
                <p className="mt-2.5 text-sm leading-relaxed text-[#D4D4D8]">
                  {project.details.overview}
                </p>
              </div>

              <div className="dark-card p-5">
                <h4 className="font-mono text-[11px] font-medium tracking-wider text-[#71717A] uppercase">
                  Tools &amp; Components
                </h4>
                <div className="mt-3 flex flex-wrap gap-2">
                  {project.tools.map((tool) => (
                    <span
                      key={tool}
                      className="rounded-md border border-[#1F2028] bg-[#060608] px-2.5 py-1 font-mono text-xs text-red-300"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>

              <div className="dark-card p-5">
                <h4 className="font-mono text-[11px] font-medium tracking-wider text-[#71717A] uppercase">
                  Topics Covered
                </h4>
                <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                  {project.highlights.map((topic) => (
                    <li
                      key={topic}
                      className="flex items-start gap-2 rounded-lg border border-[#1F2028] bg-[#060608]/80 p-2.5 text-xs text-[#D4D4D8]"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-red-400"
                        aria-hidden="true"
                      />
                      <span>{topic}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          {activeTab === 'takeaways' && (
            <div className="space-y-3">
              {project.details.takeaways.map((item) => (
                <div
                  key={item}
                  className="dark-card p-4 text-sm leading-relaxed text-[#D4D4D8]"
                >
                  {item}
                </div>
              ))}
            </div>
          )}

          {activeTab === 'artifacts' && (
            <div className="space-y-4">
              <div className="rounded-xl border border-dashed border-[#2E2F3A] bg-[#0F1014]/70 p-5">
                <div className="flex items-center gap-2 text-xs font-semibold text-[#F5F5F7]">
                  <Image className="h-4 w-4 text-red-400" aria-hidden="true" />
                  <span>Screenshots</span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-[#A1A1AA]">
                  {project.details.placeholders.screenshots}
                </p>
              </div>

              <div className="rounded-xl border border-dashed border-[#2E2F3A] bg-[#0F1014]/70 p-5">
                <div className="flex items-center gap-2 text-xs font-semibold text-[#F5F5F7]">
                  <FileText className="h-4 w-4 text-red-400" aria-hidden="true" />
                  <span>Technical Documentation</span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-[#A1A1AA]">
                  {project.details.placeholders.documentation}
                </p>
              </div>

              <div className="dark-card flex items-center justify-between gap-3 p-4">
                <div className="flex items-start gap-2.5 text-xs text-[#A1A1AA]">
                  <FolderGit2
                    className="mt-0.5 h-4 w-4 shrink-0 text-red-400"
                    aria-hidden="true"
                  />
                  <span>{project.details.placeholders.github}</span>
                </div>
                <span className="shrink-0 rounded-md border border-[#1F2028] bg-[#060608] px-2.5 py-1 text-[11px] text-[#71717A]">
                  Upcoming
                </span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
