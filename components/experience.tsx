export default function Experience() {
  return (
    <section id="experience" className="py-16 px-6 bg-black/2 border-t border-black/10">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold mb-12 tracking-tight">Experience</h2>

        <div className="grid md:grid-cols-3 gap-12">
          {/* Key Projects */}
          <div>
            <h3 className="text-lg font-bold mb-6 pb-3 border-b-2 border-black">Key Projects</h3>
            <div className="space-y-5">
              <div>
                <h4 className="font-semibold mb-1">First-git</h4>
                <p className="text-sm text-black/60">Basic HTML project demonstrating web design principles.</p>
              </div>
              <div>
                <h4 className="font-semibold mb-1">C-Programming</h4>
                <p className="text-sm text-black/60">Developed efficient algorithms in C.</p>
              </div>
              <div>
                <h4 className="font-semibold mb-1">Python</h4>
                <p className="text-sm text-black/60">Automation and scripting project solving real-world problems.</p>
              </div>
              <div>
                <h4 className="font-semibold mb-1">Software-design</h4>
                <p className="text-sm text-black/60">C# project applying OOP and software architecture.</p>
              </div>
            </div>
          </div>

          {/* Web Development & Design */}
          <div>
            <h3 className="text-lg font-bold mb-6 pb-3 border-b-2 border-black">Web Development & Design</h3>
            <div className="space-y-5">
              <div>
                <h4 className="font-semibold mb-2">WordPress</h4>
                <p className="text-sm text-black/60 mb-2">Built websites using WordPress, showcased on personal site</p>
                <a
                  href="https://ishanbashyal.com.np"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-medium text-black hover:underline"
                >
                  ishanbashyal.com.np →
                </a>
              </div>
              <div>
                <h4 className="font-semibold mb-1">UI/UX Design</h4>
                <p className="text-sm text-black/60">Skilled in Figma for designing user-friendly interfaces.</p>
              </div>
            </div>
          </div>

          {/* Version Control */}
          <div>
            <h3 className="text-lg font-bold mb-6 pb-3 border-b-2 border-black">Version Control & Collaboration</h3>
            <div className="space-y-4">
              <p className="text-sm text-black/70">
                Active contributor on GitHub, familiar with Git best practices demonstrated through projects like
                First-git, C-Programming, Python, and Software-design.
              </p>
              <a
                href="https://github.com/Ishan-Bashyal"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block text-sm font-medium text-black hover:underline"
              >
                View GitHub Profile →
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
