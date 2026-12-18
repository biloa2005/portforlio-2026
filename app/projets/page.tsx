"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowDown, ArrowUpRight, ChevronLeft, ChevronRight, Images, Sparkles, X } from "lucide-react";
import { A11y, Keyboard, Navigation, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import Navbar from "../components/accueil/Navbar";
import Footer from "../components/accueil/Footer";
import { projects } from "../data/projects";
import type { PortfolioProject } from "../data/projects";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const filters = [
  { label: "Tous", value: "all" },
  { label: "Web", value: "web" },
  { label: "Applications", value: "application" },
] as const;

export default function ProjectsPage() {
  const [activeFilter, setActiveFilter] = useState<(typeof filters)[number]["value"]>("all");
  const [galleryProject, setGalleryProject] = useState<PortfolioProject | null>(null);
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const visibleProjects = projects.filter(
    (project) => activeFilter === "all" || project.type === activeFilter,
  );

  useEffect(() => {
    if (!galleryProject) return;

    const previousOverflow = document.body.style.overflow;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setGalleryProject(null);
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", closeOnEscape);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [galleryProject]);

  return (
    <div className="min-h-screen bg-zinc-950 text-white">
      <Navbar />
      <main>
        <section className="relative overflow-hidden border-b border-zinc-800/80">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_75%_20%,rgba(99,102,241,0.12),transparent_38%)]" />
          <div className="relative mx-auto max-w-7xl px-4 pb-16 pt-20 sm:px-6 sm:pb-20 sm:pt-28 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="max-w-3xl"
            >
              <p className="mb-6 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-indigo-300">
                <Sparkles className="h-4 w-4" /> Portfolio · Sélection
              </p>
              <h1 className="text-4xl font-semibold leading-tight tracking-tight sm:text-6xl">
                Des idées qui prennent
                <span className="block text-zinc-500">forme et fonction.</span>
              </h1>
              <p className="mt-6 max-w-xl text-base leading-7 text-zinc-400 sm:text-lg">
                Une sélection de plateformes et d’applications conçues pour résoudre des problèmes concrets.
              </p>
              <a
                href="#collection"
                className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-white transition-colors hover:text-indigo-300"
              >
                Explorer les projets <ArrowDown className="h-4 w-4" />
              </a>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.25, duration: 0.7 }}
              className="absolute bottom-10 right-8 hidden text-right sm:block"
            >
              <p className="font-mono text-5xl font-semibold text-zinc-700">0{projects.length}</p>
              <p className="mt-1 text-xs uppercase tracking-widest text-zinc-500">Projets présentés</p>
            </motion.div>
          </div>
        </section>

        <section id="collection" className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <div className="mb-10 flex flex-col gap-6 border-b border-zinc-800 pb-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm text-zinc-500">Réalisations sélectionnées</p>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">La collection</h2>
            </div>
            <div className="flex gap-1" role="group" aria-label="Filtrer les projets">
              {filters.map((filter) => (
                <button
                  key={filter.value}
                  type="button"
                  onClick={() => setActiveFilter(filter.value)}
                  aria-pressed={activeFilter === filter.value}
                  className={`rounded-md px-4 py-2 text-sm transition-colors ${
                    activeFilter === filter.value
                      ? "bg-white text-zinc-950"
                      : "text-zinc-400 hover:bg-zinc-900 hover:text-white"
                  }`}
                >
                  {filter.label}
                </button>
              ))}
            </div>
          </div>

          <motion.div layout className="grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-2">
            <AnimatePresence mode="popLayout">
              {visibleProjects.map((project, index) => {
                const Icon = project.icon;
                const hasPreview = project.showPreviewButton && project.link !== "#";

                return (
                  <motion.article
                    key={project.title}
                    layout
                    initial={{ opacity: 0, y: 28 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 16 }}
                    transition={{ duration: 0.45, delay: index * 0.07, layout: { duration: 0.35 } }}
                    className="group"
                  >
                    <button
                      type="button"
                      onClick={() => {
                        setActiveImageIndex(0);
                        setGalleryProject(project);
                      }}
                      aria-label={`Ouvrir la galerie d’images de ${project.title}`}
                      className="group/image relative block aspect-[1.55] w-full overflow-hidden bg-zinc-900 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-indigo-400"
                    >
                      <Image
                        src={project.images[0]}
                        alt={`Aperçu de ${project.title}`}
                        fill
                        priority={index < 2}
                        sizes="(max-width: 768px) 100vw, 50vw"
                        className="object-cover transition-transform duration-700 ease-out group-hover/image:scale-[1.04]"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20" />
                      <div className="pointer-events-none absolute left-5 top-5 inline-flex items-center gap-2 border border-white/15 bg-black/55 px-3 py-1.5 text-xs text-white backdrop-blur-md">
                        <Icon className="h-3.5 w-3.5 text-indigo-300" /> {project.category}
                      </div>
                      <span className="pointer-events-none absolute bottom-5 left-5 inline-flex items-center gap-2 text-xs font-medium text-white opacity-90 transition-opacity group-hover/image:opacity-100">
                        <Images className="h-4 w-4" /> Voir les {project.images.length} images
                      </span>
                      <span className="pointer-events-none absolute bottom-5 right-5 font-mono text-xs text-white/75">
                        0{index + 1} / 0{visibleProjects.length}
                      </span>
                    </button>

                    <div className="flex flex-col gap-5 pt-5 sm:flex-row sm:items-start sm:justify-between">
                      <div className="max-w-xl">
                        <h3 className="text-xl font-semibold text-white transition-colors group-hover:text-indigo-200 sm:text-2xl">
                          {project.title}
                        </h3>
                        <p className="mt-2 text-sm leading-6 text-zinc-400">{project.description}</p>
                        <div className="mt-4 flex flex-wrap gap-x-3 gap-y-2">
                          {project.tags.map((tag) => (
                            <span key={tag} className="font-mono text-xs text-zinc-500">{tag}</span>
                          ))}
                        </div>
                      </div>
                      {hasPreview && (
                        <Link
                          href={project.link}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex shrink-0 items-center gap-2 text-sm font-medium text-white transition-colors hover:text-indigo-300"
                        >
                          Visiter <ArrowUpRight className="h-4 w-4" />
                        </Link>
                      )}
                    </div>
                  </motion.article>
                );
              })}
            </AnimatePresence>
          </motion.div>
        </section>
      </main>
      <Footer />

      <AnimatePresence>
        {galleryProject && (
          <motion.div
            key="project-gallery-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) setGalleryProject(null);
            }}
            className="fixed inset-0 z-[60] flex items-center justify-center bg-black/90 p-3 backdrop-blur-md sm:p-6"
            role="presentation"
          >
            <motion.section
              initial={{ opacity: 0, y: 18, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.25 }}
              role="dialog"
              aria-modal="true"
              aria-labelledby="gallery-title"
              className="relative flex max-h-[92vh] w-full max-w-6xl flex-col overflow-hidden border border-zinc-800 bg-zinc-950 shadow-2xl"
            >
              <header className="flex shrink-0 items-center justify-between gap-4 border-b border-zinc-800 px-4 py-3 sm:px-6 sm:py-4">
                <div className="min-w-0">
                  <p className="text-xs uppercase tracking-widest text-indigo-300">Galerie du projet</p>
                  <h2 id="gallery-title" className="mt-1 truncate text-base font-semibold text-white sm:text-lg">
                    {galleryProject.title}
                  </h2>
                </div>
                <div className="flex shrink-0 items-center gap-3">
                  <span className="font-mono text-xs text-zinc-400" aria-live="polite">
                    {String(activeImageIndex + 1).padStart(2, "0")} / {String(galleryProject.images.length).padStart(2, "0")}
                  </span>
                  <button
                    type="button"
                    onClick={() => setGalleryProject(null)}
                    aria-label="Fermer la galerie"
                    className="inline-flex h-10 w-10 items-center justify-center border border-zinc-800 text-zinc-300 transition-colors hover:bg-zinc-800 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-indigo-400"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>
              </header>

              <div className="relative min-h-0 flex-1 bg-black">
                <Swiper
                  key={galleryProject.title}
                  modules={[A11y, Keyboard, Navigation, Pagination]}
                  navigation={{ nextEl: ".project-gallery-next", prevEl: ".project-gallery-prev" }}
                  pagination={{ clickable: true }}
                  keyboard={{ enabled: true }}
                  a11y={{
                    prevSlideMessage: "Image précédente",
                    nextSlideMessage: "Image suivante",
                  }}
                  onSlideChange={(swiper) => setActiveImageIndex(swiper.realIndex)}
                  className="h-[min(72vh,760px)] w-full project-gallery-swiper"
                >
                  {galleryProject.images.map((image, imageIndex) => (
                    <SwiperSlide key={image} className="relative flex h-full items-center justify-center">
                      <Image
                        src={image}
                        alt={`${galleryProject.title} — image ${imageIndex + 1}`}
                        fill
                        sizes="(max-width: 768px) 100vw, 90vw"
                        className="object-contain"
                      />
                    </SwiperSlide>
                  ))}
                </Swiper>
                {galleryProject.images.length > 1 && (
                  <>
                    <button
                      type="button"
                      className="project-gallery-prev absolute left-3 top-1/2 z-10 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center border border-white/20 bg-black/60 text-white backdrop-blur transition-colors hover:bg-indigo-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white sm:left-5"
                      aria-label="Image précédente"
                    >
                      <ChevronLeft className="h-5 w-5" />
                    </button>
                    <button
                      type="button"
                      className="project-gallery-next absolute right-3 top-1/2 z-10 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center border border-white/20 bg-black/60 text-white backdrop-blur transition-colors hover:bg-indigo-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white sm:right-5"
                      aria-label="Image suivante"
                    >
                      <ChevronRight className="h-5 w-5" />
                    </button>
                  </>
                )}
              </div>
            </motion.section>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
