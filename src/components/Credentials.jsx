import { Award, Calendar, GraduationCap, ImageIcon, MapPin } from 'lucide-react';
import { CERTIFICATIONS, EDUCATION } from '../data/portfolioData';
import { useReveal } from '../hooks/useReveal';
import SectionHeader from './SectionHeader';

export default function Credentials() {
  const [certRef, certVisible] = useReveal();
  const [eduRef, eduVisible] = useReveal();

  return (
    <>
      {/* Certifications */}
      <section
        id="certifications"
        className="border-t border-[#1F2028] bg-[#090A0D] py-20 sm:py-24"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Certifications"
            title="Foundational security training."
            subtitle="Structured coursework covering offensive and defensive security labs and tools."
          />

          <div
            ref={certRef}
            className={`reveal ${certVisible ? 'is-visible' : ''} space-y-6`}
          >
            {CERTIFICATIONS.map((cert) => (
              <div
                key={cert.id}
                className="dark-card grid gap-8 p-6 sm:p-8 lg:grid-cols-12 lg:items-center"
              >
                <div className="lg:col-span-7">
                  <div className="inline-flex items-center gap-2 rounded-md border border-red-500/30 bg-red-600/12 px-3 py-1 text-xs font-medium text-red-300">
                    <Award className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{cert.code}</span>
                  </div>

                  <h3 className="mt-4 font-serif text-2xl font-medium text-[#FAFAFA]">
                    {cert.code} &mdash; {cert.title}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-red-400">
                    {cert.organization}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA]">
                    {cert.description}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {cert.highlights.map((item) => (
                      <span
                        key={item}
                        className="rounded-md border border-[#1F2028] bg-[#060608] px-3 py-1 text-xs text-[#D4D4D8]"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Certificate Image Placeholder */}
                <div className="lg:col-span-5">
                  <div className="flex aspect-[16/10] flex-col items-center justify-center rounded-xl border border-dashed border-[#2E2F3A] bg-[#060608] p-6 text-center">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#1F2028] bg-[#0F1014] text-red-400">
                      <ImageIcon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <p className="mt-3 text-xs font-medium text-[#E4E4E7]">
                      Certificate Image Placeholder
                    </p>
                    <p className="mt-1 max-w-xs text-xs text-[#71717A]">
                      Reserved for {cert.code} certificate from {cert.organization}.
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Education */}
      <section id="education" className="border-t border-[#1F2028] py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Education"
            title="Academic foundation."
            subtitle="Undergraduate physics training supporting quantitative analysis and problem solving."
          />

          <div
            ref={eduRef}
            className={`reveal ${eduVisible ? 'is-visible' : ''} relative pl-6 before:absolute before:top-2 before:bottom-2 before:left-2 before:w-px before:bg-[#1F2028]`}
          >
            {EDUCATION.map((edu) => (
              <div key={edu.id} className="dark-card-hover relative p-6 sm:p-8">
                <span
                  className="absolute top-8 -left-[21px] flex h-3 w-3 items-center justify-center rounded-full border border-red-500 bg-[#060608]"
                  aria-hidden="true"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-red-500" />
                </span>

                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                  <div>
                    <div className="inline-flex items-center gap-2 text-xs font-medium text-red-400">
                      <GraduationCap className="h-4 w-4" aria-hidden="true" />
                      <span>Undergraduate Degree</span>
                    </div>
                    <h3 className="mt-2 font-serif text-2xl font-medium text-[#FAFAFA]">
                      {edu.degree}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-[#D4D4D8]">
                      {edu.institution}
                    </p>
                    <p className="mt-1 inline-flex items-center gap-1.5 text-xs text-[#A1A1AA]">
                      <MapPin className="h-3.5 w-3.5 text-[#71717A]" aria-hidden="true" />
                      <span>{edu.university}</span>
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2 sm:flex-col sm:items-end">
                    <span className="inline-flex items-center gap-1.5 rounded-md border border-[#1F2028] bg-[#060608] px-3 py-1 font-mono text-xs font-medium text-[#D4D4D8]">
                      <Calendar className="h-3.5 w-3.5 text-red-400" aria-hidden="true" />
                      <span>{edu.duration}</span>
                    </span>
                    <span className="rounded-md border border-red-500/30 bg-red-600/12 px-3 py-1 font-mono text-xs font-medium text-red-300">
                      CGPA: {edu.cgpa}
                    </span>
                  </div>
                </div>

                <ul className="mt-6 space-y-2 border-t border-[#1F2028] pt-5">
                  {edu.highlights.map((note) => (
                    <li
                      key={note}
                      className="flex items-start gap-2.5 text-sm text-[#A1A1AA]"
                    >
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-red-500"
                        aria-hidden="true"
                      />
                      <span>{note}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
