import { Calendar, ExternalLink, CheckCircle2 } from 'lucide-react';

const experiences = [
  {
    company: 'Adibasa (Android Application)',
    platform: 'Google Play',
    type: 'Industry-Academic Collaboration Project (PDBL)',
    period: 'March 2025 – December 2025',
    role: 'Mobile Frontend Developer',
    description: 'Contributed as a mobile frontend developer in an industry-academic collaboration project, developing the Adibasa Android application.',
    achievements: [
      'Developed mobile frontend using Flutter and Dart framework',
      'Designed and implemented core application features, including home widgets and state management',
      'Troubleshot complex build errors and resolved integration issues',
      'Ensured seamless integration between mobile client and backend services',
      'Applied Clean Code principles and refactored code to improve long-term scalability',
    ],
    technologies: ['Flutter', 'Dart', 'State Management', 'REST API'],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="py-24 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-indigo-950/10 to-transparent" />
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-indigo-400 text-sm font-medium uppercase tracking-wider">Experience</span>
          <h2 className="text-3xl sm:text-4xl font-bold mt-2 mb-4">
            <span className="text-slate-100">Work </span>
            <span className="text-gradient">Experience</span>
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
            Professional experience in mobile and full-stack development through industry-academic collaboration.
          </p>
        </div>

        {/* Experience Cards */}
        <div className="max-w-4xl mx-auto space-y-8">
          {experiences.map((exp, index) => (
            <div
              key={index}
              className="group relative rounded-2xl bg-white/5 border border-white/10 overflow-hidden hover:border-indigo-500/50 transition-all duration-500"
            >
              {/* Glow effect */}
              <div className="absolute -inset-px bg-gradient-to-r from-indigo-500/20 to-cyan-500/20 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-xl" />
              
              <div className="relative p-6 sm:p-8">
                {/* Header */}
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-6">
                  <div>
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="text-xl sm:text-2xl font-bold text-slate-100">{exp.company}</h3>
                      <a
                        href="#"
                        className="text-slate-500 hover:text-indigo-400 transition-colors"
                      >
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    </div>
                    <p className="text-indigo-400 font-medium">{exp.type}</p>
                    <p className="text-slate-500 text-sm mt-1">{exp.role}</p>
                  </div>
                  <div className="flex items-center gap-2 text-slate-500 bg-white/5 px-3 py-1.5 rounded-full self-start">
                    <Calendar className="w-4 h-4" />
                    <span className="text-sm">{exp.period}</span>
                  </div>
                </div>

                {/* Description */}
                <p className="text-slate-400 mb-6 leading-relaxed">{exp.description}</p>

                {/* Achievements */}
                <div className="space-y-3 mb-6">
                  <h4 className="text-sm font-semibold text-slate-300 uppercase tracking-wider">Key Achievements</h4>
                  <ul className="space-y-2">
                    {exp.achievements.map((achievement, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <CheckCircle2 className="w-5 h-5 text-emerald-400 flex-shrink-0 mt-0.5" />
                        <span className="text-slate-400 text-sm leading-relaxed">{achievement}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Technologies */}
                <div className="flex flex-wrap gap-2">
                  {exp.technologies.map((tech, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 text-xs font-medium rounded-full bg-indigo-500/10 text-indigo-400 border border-indigo-500/20"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
