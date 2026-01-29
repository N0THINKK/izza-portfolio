import { ExternalLink, Github, Layers } from 'lucide-react';

const projects = [
  {
    title: 'Auction Website',
    subtitle: 'Full-Stack Web Application',
    description: 'A complete auction platform built with CodeIgniter 4, featuring real-time bidding, user authentication, and comprehensive admin panel.',
    features: [
      'User authentication and authorization system',
      'Product management with image uploads',
      'Complete auction logic and real-time bidding',
      'Transaction and payment handling modules',
      'Admin panel for site management and user verification',
    ],
    technologies: ['PHP', 'CodeIgniter 4', 'MySQL', 'Bootstrap', 'JavaScript'],
    githubUrl: 'https://github.com/N0THINKK',
    liveUrl: null,
    color: 'from-orange-500 to-red-500',
  },
  {
    title: 'Vehicare',
    subtitle: 'Flutter Mobile Application',
    description: 'A vehicle maintenance tracking app built with Flutter, helping users manage their vehicle service schedules and emergency needs.',
    features: [
      'Maintenance schedule tracking and reminders',
      'Emergency assistance features',
      'Provider pattern for global state management',
      'Clean and intuitive user interface',
      'Cross-platform mobile support',
    ],
    technologies: ['Flutter', 'Dart', 'Provider', 'REST API'],
    githubUrl: 'https://github.com/N0THINKK',
    liveUrl: null,
    color: 'from-indigo-500 to-purple-500',
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-24 relative">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-indigo-400 text-sm font-medium uppercase tracking-wider">Portfolio</span>
          <h2 className="text-3xl sm:text-4xl font-bold mt-2 mb-4">
            <span className="text-slate-100">Featured </span>
            <span className="text-gradient">Projects</span>
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
            A selection of my recent work showcasing my skills in mobile and web development.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {projects.map((project, index) => (
            <div
              key={index}
              className="group relative rounded-2xl bg-white/5 border border-white/10 overflow-hidden hover:border-indigo-500/50 transition-all duration-500 hover:-translate-y-2"
            >
              {/* Gradient header */}
              <div className={`h-2 bg-gradient-to-r ${project.color}`} />
              
              <div className="p-6 sm:p-8">
                {/* Icon & Title */}
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${project.color} flex items-center justify-center`}>
                      <Layers className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-slate-100">{project.title}</h3>
                      <p className="text-indigo-400 text-sm">{project.subtitle}</p>
                    </div>
                  </div>
                </div>

                {/* Description */}
                <p className="text-slate-400 mb-6 leading-relaxed">{project.description}</p>

                {/* Features */}
                <div className="space-y-2 mb-6">
                  {project.features.slice(0, 3).map((feature, i) => (
                    <div key={i} className="flex items-start gap-2">
                      <div className={`w-1.5 h-1.5 rounded-full bg-gradient-to-r ${project.color} mt-2 flex-shrink-0`} />
                      <span className="text-slate-500 text-sm">{feature}</span>
                    </div>
                  ))}
                </div>

                {/* Technologies */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.technologies.map((tech, i) => (
                    <span
                      key={i}
                      className="px-2.5 py-1 text-xs font-medium rounded-md bg-white/5 text-slate-400 border border-white/10"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Links */}
                <div className="flex items-center gap-3">
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-4 py-2 rounded-lg bg-white/5 border border-white/10 text-slate-300 hover:text-white hover:border-indigo-500 hover:bg-indigo-500/10 transition-all duration-300 text-sm"
                  >
                    <Github className="w-4 h-4" />
                    Code
                  </a>
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 px-4 py-2 rounded-lg bg-indigo-600 text-white hover:bg-indigo-500 transition-all duration-300 text-sm"
                    >
                      <ExternalLink className="w-4 h-4" />
                      Live Demo
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
