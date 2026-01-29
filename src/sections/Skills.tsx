import { Code2, Brain, Users } from 'lucide-react';

const skillCategories = [
  {
    title: 'Programming & Tools',
    icon: Code2,
    color: 'from-indigo-500 to-purple-500',
    skills: [
      { name: 'Flutter', level: 85 },
      { name: 'Dart', level: 80 },
      { name: 'PHP (CodeIgniter 4)', level: 85 },
      { name: 'Python (Machine Learning)', level: 70 },
      { name: 'Oracle Database (SQL, PL/SQL)', level: 75 },
      { name: 'Git & GitHub', level: 80 },
      { name: 'VS Code', level: 90 },
    ],
  },
  {
    title: 'Concepts & Methodologies',
    icon: Brain,
    color: 'from-cyan-500 to-blue-500',
    skills: [
      { name: 'Clean Code & Refactoring', level: 85 },
      { name: 'Code Smell Analysis', level: 80 },
      { name: 'Object-Oriented Programming', level: 85 },
      { name: 'Machine Learning (Classification)', level: 70 },
      { name: 'Database Administration', level: 75 },
    ],
  },
  {
    title: 'Soft Skills',
    icon: Users,
    color: 'from-emerald-500 to-teal-500',
    skills: [
      { name: 'Problem Analysis', level: 90 },
      { name: 'Troubleshooting', level: 85 },
      { name: 'Time Management', level: 80 },
      { name: 'Technical Communication', level: 85 },
      { name: 'High Curiosity & Learning', level: 95 },
    ],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="py-24 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-cyan-950/10 to-transparent" />
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-indigo-400 text-sm font-medium uppercase tracking-wider">Expertise</span>
          <h2 className="text-3xl sm:text-4xl font-bold mt-2 mb-4">
            <span className="text-slate-100">Skills & </span>
            <span className="text-gradient">Technologies</span>
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
            A comprehensive overview of my technical skills and professional competencies.
          </p>
        </div>

        {/* Skills Grid */}
        <div className="grid lg:grid-cols-3 gap-8">
          {skillCategories.map((category, index) => (
            <div
              key={index}
              className="group rounded-2xl bg-white/5 border border-white/10 overflow-hidden hover:border-indigo-500/50 transition-all duration-500"
            >
              {/* Header */}
              <div className="p-6 border-b border-white/10">
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${category.color} flex items-center justify-center`}>
                    <category.icon className="w-5 h-5 text-white" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-100">{category.title}</h3>
                </div>
              </div>

              {/* Skills List */}
              <div className="p-6 space-y-4">
                {category.skills.map((skill, i) => (
                  <div key={i} className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-slate-300 text-sm">{skill.name}</span>
                      <span className="text-slate-500 text-xs">{skill.level}%</span>
                    </div>
                    <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full bg-gradient-to-r ${category.color} transition-all duration-1000 ease-out`}
                        style={{ width: `${skill.level}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Tech Stack Icons */}
        <div className="mt-16 text-center">
          <h3 className="text-slate-400 text-sm font-medium mb-6 uppercase tracking-wider">Tech Stack</h3>
          <div className="flex flex-wrap justify-center gap-4">
            {['Flutter', 'Dart', 'PHP', 'CodeIgniter', 'Python', 'MySQL', 'Git', 'REST API'].map((tech, i) => (
              <span
                key={i}
                className="px-4 py-2 rounded-full bg-white/5 border border-white/10 text-slate-300 text-sm hover:border-indigo-500 hover:text-indigo-400 transition-all duration-300"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
