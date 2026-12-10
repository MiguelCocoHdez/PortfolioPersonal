export interface EnlacesProyecto {
  front?: string;
  back?: string;
  deploy?: string;
}

export interface Proyecto {
  titulo: string;
  descripcion: string;
  tecnologias: string[];
  img: string;
  enlaces: EnlacesProyecto;
}

export const proyectos: Proyecto[] = [
  {
    titulo: "Fithub",
    descripcion:
      "Aplicación SaaS de fitness que permite a los entrenadores gestionar sus clientes y rutinas de entrenamiento tanto a los clientes gestionar sus entrenamientos y progreso.",
    tecnologias: [
      "Angular",
      "TypeScript",
      "TailwindCSS",
      "Spring Boot",
      "Spring Cloud",
      "Spring Security",
      "JWT",
      "PostgreSQL",
      "Docker",
    ],
    img: "/assets/fithub.png",
    enlaces: {
      front: "https://github.com/MiguelCocoHdez/FitHubFront",
      back: "https://github.com/MiguelCocoHdez/FitHubBack",
    },
  },
  {
    titulo: "Paylink",
    descripcion:
      "Sistema de pagos simulado basado en microservicios, siguiendo arquitectura hexagonal y event-driven architecture con Kafka para comunicación asíncrona entre servicios.",
    tecnologias: [
      "Spring Boot",
      "Spring Cloud",
      "Spring Security",
      "JWT",
      "Kafka",
      "PostgreSQL",
      "Docker",
      "JUnit",
      "Maven",
    ],
    img: "/assets/paylink.png",
    enlaces: {
      back: "https://github.com/MiguelCocoHdez/paylink-back",
    },
  },
  {
    titulo: "AutoFacturas",
    descripcion:
      "Workflow de n8n para procesar facturas automáticamente: detección de duplicados, OCR con IA, extracción de metadatos, almacenamiento en PostgreSQL y organización en Google Drive, optimizado para minimizar el consumo de tokens.",
    tecnologias: ["n8n", "IA para OCR", "PostgreSQL", "Google Drive API", "React", "TailwindCSS"],
    img: "/assets/autofacturas.png",
    enlaces: {
      front: "https://github.com/MiguelCocoHdez/autoFacturas",
      back: "https://github.com/MiguelCocoHdez/autoFacturas",
    },
  },
  {
    titulo: "RiverSpain",
    descripcion:
      "Platafotma web tanto para concienciar y formar una comunidad para la limpieza y conservación de los ríos en España como para informar de la fauna de estos.",
    tecnologias: ["Angular", "TypeScript", "Bootstrap", "Spring Boot", "Spring Cloud", "Firebase", "Docker"],
    img: "/assets/riverspain.png",
    enlaces: {
      front: "https://github.com/MiguelCocoHdez/proyecto-angular19-riverspain",
      back: "https://github.com/MiguelCocoHdez/proyecto-microservicios-riverspain",
    },
  },
];
