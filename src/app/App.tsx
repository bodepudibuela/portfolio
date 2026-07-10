import { useState, useEffect, useRef } from "react";
import Projects from "./components/Projects";
import profileImg from "./profile.jpg";
import profileImg2 from "./profile2.jpg";
import { ArrowUpRight, Mail, Github, Linkedin, Instagram } from "lucide-react";


const projects = [
  {
    id: "01",
    title: "Meridian Identity System",
    category: "Brand Identity",
    year: "2024",
    description:
      "Complete visual language for a Stockholm-based climate consultancy. Mark, type, motion, and environmental applications across twelve touchpoints.",
    image:
      "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=900&h=600&fit=crop&auto=format",
    tags: ["Identity", "Type", "Motion"],
    accent: "#C4785A",
  },
  {
    id: "02",
    title: "Lune Editorial Platform",
    category: "Digital Design",
    year: "2024",
    description:
      "Type-first reading experience for long-form journalism. Designed for 140+ writers publishing across seven publications simultaneously.",
    image:
      "https://images.unsplash.com/photo-1586953208448-b95a79798f07?w=900&h=600&fit=crop&auto=format",
    tags: ["Product", "Typography", "System"],
    accent: "#7A8FA6",
  },
  {
    id: "03",
    title: "Arco Architecture Series",
    category: "Print & Exhibition",
    year: "2023",
    description:
      "Catalogue and wayfinding for a retrospective spanning four decades of Brazilian modernist architecture at the São Paulo Museum.",
    image:
      "https://images.unsplash.com/photo-1486325212027-8081e485255e?w=900&h=600&fit=crop&auto=format",
    tags: ["Print", "Wayfinding", "Exhibition"],
    accent: "#9E9465",
  },
  {
    id: "04",
    title: "Folio — Design Tooling",
    category: "Product Design",
    year: "2023",
    description:
      "Interface system for a collaborative annotation tool used by design teams at Figma, Stripe, and Linear. Shipped to 80,000 users.",
    image:
      "https://images.unsplash.com/photo-1551650975-87deedd944c3?w=900&h=600&fit=crop&auto=format",
    tags: ["Product", "System", "Research"],
    accent: "#6B7FA6",
  },
];

const awards = [
  { title: "D&AD Wood Pencil", project: "Meridian Identity System", year: "2024" },
  { title: "ADC Merit Award", project: "Lune Editorial Platform", year: "2024" },
  { title: "Communication Arts", project: "Arco Architecture Series", year: "2023" },
  { title: "Webby Honoree", project: "Folio — Design Tooling", year: "2023" },
];

export default function App() {
  const [activeProject, setActiveProject] = useState<number | null>(null);
  const [scrollY, setScrollY] = useState(0);
  const [loaded, setLoaded] = useState(false);

useEffect(() => {
  setLoaded(true);
}, []);
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const parallax = -scrollY * 0.3;

  return (
    <div
        className="min-h-screen bg-background text-foreground overflow-x-hidden"
        style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
      >
      {/* ─── NAV ─────────────────────────────────────────────────── */}
      <nav
  className={`fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 py-6 mix-blend-normal transition-all duration-700 ${
    loaded ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-4"
  }`}
>
        <div
          className="text-sm tracking-[0.2em] uppercase text-foreground/60"
          style={{ fontFamily: "'DM Mono', monospace", fontSize: "0.7rem" }}
        >
          Buela Bodepudi
        </div>
        <div className="flex items-center gap-8">
          {["Projects", "About", "Contact"].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="text-foreground/50 hover:text-foreground hover:tracking-[0.25em] hover:scale-110 transition-all duration-300 text-sm tracking-widest uppercase inline-block"
              style={{ fontFamily: "'DM Mono', monospace", fontSize: "0.7rem" }}
            >
              {item}
            </a>
          ))}
        </div>
      </nav>

      {/* ─── HERO ────────────────────────────────────────────────── */}
      <section
        ref={heroRef}
        className="relative min-h-screen flex flex-col justify-end pb-12 md:pb-20 px-6 md:px-8 overflow-hidden"
      >
   <img
  src={profileImg}
  alt="Buela Bodepudi"
  className={`relative md:absolute md:top-24 md:right-20 mt-24 md:mt-0 w-full max-w-[320px] md:w-100 h-80 md:h-120 object-cover rounded-lg shadow-lg mb-8 md:mb-0 transition-all duration-700 delay-150 ${
    loaded ? "opacity-100 translate-x-0" : "opacity-0 translate-x-12"
  }`}
/>

       

        {/* name */}
        <h1
  className={`relative text-foreground leading-[0.88] tracking-tight mb-8 transition-all duration-700 hover:tracking-normal hover:scale-[1.02] ${
    loaded ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-12"
  }`}
          style={{
            fontFamily: "'Bodoni Moda', serif",
            fontSize: "clamp(4rem, 14vw, 13rem)",
            fontWeight: 900,
          }}
        >
          Buela
          <br />
          <span className="italic font-normal" style={{ color: "var(--accent)" }}>
            Bodepudi
          </span>
        </h1>

        {/* descriptor row */}
        <div
  className={`relative flex flex-col md:flex-row md:items-end justify-between gap-6 border-t border-border pt-8 transition-all duration-700 delay-300 ${
    loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
  }`}
>
          <p
            className="text-foreground/70 max-w-md leading-relaxed"
            style={{ fontSize: "1.05rem" }}
          >
            CSE student at Malla Reddy Deemed to be University. Currently exploring the intersection of design, technology, and user experience. Passionate about creating meaningful digital experiences that resonate with users.
          </p>
          
        </div>
      </section>

      {/* ─── ABOUT ───────────────────────────────────────────────── */}
      <section id="about" className="px-6 md:px-8 py-16 md:py-24 border-t border-border">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
          {/* label */}
          <div className="md:col-span-1">
           
          </div>

          {/* content */}
          <div className="md:col-span-5 md:order-2 md:pl-8">
            <h2
  className="text-foreground leading-tight mb-8 transition-transform duration-300 hover:scale-105 inline-block"
              style={{
                fontFamily: "'Bodoni Moda', serif",
                fontSize: "clamp(2rem, 4vw, 3.5rem)",
                fontWeight: 700,
              }}
            >
              {" "}
              <span className="italic" style={{ color: "var(--accent)" }}>
                About Me
              </span>
            </h2>
            <div className="space-y-4 text-foreground/70 leading-relaxed hover:text-foreground transition-colors duration-500">
             <p>I'm a Computer Science student at Malla Reddy Deemed to be University, currently learning the ropes of full-stack web development. I enjoy the process of building something from scratch — figuring out how the pieces fit together, from setting up a database to designing a clean, working interface.
So far, I've built and deployed three full-stack projects as part of my internship experience:<br></br>

TaskFlow — a project management app similar to Trello, built with React, Node.js, and MySQL<br></br>
Echo Furniture — an e-commerce site for furniture, with a full shopping and checkout flow<br></br>
Vibely — a social media platform with real-time features<br></br>

Each project taught me something new — debugging deployment issues, working with databases, handling authentication, and learning to ship something that actually works end-to-end, not just in theory.</p>
            </div>
          </div>

          {/* portrait + awards */}
          <div className="md:col-span-3">
            <div className="bg-secondary aspect-[3/4] overflow-hidden mb-8">
              <img
                src={profileImg2}
                alt="Buela Bodepudi, Creative Director"
                className="w-full h-full object-cover opacity-80 hover:opacity-100 transition-opacity duration-500"
              />
            </div>
           
          </div>
        </div>
      </section>

      <Projects />

      
{/* ─── CONTACT ─────────────────────────────────────────────── */}
<section id="contact" className="px-8 py-24 border-t border-border">
  <div className="flex flex-col items-center text-center gap-12">
    <div
      className="text-muted-foreground tracking-[0.3em] uppercase text-xs"
      style={{ fontFamily: "'DM Mono', monospace" }}
    >
      Contact
    </div>

    <div className="flex flex-row justify-center gap-6 w-full max-w-4xl">
      <a  href="https://mail.google.com/mail/?view=cm&fs=1&to=bodepudibuela@gmail.com"
    target="_blank"
    rel="noopener noreferrer"
    className="flex flex-col items-center justify-center gap-2 border border-border rounded-lg py-16 flex-1 text-sm hover:bg-secondary hover:border-accent hover:scale-105 transition-all duration-300"
>
  <Mail size={50} />
  <span className="text-xs text-muted-foreground" style={{ fontFamily: "'DM Mono', monospace" }}>
    Email
  </span>
</a>

      <a  href="https://instagram.com/buelaa_025"
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center justify-center gap-2 border border-border rounded-lg py-16 flex-1 text-sm hover:bg-secondary hover:border-accent hover:scale-105 transition-all duration-300"
      >
        <Instagram size={50} />
        <span className="text-xs text-muted-foreground" style={{ fontFamily: "'DM Mono', monospace" }}>
          Instagram
        </span>
      </a>

      <a  href="https://github.com/bodepudibuela"
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center justify-center gap-2 border border-border rounded-lg py-16 flex-1 text-sm hover:bg-secondary hover:border-accent hover:scale-105 transition-all duration-300"
      >
        <Github size={50} />
        <span className="text-xs text-muted-foreground" style={{ fontFamily: "'DM Mono', monospace" }}>
          GitHub
        </span>
      </a>
    </div>
  </div>
</section>

      {/* ─── FOOTER ──────────────────────────────────────────────── */}
      <footer className="px-8 py-8 border-t border-border flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div
          className="text-muted-foreground text-xs tracking-widest hover:text-foreground transition-colors duration-300"
          
          style={{ fontFamily: "'DM Mono', monospace" }}
        >
          © Buela Bodepudi
        </div>
        <div
          className="text-muted-foreground text-xs hover:text-foreground transition-colors duration-300"
          style={{ fontFamily: "'DM Mono', monospace" }}
        >
          Designed by Buela.
        </div>
      </footer>
    </div>
  );
}
