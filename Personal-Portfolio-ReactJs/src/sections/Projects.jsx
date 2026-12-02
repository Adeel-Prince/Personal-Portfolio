import { ArrowUpRight, Github } from "lucide-react";
import { AnimatedBorderButton } from "@/components/AnimatedBorderButton";

const projects = [
  {
    title: "Roomify - AI-Powered 3D Architectural Visualization",
    description:
      "A full-stack AI-powered architectural visualization platform that transforms uploaded 2D floor plans into 3D renders. Built with React 19, React Router, TypeScript, and Tailwind CSS, leveraging Puter.js and Puter Workers for AI-powered processing. Features interactive comparison sliders to explore and compare architectural visualizations.",
    image: "/projects/roomify.png",
    tags: [
      "React 19",
      "React Router",
      "TypeScript",
      "Tailwind CSS",
      "Puter.js",
      "Puter Workers",
      "AI",
      "3D Visualization",
    ],
    link: "https://roomify-3d.puter.site",
    github: "https://github.com/Adeel-Prince/Roomify",
  },
  {
    title: "University Course Management System (UCMS)",
    description:
      "A full-stack university management application featuring a dashboard and six modules for managing students, departments, instructors, courses, enrollments, and grades. Built with Next.js, TypeScript, Node.js, Express.js, and PostgreSQL, with REST APIs, CRUD operations, search, filtering, and academic reporting. Deployed using Vercel and Neon Cloud.",
    image: "/projects/ucms.png",
    tags: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Node.js",
      "Express.js",
      "PostgreSQL",
      "Neon",
    ],
    link: "https://ucms-frontend-theta.vercel.app",
    github:
      "https://github.com/Adeel-Prince/University-Course-Management-System",
  },
  {
    title: "ShopSphere E-Commerce Mobile App",
    description:
      "Full-stack cross-platform e-commerce mobile application built with React Native and TypeScript, featuring product browsing, search, cart and order management, authentication, and online payments. Powered by Node.js, Express.js, MongoDB, Clerk, Cloudinary, and Stripe.",
    image: "/projects/project1.png",
    tags: [
      "React Native",
      "TypeScript",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Stripe",
    ],
    link: "#",
    github: "https://github.com/Adeel-Prince/Ecommerce-Mobile-App-FYP.git",
  },
  {
    title: "Chatvine Chat-Web-App",
    description:
      "A real-time chat web application built with ReactJS, enabling users to communicate through a responsive and interactive interface. The project uses React Router for navigation, Node.js and Express.js for backend services, Socket.io for real-time messaging, and MongoDB for data management.",
    image: "/projects/project4.png",
    tags: [
      "ReactJS",
      "React Router",
      "ExpressJS",
      "NodeJS",
      "Socket.io",
      "MongoDB",
    ],
    link: "#",
    github: "https://github.com/Adeel-Prince/Chatvine-Web-App.git",
  },
  {
    title: "URL's Hub: URL Shortener Web",
    description:
      "A URL Shortener web application built with Node.js and Express.js, allowing users to create and manage shortened URLs with a simple interface. The project uses MySQL with Drizzle ORM for database management and Google Authentication for secure login and signup.",
    image: "/projects/project3.png",
    tags: [
      "NodeJS",
      "ExpressJS",
      "MySQL",
      "Drizzle-ORM",
      "Authentication",
      "Google-Console",
    ],
    link: "#",
    github: "https://github.com/Adeel-Prince?tab=repositories",
  },
  {
    title: "Media Search Web",
    description:
      "A responsive media search web application built with ReactJS, providing an intuitive interface for discovering and exploring media content. The project uses Redux and Redux Toolkit for efficient state management, with Tailwind CSS for a clean and responsive user interface.",
    image: "/projects/project2.png",
    tags: ["ReactJS", "Redux", "Redux Toolkit", "Tailwind"],
    link: "#",
    github: "https://github.com/Adeel-Prince/React-with-ReduxToolkit.git",
  },
];

// View All Projects Button
const handleViewAllProClick = () => {
  window.open(
    "https://github.com/Adeel-Prince",
    "_blank",
    "noopener,noreferrer",
  );
};

export const Projects = () => {
  return (
    <section id="projects" className="py-32 relative overflow-hidden">
      {/* Bg glows */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 left-0 w-64 h-64 bg-highlight/5 rounded-full blur-3xl" />

      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center mx-auto max-w-3xl mb-16">
          <span className="text-secondary-foreground text-sm font-medium tracking-wider uppercase animate-fade-in">
            Featured Work
          </span>

          <h2 className="text-4xl md:text-5xl font-bold mt-4 mb-6 animate-fade-in animation-delay-100 text-secondary-foreground">
            Projects that
            <span className="font-serif italic font-normal text-white">
              {" "}
              make an impact.
            </span>
          </h2>

          <p className="text-muted-foreground animate-fade-in animation-delay-200">
            A selection of my recent work, from complex web applications to
            innovative tools that solve real-world problems.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, idx) => (
            <div
              key={idx}
              className="group glass rounded-2xl overflow-hidden animate-fade-in md:row-span-1"
              style={{ animationDelay: `${(idx + 1) * 100}ms` }}
            >
              {/* Image */}
              <div className="relative overflow-hidden aspect-video">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />

                <div
                  className="absolute inset-0
                  bg-linear-to-t from-card via-card/50 to-transparent opacity-60"
                />

                {/* Overlay Links */}
                <div className="absolute inset-0 flex items-center justify-center gap-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <a
                    href={project.link}
                    target={project.link !== "#" ? "_blank" : undefined}
                    rel={
                      project.link !== "#" ? "noopener noreferrer" : undefined
                    }
                    aria-label={`View ${project.title} live demo`}
                    className="p-3 rounded-full glass hover:bg-primary hover:text-primary-foreground transition-all"
                  >
                    <ArrowUpRight className="w-5 h-5" />
                  </a>

                  <a
                    href={project.github}
                    target={project.github !== "#" ? "_blank" : undefined}
                    rel={
                      project.github !== "#" ? "noopener noreferrer" : undefined
                    }
                    aria-label={`View ${project.title} source code`}
                    className="p-3 rounded-full glass hover:bg-primary hover:text-primary-foreground transition-all"
                  >
                    <Github className="w-5 h-5" />
                  </a>
                </div>
              </div>

              {/* Content */}
              <div className="p-6 space-y-4">
                <div className="flex items-start justify-between">
                  <h3 className="text-xl font-semibold group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>

                  <ArrowUpRight
                    className="w-5 h-5
                    text-muted-foreground group-hover:text-primary
                    group-hover:translate-x-1
                    group-hover:-translate-y-1 transition-all"
                  />
                </div>

                <p className="text-muted-foreground text-sm">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag, tagIdx) => (
                    <span
                      key={tagIdx}
                      className="px-4 py-1.5 rounded-full bg-surface text-xs font-medium border border-border/50 text-muted-foreground hover:border-primary/50 hover:text-primary transition-all duration-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View All CTA */}
        <div className="text-center mt-12 animate-fade-in animation-delay-500">
          <AnimatedBorderButton onClick={handleViewAllProClick}>
            View All Projects
            <ArrowUpRight className="w-5 h-5" />
          </AnimatedBorderButton>
        </div>
      </div>
    </section>
  );
};
