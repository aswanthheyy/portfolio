import { useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowRight, ExternalLink, Mail, MapPin, RotateCcw } from 'lucide-react';
import { ABOUT_CONTENT, HERO_CONTENT, PERSONAL_INFO } from '../data/portfolioData';
import { useReveal } from '../hooks/useReveal';

function easeInOutQuad(x) {
  return x < 0.5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2;
}

export default function IntroShowcase() {
  const stageRef = useRef(null);
  const [scrollT, setScrollT] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);

  const [visibleLines, setVisibleLines] = useState(0);
  const [replayKey, setReplayKey] = useState(0);

  const [bioRef, bioVisible] = useReveal(0.05);
  const [dossierRef, dossierVisible] = useReveal(0.05);

  const totalLines = HERO_CONTENT.terminalBlocks.reduce(
    (sum, block) => sum + 1 + block.output.length,
    0
  );

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setVisibleLines(totalLines);
      return undefined;
    }

    setVisibleLines(0);
    let current = 0;
    const timer = window.setInterval(() => {
      current += 1;
      setVisibleLines(current);
      if (current >= totalLines) {
        window.clearInterval(timer);
      }
    }, 150);

    return () => window.clearInterval(timer);
  }, [replayKey, totalLines]);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mq.matches) {
      setReducedMotion(true);
      setScrollT(1);
      return undefined;
    }

    let rafId = null;

    const measure = () => {
      rafId = null;
      const node = stageRef.current;
      if (!node) return;

      const rect = node.getBoundingClientRect();
      const navbarOffset = 72;
      const scrollable = Math.max(1, node.offsetHeight - window.innerHeight + navbarOffset);
      const raw = (navbarOffset - rect.top) / scrollable;
      const clamped = Math.max(0, Math.min(1, raw));
      setScrollT(clamped);
    };

    const onScroll = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(measure);
      }
    };

    measure();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  // Choreography: Start centered ("MEET" + "ASWANTH P" behind portrait) -> Scroll reveals Hero on left as portrait glides to right side
  const eased = reducedMotion ? 1 : easeInOutQuad(scrollT);
  const portraitLeftPct = 50 + eased * 50; // 50% (center) -> 100% (right side)
  const portraitScale = 1 - eased * 0.04;
  const portraitY = -8 + eased * 8;
  const startCaptionOpacity = reducedMotion ? 0 : Math.max(0, 1 - scrollT * 2.8);
  const startCaptionY = scrollT * 24;
  const behindTextScale = 1 + scrollT * 0.08;
  const heroReveal = reducedMotion ? 1 : Math.max(0, Math.min(1, (scrollT - 0.22) / 0.5));
  const heroTextY = (1 - heroReveal) * 28;

  let runningIndex = 0;

  return (
    <div id="top" className="relative border-b border-[#1F2028]">
      {/* Subtle Crimson Studio Spotlight behind Portrait */}
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_48%_42%_at_50%_20%,rgba(239,68,68,0.08),transparent_72%)]"
        aria-hidden="true"
      />

      {/* DESKTOP (lg+): Start Centered ("MEET" + "ASWANTH P" depth text behind portrait) -> Scroll Glides Portrait to Side */}
      <div ref={stageRef} className="relative hidden lg:block lg:h-[165vh]">
        <div className="sticky top-18 flex h-[calc(100vh-4.5rem)] items-center overflow-hidden">
          <div className="relative mx-auto flex h-full w-full max-w-6xl items-center px-8">
            {/* Start-Screen Depth Typography Layer (Behind Portrait at z-10) */}
            <div
              style={{
                opacity: startCaptionOpacity,
                transform: `translate3d(0, ${startCaptionY.toFixed(1)}px, 0)`,
              }}
              className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center"
              aria-hidden="true"
            >
              <p className="absolute -translate-y-44 font-serif text-2xl tracking-[0.26em] text-red-500 uppercase xl:-translate-y-52 xl:text-3xl">
                Meet
              </p>

              <div
                style={{
                  transform: `scale(${behindTextScale.toFixed(4)})`,
                  WebkitTextStroke: '2.5px #EF4444',
                  color: 'rgba(239, 68, 68, 0.04)',
                }}
                className="translate-y-2 font-sans text-[clamp(4.5rem,11.5vw,9.25rem)] font-black italic leading-none tracking-[0.04em] whitespace-nowrap uppercase select-none xl:translate-y-4"
              >
                ASWANTH P
              </div>
            </div>

            {/* Left Hero Copy (Reveals as user scrolls down) */}
            <div
              style={{
                opacity: heroReveal,
                transform: `translate3d(0, ${heroTextY.toFixed(1)}px, 0)`,
              }}
              className={`relative z-30 w-[56%] pr-8 ${
                heroReveal < 0.15 ? 'pointer-events-none' : 'pointer-events-auto'
              }`}
            >
              <div className="inline-flex items-center gap-2 rounded-full border border-[#1F2028] bg-[#0F1014]/90 px-3.5 py-1.5 text-xs text-[#A1A1AA]">
                <span className="h-2 w-2 rounded-full bg-red-500" aria-hidden="true" />
                <span className="font-medium text-[#F5F5F7]">Cybersecurity Portfolio</span>
                <span className="text-[#2E2F3A]" aria-hidden="true">&middot;</span>
                <span className="inline-flex items-center gap-1">
                  <MapPin className="h-3 w-3 text-red-400" aria-hidden="true" />
                  {PERSONAL_INFO.location}
                </span>
              </div>

              <h1 className="mt-6 font-serif text-5xl font-medium tracking-tight text-[#FAFAFA] xl:text-[3.5rem] xl:leading-[1.08]">
                Hi, I&apos;m <span className="italic text-red-400">Aswanth P.</span>
              </h1>

              <p className="mt-3 font-mono text-xs tracking-wide text-[#D4D4D8] xl:text-sm">
                {PERSONAL_INFO.title}
              </p>

              <p className="mt-4 font-serif text-xl italic text-red-400 xl:text-2xl">
                {HERO_CONTENT.subtitle}
              </p>

              <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#A1A1AA] xl:text-base">
                {HERO_CONTENT.supportingText}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href="#projects"
                  className="inline-flex items-center gap-2 rounded-lg bg-red-600 px-5 py-3 text-xs font-semibold text-white transition-colors hover:bg-red-500"
                >
                  <span>View My Projects</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>

                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 rounded-lg border border-[#2E2F3A] bg-[#0F1014] px-5 py-3 text-xs font-medium text-[#F5F5F7] transition-colors hover:border-red-500/50 hover:text-red-300"
                >
                  <Mail className="h-3.5 w-3.5 text-red-400" aria-hidden="true" />
                  <span>Contact Me</span>
                </a>

                <a
                  href={PERSONAL_INFO.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg px-3 py-3 text-xs font-medium text-[#A1A1AA] transition-colors hover:text-red-400"
                >
                  <span>LinkedIn</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>

                <a
                  href={PERSONAL_INFO.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg px-3 py-3 text-xs font-medium text-[#A1A1AA] transition-colors hover:text-red-400"
                >
                  <span>GitHub</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>

                <a
                  href={PERSONAL_INFO.medium}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg px-3 py-3 text-xs font-medium text-[#A1A1AA] transition-colors hover:text-red-400"
                >
                  <span>Medium</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Frameless Transparent Portrait Cutout (In Front at z-20): Starts Centered -> Glides to Right Side */}
            <div
              style={{
                left: `${portraitLeftPct.toFixed(2)}%`,
                transform: `translate3d(-${portraitLeftPct.toFixed(2)}%, ${portraitY.toFixed(1)}px, 0)`,
              }}
              className="absolute z-20 flex w-[380px] flex-col items-center xl:w-[460px]"
            >
              <div
                style={{
                  transform: `scale(${portraitScale.toFixed(4)})`,
                }}
                className="relative w-full"
              >
                <div className="relative aspect-square">
                  <img
                    src="/aswanth-cutout.png"
                    alt="Monochrome portrait of Aswanth P"
                    className="h-full w-full object-contain drop-shadow-[0_12px_28px_rgba(0,0,0,0.85)]"
                  />
                </div>
              </div>

              {/* Start-Screen Bottom Cue */}
              <div
                style={{
                  opacity: startCaptionOpacity,
                  transform: `translate3d(0, ${startCaptionY.toFixed(1)}px, 0)`,
                }}
                className={`-mt-4 w-[520px] text-center ${
                  startCaptionOpacity < 0.1 ? 'pointer-events-none' : 'pointer-events-auto'
                }`}
              >
                <p className="font-mono text-[11px] font-medium tracking-[0.24em] text-red-400 uppercase">
                  Introduction
                </p>
                <p className="mt-2 text-xs text-[#A1A1AA] sm:text-sm">
                  Cybersecurity Aspirant &middot; B.Sc. Physics &middot; OCSP
                </p>
                <a
                  href="#about"
                  className="mt-4 inline-flex items-center gap-1.5 font-mono text-[11px] tracking-wider text-[#71717A] uppercase transition-colors hover:text-red-400"
                >
                  <span>Scroll to explore</span>
                  <ArrowDown className="h-3.5 w-3.5 animate-bounce" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* MOBILE / TABLET (< lg): Depth Text Behind Cutout Portrait -> Intro & Actions Below */}
      <div className="relative overflow-hidden px-4 pt-10 pb-10 sm:px-6 lg:hidden">
        <div className="mx-auto max-w-2xl">
          <div className="relative flex flex-col items-center text-center">
            <p className="-mb-10 font-serif text-xl tracking-[0.24em] text-red-500 uppercase">
              Meet
            </p>

            <div className="relative flex w-full items-center justify-center">
              {/* Depth Text Behind Portrait */}
              <div
                style={{
                  WebkitTextStroke: '1.8px #EF4444',
                  color: 'rgba(239, 68, 68, 0.04)',
                }}
                className="pointer-events-none absolute z-10 translate-y-7 font-sans text-[clamp(2.75rem,13.5vw,5rem)] font-black italic leading-none tracking-[0.04em] whitespace-nowrap uppercase select-none"
                aria-hidden="true"
              >
                ASWANTH P
              </div>

              {/* Transparent Cutout In Front */}
              <div className="relative z-20 mx-auto w-[300px] sm:w-[340px]">
                <div className="relative aspect-square">
                  <img
                    src="/aswanth-cutout.png"
                    alt="Monochrome portrait of Aswanth P"
                    className="h-full w-full object-contain drop-shadow-[0_10px_24px_rgba(0,0,0,0.85)]"
                  />
                </div>
              </div>
            </div>

            <p className="-mt-2 font-mono text-[11px] font-medium tracking-[0.22em] text-red-400 uppercase">
              Introduction
            </p>
            <h1 className="sr-only">Meet Mr. Aswanth P</h1>
            <p className="mt-1.5 text-sm text-[#A1A1AA]">
              Physics-trained analytical thinking applied to cybersecurity fundamentals.
            </p>
          </div>

          <div className="mt-10 border-t border-[#1F2028] pt-8">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#1F2028] bg-[#0F1014]/90 px-3 py-1 text-xs text-[#A1A1AA]">
              <span className="h-2 w-2 rounded-full bg-red-500" aria-hidden="true" />
              <span>{PERSONAL_INFO.location}</span>
            </div>

            <h2 className="mt-4 font-serif text-3xl font-medium tracking-tight text-[#FAFAFA]">
              {HERO_CONTENT.heading}
            </h2>

            <p className="mt-2 font-mono text-xs text-[#D4D4D8]">{PERSONAL_INFO.title}</p>

            <p className="mt-3 font-serif text-lg italic text-red-400">
              {HERO_CONTENT.subtitle}
            </p>

            <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA]">
              {HERO_CONTENT.supportingText}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-lg bg-red-600 px-5 py-2.5 text-xs font-semibold text-white"
              >
                <span>View My Projects</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-lg border border-[#2E2F3A] bg-[#0F1014] px-5 py-2.5 text-xs font-medium text-[#F5F5F7]"
              >
                <Mail className="h-3.5 w-3.5 text-red-400" aria-hidden="true" />
                <span>Contact Me</span>
              </a>

              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-2.5 py-2.5 text-xs font-medium text-[#A1A1AA]"
              >
                <span>LinkedIn</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>

              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-2.5 py-2.5 text-xs font-medium text-[#A1A1AA]"
              >
                <span>GitHub</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>

              <a
                href={PERSONAL_INFO.medium}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-2.5 py-2.5 text-xs font-medium text-[#A1A1AA]"
              >
                <span>Medium</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* ABOUT NARRATIVE, TERMINAL STRIP & PROFILE OVERVIEW */}
      <div
        id="about"
        className="relative z-10 mx-auto max-w-6xl px-4 pb-20 sm:px-6 lg:px-8 lg:pt-8 lg:pb-24"
      >
        <div className="grid gap-8 lg:grid-cols-12">
          {/* Left 7 Cols */}
          <div
            ref={bioRef}
            className={`reveal ${bioVisible ? 'is-visible' : ''} space-y-6 lg:col-span-7`}
          >
            <div className="dark-card space-y-4 p-7 sm:p-9">
              <div className="flex items-center justify-between border-b border-[#1F2028] pb-4">
                <h3 className="font-serif text-2xl font-medium text-[#FAFAFA]">
                  About Mr. Aswanth P
                </h3>
                <span className="font-mono text-[11px] text-red-400">
                  {PERSONAL_INFO.location}
                </span>
              </div>

              {ABOUT_CONTENT.paragraphs.map((paragraph, idx) => (
                <p
                  key={idx}
                  className="font-serif text-base leading-relaxed text-[#D4D4D8] sm:text-[17px] sm:leading-7"
                >
                  {paragraph}
                </p>
              ))}
            </div>

            {/* Black & Red Terminal Readout */}
            <div className="overflow-hidden rounded-xl border border-[#1F2028] bg-[#090A0D] shadow-lg">
              <div className="flex items-center justify-between border-b border-[#1F2028] bg-[#0F1014] px-5 py-2.5">
                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-red-500" aria-hidden="true" />
                  <span className="font-mono text-xs text-[#A1A1AA]">
                    {PERSONAL_INFO.handle}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setReplayKey((k) => k + 1)}
                  aria-label="Replay terminal session"
                  className="inline-flex items-center gap-1 font-mono text-[11px] text-[#71717A] transition-colors hover:text-red-400"
                >
                  <RotateCcw className="h-3 w-3" aria-hidden="true" />
                  <span>Replay</span>
                </button>
              </div>

              <div className="grid gap-4 p-5 font-mono text-xs leading-relaxed sm:grid-cols-3">
                {HERO_CONTENT.terminalBlocks.map((block) => {
                  const cmdLineIdx = runningIndex;
                  runningIndex += 1;
                  const showCmd = visibleLines > cmdLineIdx;

                  return (
                    <div key={block.command} className="space-y-1">
                      {showCmd && (
                        <div className="flex items-center gap-1">
                          <span className="text-red-500">$</span>
                          <span className="text-[#FAFAFA]">{block.command}</span>
                        </div>
                      )}
                      {block.output.map((line) => {
                        const outIdx = runningIndex;
                        runningIndex += 1;
                        if (visibleLines <= outIdx) return null;
                        return (
                          <div key={line} className="text-[#D4D4D8]">
                            {line}
                          </div>
                        );
                      })}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right 5 Cols: Profile Overview */}
          <div
            ref={dossierRef}
            style={{ transitionDelay: '90ms' }}
            className={`reveal ${dossierVisible ? 'is-visible' : ''} dark-card flex flex-col justify-between p-7 sm:p-9 lg:col-span-5`}
          >
            <div>
              <h3 className="font-mono text-xs font-medium tracking-widest text-red-400 uppercase">
                Profile Overview
              </h3>

              <dl className="mt-5 divide-y divide-[#1F2028]">
                {ABOUT_CONTENT.snapshot.map((item) => (
                  <div key={item.label} className="py-3.5 first:pt-0 last:pb-0">
                    <dt className="text-xs font-medium text-[#71717A]">{item.label}</dt>
                    <dd className="mt-1 text-sm font-medium text-[#F5F5F7]">
                      {item.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="mt-6 border-t border-[#1F2028] pt-5">
              <p className="text-xs font-medium text-[#71717A]">
                Open to Entry-Level Opportunities
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {PERSONAL_INFO.targetRoles.map((role) => (
                  <span
                    key={role}
                    className="rounded-md border border-[#1F2028] bg-[#060608] px-2.5 py-1 text-xs font-medium text-[#D4D4D8]"
                  >
                    {role}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
