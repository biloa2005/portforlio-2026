import type { LucideIcon } from "lucide-react";
import { Calendar, Layers, ShieldCheck } from "lucide-react";

export type PortfolioProject = {
  title: string;
  category: string;
  type: "web" | "application";
  description: string;
  images: string[];
  tags: string[];
  link: string;
  github: string;
  icon: LucideIcon;
  showPreviewButton: boolean;
};

export const projects: PortfolioProject[] = [
  {
    title: "Pacific City Hotel",
    category: "Site Web & Réservation",
    type: "web",
    description:
      "Plateforme web hôtelière haut de gamme intégrant des sections dynamiques, des curseurs interactifs et une interface utilisateur immersive.",
    images: ["/pacific/4.webp", "/pacific/1.webp"],
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "DaisyUI", "Swiper"],
    link: "#",
    github: "#",
    icon: Layers,
    showPreviewButton: true,
  },
  {
    title: "EduManage Pro",
    category: "Système de Gestion Scolaire",
    type: "application",
    description:
      "Application complète gérant les étudiants, professeurs et enseignants avec trois niveaux d'accès, des emplois du temps et des relevés de notes.",
    images: ["/ecole/accueil etudiant.webp", "/ecole/accueil enseignant.webp"],
    tags: ["Java", "HTML", "CSS", "Gestion des notes", "Emploi du temps"],
    link: "#",
    github: "#",
    icon: ShieldCheck,
    showPreviewButton: false,
  },
  {
    title: "e-Civil Mairie",
    category: "Digitalisation Administrative",
    type: "application",
    description:
      "Numérisation du processus de demande et de suivi des actes de naissance, avec une interface réactive et un backend robuste.",
    images: ["/mairie/Captureg.webp", "/mairie/photo.webp"],
    tags: ["React", "TypeScript", "Express.js", "Node.js"],
    link: "#",
    github: "#",
    icon: Calendar,
    showPreviewButton: false,
  },
  {
    title: "Terrea",
    category: "Marketplace Agricole",
    type: "web",
    description:
      "Plateforme agricole reliant producteurs et utilisateurs : catalogue, messagerie, assistant chatbot, avis, signalements et suivi financier.",
    images: ["/terrea/img01.png", "/terrea/img02.png", "/terrea/img03.png", "/terrea/img04.png"],
    tags: ["Next.js", "TypeScript", "Express.js", "PostgreSQL", "Prisma", "Cloudinary", "Docker"],
    link: "https://terrea-eight.vercel.app/app",
    github: "#",
    icon: Layers,
    showPreviewButton: true,
  },
];