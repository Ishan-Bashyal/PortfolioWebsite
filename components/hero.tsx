"use client"
import { Github } from "lucide-react"

export default function Hero() {
  return (
    <section id="home" className="pt-32 pb-16 px-6 max-w-6xl mx-auto">
      <div className="grid md:grid-cols-2 gap-12 items-center">
        {/* Left Content */}
        <div>
          <h1 className="text-5xl md:text-6xl font-bold mb-4 leading-tight">Ishan Bashyal</h1>
          <p className="text-xl text-black/60 mb-2 font-medium">BSc. Hons Computing with AI Student</p>
          <p className="text-lg text-black/70 mb-8">Aspiring Software Developer | Passionate about AI & Design</p>

          <a
            href="https://github.com/Ishan-Bashyal"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 bg-black text-white font-medium rounded hover:bg-black/80 transition"
          >
            <Github size={20} />
            View My GitHub
          </a>
        </div>

        {/* Right - Profile Image */}
        <div className="flex justify-center">
          <div className="w-64 h-64 bg-black/5 border-2 border-black/20 rounded-lg overflow-hidden">
            <img src="/potato.jpg" alt="Ishan Bashyal Profile" className="w-full h-full object-cover" />
          </div>
        </div>
      </div>
    </section>
  )
}
