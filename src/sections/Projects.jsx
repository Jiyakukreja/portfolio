import { ArrowUpRight, Github } from "lucide-react";
import { AnimatedBorderButton } from "@/components/AnimatedBorderButton";
const projects = [
  {
    title: "Clara AI",
    description:
      "Dermatology RAG & multi-agent recommendation system providing contextual skincare recommendations and product discovery. Built with Python, FastAPI, Pinecone, and Gemini/OpenAI APIs with RAG-based multi-agent workflows and semantic search for high-quality recommendations.",
    image: "/projects/clara-ai.png",
    tags: ["Python", "FastAPI", "Pinecone", "RAG", "AI", "Vector DB"],
    link: "https://clara-skincare-rag-model.vercel.app/",
    github: "#",
  },
  {
    title: "Invoice AI",
    description:
      "A scalable invoice management system built with React (Vite), Node.js, and Express.js. It includes RESTful APIs for invoice processing and business profile management, Clerk-based authentication, modular dashboard and tracking UI, and AI-driven invoice generation for faster workflows.",
    image: "/projects/image.png",
    tags: ["React", "Vite", "Node.js", "Express.js", "Clerk", "AI"],
    link: "https://invoice-frontend-steel.vercel.app",
    github: "#",
  },
  {
    title: "Dentwise",
    description:
      "A SaaS application for dental practice management with appointment scheduling, patient records, and analytics dashboard. Built with modern technologies for optimal performance.",
    image: "/projects/project2.png",
    tags: ["TypeScript", "Next.js", "Tailwind", "SaaS", "AI"],
    link: "https://dentaljiyaproject.vercel.app/",
    github: "#",
  },
  {
    title: "AureaSplit",
    description:
      "A Web3 expense-splitting dApp with Ethereum wallet integration and wallet-based authentication. Built using Solidity smart contracts to securely create and settle shared expenses, with async blockchain transaction handling, status tracking, and robust user feedback.",
    image: "/projects/img-2.png",
    tags: ["Solidity", "Web3", "Ethereum", "dApp", "Smart Contracts"],
    link: "https://aurea-split-jiya-kukreja-fintech.vercel.app",
    github: "#",
  },
  {
    title: "Raahi",
    description:
      "A comprehensive taxi booking application built with MERN stack, featuring real-time ride tracking, user authentication, and seamless booking experience.",
    image: "/projects/project1.png",
    tags: ["MongoDB", "Express", "React", "Node.js", "AI"],
    link: "#",
    github: "#",
  },
];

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
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div
                  className="absolute inset-0 
                bg-gradient-to-t from-card via-card/50
                 to-transparent opacity-60"
                />
                {/* Overlay Links */}
                <div className="absolute inset-0 flex items-center justify-center gap-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <a
                    href={project.link}
                    className="p-3 rounded-full glass hover:bg-primary hover:text-primary-foreground transition-all"
                  >
                    <ArrowUpRight className="w-5 h-5" />
                  </a>
                  <a
                    href={project.github}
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
          <AnimatedBorderButton>
            View All Projects
            <ArrowUpRight className="w-5 h-5" />
          </AnimatedBorderButton>
        </div>
      </div>
    </section>
  );
};
