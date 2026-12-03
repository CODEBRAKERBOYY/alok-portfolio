const certificates = [
  { name: "Supervised Machine Learning", org: "Coursera" },
  { name: "Google Bits and Bytes of Computer Networking", org: "Google" },
  { name: "Introduction to Generative AI", org: "Google / Coursera" },
  { name: "AI Agent Fundamentals with Azure AI Foundry", org: "Microsoft" },
  { name: "Agentblazer Champion", org: "Salesforce" },
  { name: "Cloud Infrastructure AI Foundations Associate", org: "Oracle" },
  { name: "Fabric Data Engineer Associate", org: "Microsoft" },
  { name: "Fabric Analytics Engineer Associate", org: "Microsoft" },
  { name: "SQL AI Developer Associate", org: "Microsoft" },
]

export default function Experience() {
  return (
    <section id="experience" className="py-20 px-6">
      <div className="max-w-6xl mx-auto">

        {/* Section Title */}
        <div className="text-center mb-16">
          <p className="text-purple-400 text-sm font-medium tracking-widest uppercase mb-2">My Journey</p>
          <h2 className="text-4xl md:text-5xl font-bold text-white">Experience & <span className="text-purple-500">Education</span></h2>
          <div className="w-20 h-1 bg-purple-500 mx-auto mt-4 rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">

          {/* Experience */}
          <div>
            <h3 className="text-2xl font-bold text-white mb-8 flex items-center gap-3">
              <span className="text-purple-400">💼</span> Experience
            </h3>
            <div className="relative border-l-2 border-purple-500/30 pl-8 space-y-6">
              <div className="relative">
                <div className="absolute -left-10 w-4 h-4 bg-purple-500 rounded-full border-4 border-black"></div>
                <div className="bg-white/5 border border-white/10 rounded-2xl p-6 hover:border-purple-500/50 transition">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h4 className="text-white font-bold text-lg">AI Trainer</h4>
                      <p className="text-purple-400 font-medium">Mercor</p>
                    </div>
                    <span className="text-gray-500 text-sm bg-white/5 px-3 py-1 rounded-full">Current</span>
                  </div>
                </div>
              </div>
              <div className="relative">
                <div className="absolute -left-10 w-4 h-4 bg-purple-500/70 rounded-full border-4 border-black"></div>
                <div className="bg-white/5 border border-white/10 rounded-2xl p-6 hover:border-purple-500/50 transition">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h4 className="text-white font-bold text-lg">AI Data Annotator &amp; Evaluator</h4>
                      <p className="text-purple-400 font-medium">Outlier</p>
                    </div>
                    <span className="text-gray-500 text-sm bg-white/5 px-3 py-1 rounded-full">Remote</span>
                  </div>
                  <p className="text-gray-500 text-sm mb-3">Oct 2026 · 1 mo</p>
                  <ul className="space-y-2">
                    <li className="text-gray-400 text-sm">Completed AI data annotation and evaluation tasks for Project Aether, following project guidelines and maintaining accuracy and consistency.</li>
                  </ul>
                </div>
              </div>
              <div className="relative">
                <div className="absolute -left-10 w-4 h-4 bg-purple-500/70 rounded-full border-4 border-black"></div>
                <div className="bg-white/5 border border-white/10 rounded-2xl p-6 hover:border-purple-500/50 transition">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h4 className="text-white font-bold text-lg">Video Annotator</h4>
                      <p className="text-purple-400 font-medium">Atlas Capture</p>
                    </div>
                    <span className="text-gray-500 text-sm bg-white/5 px-3 py-1 rounded-full">Remote</span>
                  </div>
                  <p className="text-gray-500 text-sm mb-3">Jul 2026 – Sep 2026</p>
                  <ul className="space-y-2">
                    <li className="text-gray-400 text-sm">Labeled and timestamped video segments according to project annotation guidelines.</li>
                    <li className="text-gray-400 text-sm">Applied project criteria to keep annotations accurate and consistent.</li>
                  </ul>
                </div>
              </div>
              <div className="relative">
                <div className="absolute -left-10 w-4 h-4 bg-purple-500 rounded-full border-4 border-black"></div>
                <div className="bg-white/5 border border-white/10 rounded-2xl p-6 hover:border-purple-500/50 transition">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h4 className="text-white font-bold text-lg">AI Intern</h4>
                      <p className="text-purple-400 font-medium">Infosys Springboard</p>
                    </div>
                    <span className="text-gray-500 text-sm bg-white/5 px-3 py-1 rounded-full">Virtual</span>
                  </div>
                  <p className="text-gray-500 text-sm mb-3">Sep 2025 – Nov 2025</p>
                  <ul className="space-y-2">
                    <li className="text-gray-400 text-sm">Built KnowMap, a Python NLP application that extracts domain concepts and connects related ideas using spaCy and Sentence-Transformer embeddings.</li>
                    <li className="text-gray-400 text-sm">Represented cross-domain concept relationships as an interactive knowledge graph with NetworkX.</li>
                    <li className="text-gray-400 text-sm">Created a Streamlit interface with PyVis visualization for concept extraction, similarity scoring, and graph exploration.</li>
                  </ul>
                  <div className="flex flex-wrap gap-2 mt-4">
                    {["Python", "spaCy", "Sentence-Transformers", "NetworkX", "Streamlit"].map((t) => (
                      <span key={t} className="bg-purple-500/10 border border-purple-500/30 text-purple-300 text-xs px-2 py-1 rounded-full">{t}</span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Education */}
          <div>
            <h3 className="text-2xl font-bold text-white mb-8 flex items-center gap-3">
              <span className="text-purple-400">🎓</span> Education
            </h3>
            <div className="relative border-l-2 border-purple-500/30 pl-8 space-y-8">
              <div className="relative">
                <div className="absolute -left-10 w-4 h-4 bg-purple-500 rounded-full border-4 border-black"></div>
                <div className="bg-white/5 border border-white/10 rounded-2xl p-6 hover:border-purple-500/50 transition">
                  <h4 className="text-white font-bold text-lg">B.Tech Computer Science</h4>
                  <p className="text-purple-400 font-medium">Pranveer Singh Institute of Technology</p>
                  <p className="text-gray-500 text-sm mt-1">Kanpur, India • 2022 – 2026</p>
                </div>
              </div>
              <div className="relative">
                <div className="absolute -left-10 w-4 h-4 bg-purple-500/50 rounded-full border-4 border-black"></div>
                <div className="bg-white/5 border border-white/10 rounded-2xl p-6 hover:border-purple-500/50 transition">
                  <h4 className="text-white font-bold text-lg">Senior Secondary (XII)</h4>
                  <p className="text-purple-400 font-medium">Kendriya Vidyalaya</p>
                  <p className="text-gray-500 text-sm mt-1">Kanpur, India • 2020 – 2021</p>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Certificates */}
        <div className="mt-20">
          <h3 className="text-2xl font-bold text-white mb-8 flex items-center gap-3">
            <span className="text-purple-400">🏆</span> Certifications
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {certificates.map((cert) => (
              <div
                key={cert.name}
                className="bg-white/5 border border-white/10 rounded-xl p-5 hover:border-purple-500/50 transition"
              >
                <p className="text-white text-sm font-medium">{cert.name}</p>
                <p className="text-purple-400 text-xs mt-1">{cert.org}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Achievements */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white/5 border border-white/10 rounded-2xl p-6 text-center hover:border-purple-500/50 transition">
            <p className="text-4xl mb-3">⭐</p>
            <p className="text-white font-bold text-lg">5-Star C++</p>
            <p className="text-gray-400 text-sm mt-1">HackerRank</p>
          </div>
          <div className="bg-white/5 border border-white/10 rounded-2xl p-6 text-center hover:border-purple-500/50 transition">
            <p className="text-4xl mb-3">💻</p>
            <p className="text-white font-bold text-lg">400+ Problems</p>
            <p className="text-gray-400 text-sm mt-1">LeetCode</p>
          </div>
          <div className="bg-white/5 border border-white/10 rounded-2xl p-6 text-center hover:border-purple-500/50 transition">
            <p className="text-4xl mb-3">🏅</p>
            <p className="text-white font-bold text-lg">Top 10% Nationwide</p>
            <p className="text-gray-400 text-sm mt-1">eLitmus pH Test</p>
          </div>
        </div>

      </div>

    </section>
  )
}
