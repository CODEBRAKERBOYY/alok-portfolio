import { Github } from 'lucide-react'

const projects = [
  {
    title: "EvalForge AI",
    emoji: "🧪",
    description: "Human-in-the-loop evaluation platform for AI customer-support responses about orders, delivery, returns, and refunds in English, Hindi, and Hinglish. In development.",
    tech: ["LLM Evaluation", "Human Review", "Evaluation Workflows"],
    github: "https://github.com/CODEBRAKERBOYY/evalforge-ai",
    date: "In Development",
    badge: "In Development",
    highlights: ["Policy-based response evaluation", "Reviewer labels and model comparisons", "Regression checks for accuracy and policy compliance"]
  },
  {
    title: "IoT Patient Health Monitor",
    emoji: "🏥",
    description: "Real-time healthcare monitoring system that captures temperature and heart-rate data from sensors and Arduino, streams readings to ThingSpeak, and uses machine-learning analysis to flag abnormal patterns.",
    tech: ["Arduino Uno", "ESP8266", "C++", "ThingSpeak API", "Machine Learning"],
    github: "https://github.com/CODEBRAKERBOYY/IoT-Based-patient-Monitoring-System-using-sensor-Arduino-and-Machine-learning-",
    date: "Oct 2025 – Apr 2026",
    badge: "🏆 Final Year Project",
    highlights: [
      "Captures body temperature and heart-rate data",
      "Streams sensor readings to ThingSpeak",
      "Applies ML-based abnormal-pattern analysis"
    ]
  },
  {
    title: "Greenhouse Tracker",
    emoji: "🌱",
    description: "MERN job application tracker with secure authentication, CRUD workflows, application status tracking, and responsive analytics dashboards. Also includes LLM-based resume matching and cover-letter generation.",
    tech: ["React", "Node.js", "Express.js", "MongoDB", "JWT", "Recharts", "Groq API", "OpenAI API"],
    github: "https://github.com/CODEBRAKERBOYY/Greenhouse-Tracker",
    date: "2026",
    badge: "",
    highlights: [
      "Secure JWT authentication and CRUD workflows",
      "Application status tracking and analytics dashboards",
      "Resume matching and cover-letter generation with Groq Llama 3.3 / OpenAI APIs"
    ]
  },
  {
    title: "Blackbox Recruiter",
    emoji: "🤖",
    description: "AI resume analyzer that screens resumes against job descriptions, identifies ATS match scores and skill gaps, and produces strengths and rewrite suggestions.",
    tech: ["React", "Vite", "Tailwind CSS", "Groq API", "Llama 3.3 70B", "Vercel"],
    github: "https://github.com/CODEBRAKERBOYY/blackbox-recruiter",
    date: "Jan 2026 – Feb 2026",
    badge: "",
    highlights: [
      "Compares resumes with job descriptions",
      "Surfaces match scores, skill gaps, and strengths",
      "Returns structured analysis in under 3 seconds"
    ]
  },
  {
    title: "KnowMap",
    emoji: "🗺️",
    description: "AI-driven system that extracts key concepts across domains using NLP and Sentence Transformer embeddings. Created an interactive cross-domain knowledge graph using NetworkX + PyVis.",
    tech: ["Python", "spaCy", "Sentence-Transformers", "NetworkX", "PyVis", "Streamlit"],
    github: "https://github.com/CODEBRAKERBOYY/Knowmap-cross-domain-knowledge-mapping-using-AI",
    date: "Sep 2025 – Nov 2025",
    badge: "🏢 Infosys Internship",
    highlights: [
      "NLP concept extraction",
      "Interactive knowledge graph",
      "Deployed via Streamlit + Ngrok"
    ]
  },
  {
    title: "Glaucoma Detection Model",
    emoji: "👁️",
    description: "Vision Transformer-based retinal-image classifier for glaucoma detection, with preprocessing improvements and TPU-accelerated training.",
    tech: ["Python", "PyTorch", "ViT-B16", "OpenCV", "Google Colab"],
    github: "https://github.com/CODEBRAKERBOYY/Glaucoma-Detection-Model",
    date: "Apr 2024 – Jun 2024",
    badge: "",
    highlights: [
      "CLAHE preprocessing",
      "Normalization to improve prediction quality",
      "Used TPU acceleration to reduce training time to under 30 minutes"
    ]
  },
  {
    title: "AI Chatbot",
    emoji: "💬",
    description: "Python chatbot built with Hugging Face BlenderBot, organized in a clean application structure with dependency-managed deployment.",
    tech: ["Python", "Streamlit", "Hugging Face", "BlenderBot"],
    github: "https://github.com/CODEBRAKERBOYY/AI-Chatbot",
    date: "2026",
    badge: "",
    highlights: ["Conversational interface with BlenderBot", "Streamlit application", "Dependency-managed deployment workflow"]
  }
]

export default function Projects() {
  return (
    <section id="projects" className="py-20 px-6">
      <div className="max-w-6xl mx-auto">

        {/* Section Title */}
        <div className="text-center mb-16">
          <p className="text-purple-400 text-sm font-medium tracking-widest uppercase mb-2">What I Have Built</p>
          <h2 className="text-4xl md:text-5xl font-bold text-white">My <span className="text-purple-500">Projects</span></h2>
          <div className="w-20 h-1 bg-purple-500 mx-auto mt-4 rounded-full"></div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project) => (
            <div
              key={project.title}
              className="bg-white/5 border border-white/10 rounded-2xl p-6 hover:border-purple-500/50 transition flex flex-col gap-4"
            >
              {/* Header */}
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <span className="text-3xl">{project.emoji}</span>
                  <div>
                    <h3 className="text-white font-bold text-xl">{project.title}</h3>
                    <p className="text-gray-500 text-sm">{project.date}</p>
                  </div>
                </div>
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`View ${project.title} on GitHub`}
                  className="p-2 bg-white/5 hover:bg-white/10 rounded-full border border-white/10 hover:border-purple-500 transition"
                >
                  <Github size={16} />
                </a>
              </div>

              {/* Badge */}
              {project.badge && (
                <span className="self-start bg-purple-500/20 border border-purple-500/40 text-purple-300 text-xs px-3 py-1 rounded-full">
                  {project.badge}
                </span>
              )}

              {/* Description */}
              <p className="text-gray-400 leading-relaxed text-sm">
                {project.description}
              </p>

              {/* Highlights */}
              <div className="flex flex-col gap-1">
                {project.highlights.map((h) => (
                  <div key={h} className="flex items-center gap-2 text-sm text-gray-300">
                    <span className="w-1.5 h-1.5 bg-purple-400 rounded-full flex-shrink-0"></span>
                    {h}
                  </div>
                ))}
              </div>

              {/* Tech Stack */}
              <div className="flex flex-wrap gap-2 mt-auto pt-2 border-t border-white/10">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="bg-purple-500/10 border border-purple-500/30 text-purple-300 text-xs px-3 py-1 rounded-full"
                  >
                    {t}
                  </span>
                ))}
              </div>

            </div>
          ))}
        </div>

        {/* GitHub CTA */}
        <div className="text-center mt-12">
          <a
            href="https://github.com/CODEBRAKERBOYY"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 border border-white/20 hover:border-purple-500 text-white px-8 py-3 rounded-full font-medium transition"
          >
            <Github size={20} />
            View All Projects on GitHub
          </a>
        </div>

      </div>
    </section>
  )
}
