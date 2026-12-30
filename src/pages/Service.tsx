import { useState } from "react";
const Service =()=>{
    const [visibleCount, setVisibleCount] = useState(3);
    const [openId, setOpenId] = useState<number | null>(null);

      


    interface Project {
  id: number;
  title: string;
  description: string;
  image: string;
  link?: string; // si présent, "Jeter un œil" ouvre l'application dans un nouvel onglet
  tags: { label: string; color: string }[];
}

const allProjects: Project[] = [
  {
    id: 1,
    title: "MentisCare",
    description:
      "Plateforme d'appui et de suivi des personnes en détresse mentale:Cas du centre Saint Camille de Tokan",
    image: "/projet/mentiscare.PNG",
    tags: [
      { label: "Web Design", color: "bg-blue-100 text-blue-800" },
      { label: "UX", color: "bg-green-100 text-green-800" },
    ],
  },
  {
    id: 2,
    title: "CampTrack ",
    description:
      "Application moderne et intelligente pour la gestion des campagnes tricycles de Réseau Pub.",
    image: "/projet/camptrack.PNG",
    link: "https://camptrack.reseaupub.com/",
    tags: [
      { label: "Automatisation", color: "bg-yellow-100 text-yellow-800" },
      { label: "Backend", color: "bg-purple-100 text-purple-800" },
    ],
  },
  {
    id: 7,
    title: "Kpoda",
    description:
      "Application web de suivi de factures et de rappels d'échéances, s'adressant surtout aux particuliers et petits commerçants, pour l'électricité, l'eau, le loyer, internet, la scolarité ou une tontine.",
    image: "/projet/kpoda.png",
    link: "https://kpoda.vercel.app",
    tags: [
      { label: "Factures", color: "bg-green-100 text-green-800" },
      { label: "Rappels", color: "bg-orange-100 text-orange-800" },
    ],
  },
  {
    id: 8,
    title: "EquiTrack",
    description:
      "Application web de gestion des équipements : suivi du parc matériel, emprunts et retours, scan de QR code et accès sécurisé par rôle. Elle est connectée à CampTrack via une API.",
    image: "/projet/equitrack.png",
    link: "https://equitrack.reseaupub.com",
    tags: [
      { label: "Gestion d'équipements", color: "bg-red-100 text-red-800" },
      { label: "API", color: "bg-indigo-100 text-indigo-800" },
    ],
  },
  {
    id: 3,
    title: "MindCare",
    description:
      "Plateforme web de bien-être mentale permettant de mieux comprendre les   émotions et retrouver l'équilibre..",
    image: "/projet/mindcare.PNG",
    tags: [
      { label: "E-commerce", color: "bg-red-100 text-red-800" },
      { label: "Payment Gateway", color: "bg-indigo-100 text-indigo-800" },
    ],
  },
  {
    id: 4,
    title: "Link-O",
    description: "Application de raccourcissement d’URL",
    image: "/projet/linko.PNG",
    link: "https://link-o-five.vercel.app/",
    tags: [{ label: "Outil web", color: "bg-pink-100 text-pink-800" }],
  },
  {
    id: 5,
    title: "Basketelite",
    description: "Plateforme de gestion de club de basketball",
    image: "/projet/baskettball.PNG",
    link: "https://basketball-zeta.vercel.app",
    tags: [{ label: "Sport", color: "bg-teal-100 text-teal-800" }],
  },
  {
    id: 6,
    title: "Agency website",
    description: "Site web pour une agence de marketing digital",
    image: "/projet/website.PNG",
    tags: [{ label: "Site vitrine", color: "bg-orange-100 text-orange-800" }],
  },

];
const visibleProjects = allProjects.slice(0, visibleCount);
    return(
            <div className="bg-white dark:bg-black">
                <section className="px-4 py-12 mt-20 sm:px-6 lg:px-8">
                    <div className="mx-auto max-w-7xl">
                    {/* <!-- Section Header --> */}
                    <div className="mb-12 text-center">
                        <h2 className="text-3xl font-extrabold text-gray-900 dark:text-white sm:text-4xl font-lobster">Mes Réalisations</h2>
                        <p className="mx-auto mt-3 max-w-2xl text-xl text-gray-600 dark:text-gray-300 sm:mt-4 font-lobster">Découvrez quelques-uns de nos travaux et études de cas récents.</p>
                    </div>

                    {/* <!-- Projects Grid --> */}
                    <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
                     {visibleProjects.map((project) => (
                        <div key={project.id} className="relative">
                            {/* --- CARD --- */}
                            <div className="overflow-hidden rounded-lg border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 shadow-md transition-transform duration-300 hover:scale-105 cursor-pointer">
                            <div className="h-48 overflow-hidden bg-gray-200 dark:bg-gray-800">
                                <img
                                src={project.image}
                                alt={project.title}
                                className="h-full w-full object-cover"
                                />
                            </div>
                            <div className="p-6">
                                <h3 className="text-xl font-semibold text-gray-900 dark:text-white">{project.title}</h3>
                                <p className="mt-2 text-gray-600 dark:text-gray-400">{project.description}</p>

                                {/* TAGS */}
                                <div className="mt-4 flex flex-wrap gap-2">
                                {project.tags.map((tag, index) => (
                                    <span
                                    key={index}
                                    className={`rounded-full px-3 py-1 text-xs font-medium ${tag.color}`}
                                    >
                                    {tag.label}
                                    </span>
                                ))}
                                </div>

                                {/* BOUTON */}
                                <a
                                onClick={(e) => {
                                    if (project.link) return;
                                    e.preventDefault();
                                    setOpenId(project.id);
                                }}
                                href={project.link ?? "#"}
                                target={project.link ? "_blank" : undefined}
                                rel={project.link ? "noopener noreferrer" : undefined}
                                className="mt-4 inline-flex items-center text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300"
                                >
                                Jeter un œil
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    className="ml-1 h-5 w-5"
                                    viewBox="0 0 20 20"
                                    fill="currentColor"
                                >
                                    <path
                                    fillRule="evenodd"
                                    d="M10.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L12.586 11H5a1 1 0 110-2h7.586l-2.293-2.293a1 1 0 010-1.414z"
                                    clipRule="evenodd"
                                    />
                                </svg>
                                </a>
                            </div>
                            </div>

                            {/* --- MODAL --- */}
                            {openId === project.id && (
                            <div className="fixed inset-0 z-50 flex items-center justify-center backdrop-blur-sm">
                                <div className="animate-zoomIn relative w-[90%] max-w-lg rounded-2xl bg-white dark:bg-gray-900 shadow-lg p-4">
                                {/* Bouton fermer */}
                                <button
                                    className="absolute top-2 right-2 text-gray-600 hover:text-red-500 dark:text-gray-300 dark:hover:text-red-500"
                                    onClick={() => {
                                    setOpenId(null);
                                    }}
                                >
                                    ✕
                                </button>

                                {/* Contenu du modal */}
                                <div className="flex flex-col items-center gap-4">
                                    <div className="relative w-full aspect-video bg-black rounded-lg flex items-center justify-center">
                                    <img
                                        src={project.image}
                                        alt={project.title}
                                        className="w-full h-full object-contain"
                                        />
                                    </div>
                                    <p className="text-center text-gray-700 dark:text-gray-300">Aperçu de {project.title}</p>
                                </div>
                                </div>
                            </div>
                            )}
                        </div>
                        ))}

                    {/* Animation CSS */}
                    <style>{`
                        @keyframes zoomIn {
                        0% { transform: scale(0.8); opacity: 0; }
                        100% { transform: scale(1); opacity: 1; }
                        }
                        .animate-zoomIn {
                        animation: zoomIn 0.3s ease-out forwards;
                        }
                    `}</style>
                    </div>

                    {/* <!-- View More Button --> */}
                    <div className="mt-12 text-center">
                         <button
                            className="inline-flex items-center rounded-md border border-transparent bg-blue-600 px-6 py-3 text-base font-medium text-white shadow-sm hover:bg-blue-700 font-lobster"
                            onClick={() => setVisibleCount(visibleCount + 3)}
                        >
                            Voir plus
                        </button>
                    </div>
                    </div>
                </section>
            </div>

            
    )
    
    }

export default Service