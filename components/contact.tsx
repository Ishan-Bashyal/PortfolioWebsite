import { Mail, Linkedin, Github, Phone, MapPin } from "lucide-react"

export default function Contact() {
  return (
    <section id="contact" className="py-16 px-6 border-t border-black/10">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold mb-12 tracking-tight">Contact</h2>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div className="space-y-6">
            <div className="flex items-start gap-4">
              <Phone className="mt-1 flex-shrink-0" size={20} />
              <div>
                <p className="font-semibold mb-1">Phone</p>
                <a href="tel:+9779765242596" className="text-black/60 hover:text-black transition">
                  +977-9765242596
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <Mail className="mt-1 flex-shrink-0" size={20} />
              <div>
                <p className="font-semibold mb-1">Email</p>
                <a
                  href="mailto:ishanbashyal11@gmail.com"
                  className="text-black/60 hover:text-black transition break-all"
                >
                  ishanbashyal11@gmail.com
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <MapPin className="mt-1 flex-shrink-0" size={20} />
              <div>
                <p className="font-semibold mb-1">Location</p>
                <p className="text-black/60">Kalopul-05, Kathmandu, Nepal</p>
              </div>
            </div>
          </div>

          {/* Social Links */}
          <div className="space-y-6">
            <div className="flex items-start gap-4">
              <Linkedin className="mt-1 flex-shrink-0" size={20} />
              <div>
                <p className="font-semibold mb-1">LinkedIn</p>
                <a
                  href="https://www.linkedin.com/in/ishan-bashyal-61494130b/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-black/60 hover:text-black transition break-all"
                >
                  ishan-bashyal-61494130b →
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <Github className="mt-1 flex-shrink-0" size={20} />
              <div>
                <p className="font-semibold mb-1">GitHub</p>
                <a
                  href="https://github.com/Ishan-Bashyal"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-black/60 hover:text-black transition"
                >
                  Ishan-Bashyal →
                </a>
              </div>
            </div>

            <div className="mt-8 p-6 bg-black/5 border border-black/10 rounded-lg">
              <p className="text-sm text-black/60">
                Feel free to reach out for collaboration opportunities, project discussions, or just to connect!
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
