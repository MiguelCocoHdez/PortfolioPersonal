export interface Tecnologia {
  nombre: string;
  img: string;
}

export interface CategoriaTecnologia {
  titulo: string;
  tecnologias: Tecnologia[];
}

export const categorias: CategoriaTecnologia[] = [
  {
    titulo: "Frontend",
    tecnologias: [
      { nombre: "HTML", img: "/assets/html.png" },
      { nombre: "CSS", img: "/assets/css.png" },
      { nombre: "JavaScript", img: "/assets/javascript.png" },
      { nombre: "TypeScript", img: "/assets/typescript.png" },
      { nombre: "Angular", img: "/assets/angular.png" },
      { nombre: "React", img: "/assets/react.png" },
      { nombre: "Astro", img: "/assets/astro.png" },
      { nombre: "TailwindCSS", img: "/assets/tailwind.png" },
      { nombre: "Bootstrap", img: "/assets/bootstrap.png" },
    ],
  },
  {
    titulo: "Backend",
    tecnologias: [
      { nombre: "Java", img: "/assets/java.png" },
      { nombre: "Spring Boot", img: "/assets/springboot.png" },
      { nombre: "Spring Security", img: "/assets/springsecurity.png" },
      { nombre: "Spring Cloud", img: "/assets/springcloud.png" },
      { nombre: "JWT", img: "/assets/jwt.png" },
      { nombre: "RabbitMQ", img: "/assets/rabbitmq.png" },
    ],
  },
  {
    titulo: "Bases de datos",
    tecnologias: [
      { nombre: "MySQL", img: "/assets/mysql.png" },
      { nombre: "PostgreSQL", img: "/assets/postgresql.png" },
      { nombre: "MongoDB", img: "/assets/mongodb.png" },
      { nombre: "Firebase", img: "/assets/firebase.png" },
    ],
  },
  {
    titulo: "Herramientas",
    tecnologias: [
      { nombre: "Git", img: "/assets/git.png" },
      { nombre: "Docker", img: "/assets/docker.png" },
      { nombre: "Postman", img: "/assets/postman.png" },
      { nombre: "VS Code", img: "/assets/vscode.png" },
      { nombre: "Eclipse", img: "/assets/eclipse.png" },
    ],
  },
];

export const todasLasTecnologias: Tecnologia[] = categorias.flatMap((categoria) => categoria.tecnologias);
