import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { X, ChevronLeft, ChevronRight, MapPin, Calendar } from "lucide-react";
import { thumbnailForImage } from "@/lib/images";

export type LightboxProject = {
  title: string;
  place: string;
  year: string;
  tag: string;
  description?: string;
  images: string[];
};

const EASE = [0.22, 1, 0.36, 1] as const;
const SWIPE_THRESHOLD_PX = 50;

export function ProjectLightbox({
  project,
  initialIndex = 0,
  onClose,
}: {
  project: LightboxProject | null;
  initialIndex?: number;
  onClose: () => void;
}) {
  const [i, setI] = useState(initialIndex);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const touchStartX = useRef<number | null>(null);

  useEffect(() => {
    if (!project) return;
    const bounded = Math.max(0, Math.min(initialIndex, project.images.length - 1));
    setI(bounded);
  }, [project, initialIndex]);

  useEffect(() => {
    if (!project) return;
    const previouslyFocused = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") setI((p) => (p + 1) % project.images.length);
      if (e.key === "ArrowLeft")
        setI((p) => (p - 1 + project.images.length) % project.images.length);
      if (e.key === "Tab" && dialogRef.current) {
        const buttons = Array.from(
          dialogRef.current.querySelectorAll<HTMLButtonElement>("button"),
        );
        const first = buttons[0];
        const last = buttons[buttons.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last?.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first?.focus();
        }
      }
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKey);
      previouslyFocused?.focus();
    };
  }, [project, onClose]);

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (!project || touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = endX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(delta) < SWIPE_THRESHOLD_PX) return;
    if (delta < 0) {
      setI((p) => (p + 1) % project.images.length);
    } else {
      setI((p) => (p - 1 + project.images.length) % project.images.length);
    }
  };

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          key="lb"
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-label={`${project.title} gallery`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4, ease: EASE }}
          className="fixed inset-0 z-[80] bg-[color:var(--midnight)]/96 backdrop-blur-2xl"
        >
          <div className="absolute inset-0 ambient-glow opacity-40 pointer-events-none" />
          <div className="absolute inset-0 grain pointer-events-none" />

          {/* Top bar */}
          <div className="relative z-10 flex items-start justify-between gap-6 px-5 md:px-10 pt-6 md:pt-8">
            <motion.div
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.08, duration: 0.6, ease: EASE }}
              className="text-ivory max-w-2xl"
            >
              <p className="eyebrow text-[color:var(--gold)]">{project.tag}</p>
              <h3 className="mt-2 font-display text-2xl md:text-4xl text-balance leading-tight">
                {project.title}
              </h3>
              <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-1 text-xs text-ivory/65 uppercase tracking-[0.22em]">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin size={12} className="text-[color:var(--gold)]" /> {project.place}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Calendar size={12} className="text-[color:var(--gold)]" /> {project.year}
                </span>
              </div>
            </motion.div>

            <button
              ref={closeRef}
              onClick={onClose}
              aria-label="Close gallery"
              className="group grid place-items-center h-11 w-11 rounded-full border border-[color:var(--gold)]/40 text-[color:var(--gold)] hover:bg-[color:var(--gold)] hover:text-[color:var(--midnight)] transition-colors"
            >
              <X
                size={18}
                className="transition-transform group-hover:rotate-90 duration-500"
              />
            </button>
          </div>

          {/* Main image */}
          <div
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            className="relative h-[calc(100svh-220px)] md:h-[calc(100svh-240px)] mt-6 mx-5 md:mx-10 overflow-hidden bg-[color:var(--midnight)] touch-pan-y"
          >
            <AnimatePresence mode="wait">
              <motion.img
                key={project.images[i]}
                src={project.images[i]}
                alt={`${project.title} - ${i + 1}`}
                initial={{ opacity: 0, scale: 1.03 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.99 }}
                transition={{ duration: 0.55, ease: EASE }}
                className="absolute inset-0 h-full w-full object-contain"
                decoding="async"
              />
            </AnimatePresence>
            <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-[color:var(--gold)]/20" />
            <span className="pointer-events-none absolute top-3 left-3 h-5 w-5 border-t border-l border-[color:var(--gold)]/70" />
            <span className="pointer-events-none absolute top-3 right-3 h-5 w-5 border-t border-r border-[color:var(--gold)]/70" />
            <span className="pointer-events-none absolute bottom-3 left-3 h-5 w-5 border-b border-l border-[color:var(--gold)]/70" />
            <span className="pointer-events-none absolute bottom-3 right-3 h-5 w-5 border-b border-r border-[color:var(--gold)]/70" />

            {project.images.length > 1 && (
              <>
                <button
                  onClick={() =>
                    setI((p) => (p - 1 + project.images.length) % project.images.length)
                  }
                  aria-label="Previous"
                  className="absolute left-3 md:left-5 top-1/2 -translate-y-1/2 grid place-items-center h-12 w-12 rounded-full bg-[color:var(--midnight)]/70 backdrop-blur border border-[color:var(--gold)]/40 text-[color:var(--gold)] hover:bg-[color:var(--gold)] hover:text-[color:var(--midnight)] transition-colors"
                >
                  <ChevronLeft size={22} />
                </button>
                <button
                  onClick={() => setI((p) => (p + 1) % project.images.length)}
                  aria-label="Next"
                  className="absolute right-3 md:right-5 top-1/2 -translate-y-1/2 grid place-items-center h-12 w-12 rounded-full bg-[color:var(--midnight)]/70 backdrop-blur border border-[color:var(--gold)]/40 text-[color:var(--gold)] hover:bg-[color:var(--gold)] hover:text-[color:var(--midnight)] transition-colors"
                >
                  <ChevronRight size={22} />
                </button>
              </>
            )}

            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 font-display text-[color:var(--champagne)] text-sm tracking-[0.3em]">
              {String(i + 1).padStart(2, "0")}{" "}
              <span className="text-[color:var(--gold)]/60">/</span>{" "}
              {String(project.images.length).padStart(2, "0")}
            </div>
          </div>

          {/* Thumbnails */}
          {project.images.length > 1 && (
            <div className="absolute bottom-5 left-0 right-0 px-5 md:px-10">
              <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-none">
                {project.images.map((src, idx) => (
                  <button
                    key={src + idx}
                    onClick={() => setI(idx)}
                    aria-label={`View photo ${idx + 1} of ${project.images.length}`}
                    aria-current={idx === i ? "true" : undefined}
                    className={`relative shrink-0 h-14 w-20 md:h-16 md:w-24 overflow-hidden border transition-all bg-[color:var(--midnight)] ${
                      idx === i
                        ? "border-[color:var(--gold)] opacity-100"
                        : "border-transparent opacity-50 hover:opacity-90"
                    }`}
                  >
                    <img
                      src={thumbnailForImage(src)}
                      alt=""
                      className="h-full w-full object-contain"
                      loading="lazy"
                      decoding="async"
                    />
                  </button>
                ))}
              </div>
            </div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
