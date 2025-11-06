export default function Skills() {
  const technicalSkills = ["Python", "C", "C#", "HTML", "CSS", "WordPress", "Git", "GitHub", "Figma"]

  const softwareSkills = ["OOP", "Algorithms", "Data Structures"]

  const additionalSkills = ["Problem-solving", "Collaboration", "Teamwork"]

  return (
    <section id="skills" className="py-16 px-6 bg-black/2 border-t border-black/10">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold mb-12 tracking-tight">Skills</h2>

        <div className="grid md:grid-cols-3 gap-12">
          {/* Technical Skills */}
          <div>
            <h3 className="text-lg font-bold mb-6 pb-3 border-b-2 border-black">Technical Skills</h3>
            <div className="flex flex-wrap gap-3">
              {technicalSkills.map((skill) => (
                <span key={skill} className="px-4 py-2 bg-black text-white text-sm font-medium rounded">
                  {skill}
                </span>
              ))}
            </div>
            <div className="mt-6">
              <h4 className="font-semibold mb-3">Software Development</h4>
              <div className="flex flex-wrap gap-3">
                {softwareSkills.map((skill) => (
                  <span
                    key={skill}
                    className="px-4 py-2 bg-black/10 text-black text-sm font-medium rounded border border-black/20"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Additional Skills */}
          <div className="md:col-span-2">
            <h3 className="text-lg font-bold mb-6 pb-3 border-b-2 border-black">Additional Skills</h3>
            <div className="flex flex-wrap gap-3">
              {additionalSkills.map((skill) => (
                <span
                  key={skill}
                  className="px-4 py-2 bg-black/10 text-black text-sm font-medium rounded border border-black/20"
                >
                  {skill}
                </span>
              ))}
            </div>

            <div className="mt-8">
              <h4 className="font-semibold text-black/70 mb-4">
                Continuously learning and improving through real-world projects and hands-on experience.
              </h4>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
