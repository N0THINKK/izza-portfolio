import { Heart, Users, Calendar, Target } from 'lucide-react';

const volunteerExperiences = [
  {
    role: 'Instructor Committee',
    organization: 'Outbound by HIMIT PENS',
    period: 'February 2025',
    description: 'Served as a committee member for an outbound event organized by HIMIT PENS, demonstrating leadership and organizational skills.',
    responsibilities: [
      'Led a team of 10 members effectively',
      'Demonstrated strong managerial skills and attention to detail',
      'Built effective collaboration and communication within the team',
      'Ensured smooth execution of event activities',
    ],
  },
];

export default function Volunteer() {
  return (
    <section id="volunteer" className="py-24 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-emerald-950/10 to-transparent" />
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-indigo-400 text-sm font-medium uppercase tracking-wider">Community</span>
          <h2 className="text-3xl sm:text-4xl font-bold mt-2 mb-4">
            <span className="text-slate-100">Volunteer </span>
            <span className="text-gradient">Experience</span>
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
            Contributing to the community while developing leadership and teamwork skills.
          </p>
        </div>

        {/* Volunteer Cards */}
        <div className="max-w-3xl mx-auto">
          {volunteerExperiences.map((exp, index) => (
            <div
              key={index}
              className="group rounded-2xl bg-white/5 border border-white/10 overflow-hidden hover:border-emerald-500/50 transition-all duration-500"
            >
              <div className="p-6 sm:p-8">
                {/* Header */}
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-6">
                  <div className="flex items-start gap-4">
                    <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center flex-shrink-0">
                      <Heart className="w-7 h-7 text-white" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-slate-100 mb-1">{exp.role}</h3>
                      <p className="text-emerald-400 font-medium">{exp.organization}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 text-slate-500 bg-white/5 px-3 py-1.5 rounded-full self-start">
                    <Calendar className="w-4 h-4" />
                    <span className="text-sm">{exp.period}</span>
                  </div>
                </div>

                {/* Description */}
                <p className="text-slate-400 mb-6 leading-relaxed">{exp.description}</p>

                {/* Responsibilities */}
                <div className="space-y-3">
                  <h4 className="text-sm font-semibold text-slate-300 uppercase tracking-wider flex items-center gap-2">
                    <Target className="w-4 h-4 text-emerald-400" />
                    Key Responsibilities
                  </h4>
                  <div className="grid sm:grid-cols-2 gap-3">
                    {exp.responsibilities.map((resp, i) => (
                      <div
                        key={i}
                        className="flex items-start gap-3 p-3 rounded-lg bg-white/5 border border-white/5"
                      >
                        <Users className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                        <span className="text-slate-400 text-sm">{resp}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Leadership Note */}
        <div className="mt-12 text-center">
          <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-emerald-500/10 border border-emerald-500/20">
            <Users className="w-5 h-5 text-emerald-400" />
            <span className="text-slate-300 text-sm">
              Led a team of <span className="text-emerald-400 font-medium">10 members</span> effectively
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
