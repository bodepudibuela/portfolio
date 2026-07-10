import { Github, ArrowUpRight } from "lucide-react";
import echoFurnitureImg from "../pexels-artbovich-8135110.jpg";

const githubProjects = [
  {
    id: "taskflow",
    title: "TaskFlow",
    description: "A full-stack project management tool similar to Trello/Asana with real-time collaboration.",
    tags: ["React", "Node.js", "MySQL", "Socket.IO"],
    liveUrl: "https://yours-taskflow.vercel.app",
    githubUrl: "https://github.com/bodepudibuela/Codealpha_taskflow",
    image: "https://images.unsplash.com/photo-1522199755839-a2bacb67c546?w=800&h=600&fit=crop",
  },
  {
    id: "echo-furniture",
    title: "Echo Furniture",
    description: "A full-stack e-commerce platform with product listings, cart, and authentication.",
    tags: ["React", "Node.js", "MySQL", "E-commerce"],
    liveUrl: "https://echo-furniture.vercel.app",
    githubUrl: "https://github.com/bodepudibuela/Codealpha_echo-furniture",
    image: echoFurnitureImg,
  },
  {
    id: "vibely",
    title: "Vibely",
    description: "A social media platform with posts, likes, follows, and real-time features.",
    tags: ["Express.js", "MySQL", "JWT", "Socket.IO"],
    liveUrl: "https://vibely-social.vercel.app",
    githubUrl: "https://github.com/bodepudibuela/Codealpha_vibely",
    image: "https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?w=800&h=600&fit=crop",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="px-8 py-24 border-t border-border">
      

      <h2
        className="text-foreground leading-tight mb-12"
        style={{
          fontFamily: "'Bodoni Moda', serif",
          fontSize: "clamp(1.8rem, 3.5vw, 3rem)",
          fontWeight: 700,
        }}
      >
        Things I've built.
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {githubProjects.map((project) => (
          
           <a key={project.id}
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group block bg-secondary rounded-lg overflow-hidden border border-border hover:border-accent transition-colors"
          >
            <div className="aspect-[4/3] overflow-hidden">
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-300"
              />
            </div>

            <div className="p-6">
              <div className="flex items-center justify-between mb-3">
                <h3
                  className="text-foreground text-xl"
                  style={{ fontFamily: "'Bodoni Moda', serif", fontWeight: 700 }}
                >
                  {project.title}
                </h3>
                <ArrowUpRight
                  size={18}
                  className="text-muted-foreground group-hover:text-accent transition-colors"
                />
              </div>

              <p className="text-muted-foreground/70 text-sm leading-relaxed mb-4">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2 mb-4">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-xs px-2 py-1 border border-border rounded text-muted-foreground"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="flex items-center gap-2 text-xs text-muted-foreground/60 hover:text-accent transition-colors">
                <Github size={14} />
                <span
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    window.open(project.githubUrl, "_blank");
                  }}
                >
                  View source
                </span>
              </div>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}