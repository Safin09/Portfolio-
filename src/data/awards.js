import apictaPhoto from '../assets/awards/apicta-2025.jpg';
import biiaPhoto from '../assets/awards/biia-2025.jpg';
import biiaFullPhoto from '../assets/awards/biia-2025-full.jpg';
import sisePhoto from '../assets/awards/sise-2025.jpg';
import btrcPhoto from '../assets/awards/btrc-fair-2025.jpg';
import gpStagePhoto from '../assets/awards/gp-bootcamp-stage.jpg';
import uihpBracPhoto from '../assets/awards/uihp-brac-2025.jpg';

export const awardCategories = [
  { id: 'all', label: 'All' },
  { id: 'award', label: 'Awards & Competitions' },
  { id: 'program', label: 'Accelerators & Cohorts' },
];

export const awardsData = [
  {
    id: 'apicta-2025',
    title: 'Nominated At APICTA 2025 in Taiwan 🇹🇼',
    organization: 'Asia Pacific ICT Alliance (APICTA)',
    date: 'November 2025',
    badge: 'International Nominee',
    metric: 'Representing Bangladesh',
    category: 'award',
    description:
      'Nominated to represent Bangladesh at APICTA 2025 in Taiwan 🇹🇼 — a global recognition of innovation and impact in empowering small and medium retailers through digital solutions.',
    photos: [
      {
        src: apictaPhoto,
        alt: 'Team Dokaan on stage upon earning the APICTA 2025 Bangladesh nomination',
        objectPosition: '50% 22%',
        caption: 'On stage with Team Dokaan celebrating the APICTA 2025 nomination',
      },
    ],
  },
  {
    id: 'biia-2025',
    title: 'Bangladesh ICT & Innovation Awards 2025',
    organization: 'Bangladesh ICT & Innovation Networks (BIIN)',
    date: 'October 2025',
    badge: '2nd Runner-Up',
    metric: 'Ranked 3rd among 300+ participants',
    category: 'award',
    description:
      'Secured 2nd Runner-Up among 300+ participants nationwide at Independent University, Bangladesh (IUB) for Dokaan, our mobile-based ERP & POS platform for SMEs.',
    photos: [
      {
        src: biiaPhoto,
        lightboxSrc: biiaFullPhoto,
        alt: 'Safin Ahamed Sajid holding the merit certificate at Bangladesh ICT & Innovation Awards 2025',
        objectPosition: '50% 50%',
        caption: 'Merit certificate at Bangladesh ICT & Innovation Awards 2025 (IUB, October 18, 2025)',
      },
    ],
  },
  {
    id: 'sise-2025',
    title: 'SISE Autumn 2025 — Project Show',
    organization: 'IEEE UITS & Dept. of CSE, UITS',
    date: 'August 2025',
    badge: '2nd Runner-Up',
    metric: '45+ participating teams',
    category: 'award',
    description:
      'Awarded 2nd Runner-Up at the Symposium on Information Science & Engineering (SISE) 2025 Project Show for developing a mobile-first miniature ERP empowering local retailers.',
    photos: [
      {
        src: sisePhoto,
        alt: 'Team Dokaan receiving the 2nd Runner-Up Project Show board at SISE 2025, IEEE UITS',
        objectPosition: '50% 22%',
        caption: 'Team Dokaan receiving the 2nd Runner-Up award at SISE 2025, UITS',
      },
    ],
  },
  {
    id: 'btrc-fair-2025',
    title: 'Telecom & Digital Innovation Fair 2025',
    organization: 'Bangladesh Telecommunication Regulatory Commission (BTRC)',
    date: 'July 2025',
    badge: 'Top 32 Finalist',
    metric: '300+ teams nationwide',
    category: 'award',
    description:
      'Selected among the top 32 teams out of 300+ applicants nationwide to showcase Dokaan at the BTRC Telecom & Digital Innovation Fair 2025 in Agargaon, Dhaka.',
    photos: [
      {
        src: btrcPhoto,
        alt: 'Safin Ahamed Sajid standing in front of the BTRC Telecom & Digital Innovation Fair 2025 backdrop',
        objectPosition: '50% 50%',
        caption: 'BTRC Telecom & Digital Innovation Fair 2025 — Agargaon, Dhaka (23 July 2025)',
      },
    ],
  },
  {
    id: 'uihp-brac-2025',
    title: 'Innovation Cohort 2 — BRAC University',
    organization: 'University Innovation Hub Program (UIHP)',
    date: 'May 2025',
    badge: 'Cohort Selection',
    metric: '200+ teams nationwide',
    category: 'program',
    description:
      'Selected among 200+ teams nationwide under the University Innovation Hub Program at BRAC University to incubate, refine, and scale Team Dokaan.',
    photos: [
      {
        src: uihpBracPhoto,
        alt: 'Team Dokaan presenting their Lean Canvas during Innovation Cohort 2 at BRAC University',
        objectPosition: '50% 40%',
        caption: 'Team Dokaan with their Lean Canvas at Innovation Cohort 2, BRAC University (UIHP)',
      },
    ],
  },
  {
    id: 'gp-accelerator-2025',
    title: 'GP Accelerator Idea Design Bootcamp',
    organization: 'Grameenphone Ltd.',
    date: 'January 2025',
    badge: 'Bootcamp Finalist',
    metric: '450+ teams nationwide',
    category: 'program',
    description:
      'Selected among 450+ competing teams across Bangladesh for Grameenphone’s flagship accelerator bootcamp to validate retail workflows and product strategy.',
    photos: [
      {
        src: gpStagePhoto,
        alt: 'Team Dokaan at the Grameenphone Accelerator Idea Design Bootcamp backdrop',
        objectPosition: '50% 45%',
        caption: 'Team Dokaan at the GP Accelerator Idea Design Bootcamp stage',
      },
    ],
  },
];
