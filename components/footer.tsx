export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-black text-white py-8 px-6 border-t border-black/20">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between">
        <p className="text-sm text-white/70">© {currentYear} Ishan Bashyal. All Rights Reserved.</p>
        <div className="flex gap-6 mt-4 md:mt-0">
          <a href="#home" className="text-sm text-white/70 hover:text-white transition">
            Home
          </a>
          <a href="#experience" className="text-sm text-white/70 hover:text-white transition">
            Experience
          </a>
          <a href="#contact" className="text-sm text-white/70 hover:text-white transition">
            Contact
          </a>
        </div>
      </div>
    </footer>
  )
}
