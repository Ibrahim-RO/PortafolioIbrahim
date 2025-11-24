import { SiDjango } from "react-icons/si";
import { FaCss3Alt } from "react-icons/fa6";
import { SiTailwindcss } from "react-icons/si";
import { FaReact } from "react-icons/fa";
import { SiExpress } from "react-icons/si";
import { SiTypescript } from "react-icons/si";

export const personalProjects = [
    {
        title: 'RadioBears',
        description: 'Sitio web para la comunidad RadioBears que integra un chat en tiempo real, secciones informativas sobre asociados, transmisiones en vivo, eventos y enlaces a redes sociales. Incluye backend propio y base de datos para la gestión de contenido.',
        image: "/radiobears.webp",
        github: "a",
        preview: "https://radiobears.com/",
        technologies: [
            { name: 'React', icon: FaReact },
            { name: 'ExpressJS', icon: SiExpress },
            { name: 'TypeScript', icon: SiTypescript },
            { name: 'TailwindCSS', icon: SiTailwindcss }
        ]
    },
    {
        title: 'Agencia Cronos',
        description: 'Landing page para una comunidad de videojuegos donde se muestran sus colaboradores, jugadores, eventos y chat.',
        image: "/cronos.png",
        github: "a",
        preview: "https://prototipo-cronos.netlify.app/",
        technologies: [
            { name: 'React', icon: FaReact },
            { name: 'TypeScript', icon: SiTypescript },
            { name: 'TailwindCSS', icon: SiTailwindcss }
        ]
    },
    {
        title: 'Equipos de cómputo',
        description: 'Sistema para la gestión de equipos de cómputo con capacidad para generar reportes detallados, ya sea por equipo o de forma general.',
        image: "/equipos.webp",
        github: "a",
        technologies: [
            { name: 'Django', icon: SiDjango },
            { name: 'CSS', icon: FaCss3Alt },
        ]
    }    
]

export const professionalProjects = [
    {
        title: 'Sitio web ONEXO',
        description: 'Desarrollé el sitio web oficial de la empresa, enfocado en presentar servicios, valores corporativos y canales de contacto de forma moderna y optimizada para SEO.',
        image: "",        
        technologies: [
            { name: 'React', icon: FaReact },
            { name: 'ExpressJS', icon: SiExpress },
            { name: 'TailwindCSS', icon: SiTailwindcss }
        ]
    },
    {
        title: 'Sitio web BOSC',
        description: 'Desarrollé un sitio web personalizado para un cliente particular que requería presencia digital, manejo de servicios y un área de contacto para captar prospectos.',
        image: "",        
        technologies: [
            { name: 'React', icon: FaReact },
            { name: 'ExpressJS', icon: SiExpress },
            { name: 'TailwindCSS', icon: SiTailwindcss }
        ]
    },
    {
        title: 'BI - Panel de Estadísticas para Cadena Restaurantera',
        description: 'Desarrollé un sistema de Business Intelligence para visualizar el desempeño de una cadena restaurantera. El objetivo era centralizar información clave sobre sus establecimientos y facilitar la toma de decisiones mediante dashboards interactivos.',
        image: "",        
        technologies: [
            { name: 'React', icon: FaReact },
            { name: 'ExpressJS', icon: SiExpress },
            { name: 'TailwindCSS', icon: SiTailwindcss }
        ]
    }
]