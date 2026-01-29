import { Code2, Smartphone, Server, Sparkles } from 'lucide-react';

const highlights = [
  {
    icon: Smartphone,
    title: 'Mobile Development',
    description: 'Flutter & Dart for cross-platform apps',
    color: 'from-indigo-500 to-purple-500',
  },
  {
    icon: Server,
    title: 'Backend Engineering',
    description: 'PHP with CodeIgniter 4, REST APIs',
    color: 'from-cyan-500 to-blue-500',
  },
  {
    icon: Code2,
    title: 'Frontend Development',
    description: 'Modern web technologies & frameworks',
    color: 'from-emerald-500 to-teal-500',
  },
  {
    icon: Sparkles,
    title: 'Clean Code Advocate',
    description: 'Refactoring & code smell analysis',
    color: 'from-amber-500 to-orange-500',
  },
];

export default function About() {
  return (
    <section id="about" className="py-24 relative">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-indigo-400 text-sm font-medium uppercase tracking-wider">About Me</span>
          <h2 className="text-3xl sm:text-4xl font-bold mt-2 mb-4">
            <span className="text-slate-100">Who I </span>
            <span className="text-gradient">Am</span>
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Bio Text */}
          <div className="space-y-6">
            <p className="text-slate-300 text-lg leading-relaxed">
              A highly dedicated third-year Informatics Engineering student at 
              <span className="text-indigo-400 font-medium"> Politeknik Elektronika Negeri Surabaya</span> with a 
              strong interest in mobile application development, backend, and frontend engineering.
            </p>
            <p className="text-slate-400 leading-relaxed">
              I possess solid practical experience in applying <span className="text-cyan-400">Clean Code principles</span> and 
              analyzing code smells to build maintainable software. My hands-on experience includes 
              Flutter development for mobile applications and full-stack PHP applications using CodeIgniter 4.
            </p>
            <p className="text-slate-400 leading-relaxed">
              Currently maintaining a <span className="text-emerald-400 font-medium">GPA of 3.59/4.00</span>, I'm actively 
              seeking opportunities to contribute to impactful projects and grow as a software engineer.
            </p>

            {/* Quick Stats */}
            <div className="grid grid-cols-3 gap-6 pt-6">
              <div className="text-center p-4 rounded-xl bg-white/5 border border-white/10">
                <div className="text-2xl sm:text-3xl font-bold text-indigo-400">3.59</div>
                <div className="text-xs sm:text-sm text-slate-500 mt-1">GPA</div>
              </div>
              <div className="text-center p-4 rounded-xl bg-white/5 border border-white/10">
                <div className="text-2xl sm:text-3xl font-bold text-cyan-400">2+</div>
                <div className="text-xs sm:text-sm text-slate-500 mt-1">Years Exp</div>
              </div>
              <div className="text-center p-4 rounded-xl bg-white/5 border border-white/10">
                <div className="text-2xl sm:text-3xl font-bold text-emerald-400">5+</div>
                <div className="text-xs sm:text-sm text-slate-500 mt-1">Projects</div>
              </div>
            </div>
          </div>

          {/* Highlight Cards */}
          <div className="grid sm:grid-cols-2 gap-4">
            {highlights.map((item, index) => (
              <div
                key={index}
                className="group p-6 rounded-xl bg-white/5 border border-white/10 hover:border-indigo-500/50 transition-all duration-300 hover:-translate-y-1"
              >
                <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${item.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  <item.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-slate-100 font-semibold mb-2">{item.title}</h3>
                <p className="text-slate-400 text-sm">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
