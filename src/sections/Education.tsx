import { GraduationCap, Calendar, MapPin, Award } from 'lucide-react';

const education = [
  {
    degree: "Applied Bachelor's Degree (D4) in Informatics Engineering",
    institution: 'Politeknik Elektronika Negeri Surabaya',
    location: 'Surabaya, Indonesia',
    period: 'August 2023 – Present',
    gpa: '3.59 / 4.00',
    description: 'Currently pursuing a D4 degree in Informatics Engineering with focus on software development, database management, and machine learning.',
    achievements: [
      'Maintained consistent academic performance with 3.59 GPA',
      'Active participation in industry-academic collaboration projects',
      'Hands-on experience in mobile and web development',
    ],
  },
];

const certifications = [
  {
    title: 'Liaison Officer for Dynamic',
    issuer: 'HIMIT (Himpunan Mahasiswa Teknik Informatika)',
    year: '2025',
  },
];

export default function Education() {
  return (
    <section id="education" className="py-24 relative">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-indigo-400 text-sm font-medium uppercase tracking-wider">Background</span>
          <h2 className="text-3xl sm:text-4xl font-bold mt-2 mb-4">
            <span className="text-slate-100">Education & </span>
            <span className="text-gradient">Certifications</span>
          </h2>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {/* Education Card */}
          <div className="lg:col-span-2">
            {education.map((edu, index) => (
              <div
                key={index}
                className="group rounded-2xl bg-white/5 border border-white/10 overflow-hidden hover:border-indigo-500/50 transition-all duration-500"
              >
                <div className="p-6 sm:p-8">
                  {/* Header */}
                  <div className="flex items-start gap-4 mb-6">
                    <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center flex-shrink-0">
                      <GraduationCap className="w-7 h-7 text-white" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-slate-100 mb-1">{edu.degree}</h3>
                      <p className="text-indigo-400 font-medium">{edu.institution}</p>
                    </div>
                  </div>

                  {/* Meta Info */}
                  <div className="flex flex-wrap gap-4 mb-6">
                    <div className="flex items-center gap-2 text-slate-500">
                      <Calendar className="w-4 h-4" />
                      <span className="text-sm">{edu.period}</span>
                    </div>
                    <div className="flex items-center gap-2 text-slate-500">
                      <MapPin className="w-4 h-4" />
                      <span className="text-sm">{edu.location}</span>
                    </div>
                    <div className="flex items-center gap-2 text-emerald-400">
                      <Award className="w-4 h-4" />
                      <span className="text-sm font-medium">GPA: {edu.gpa}</span>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-slate-400 mb-6 leading-relaxed">{edu.description}</p>

                  {/* Achievements */}
                  <div className="space-y-2">
                    <h4 className="text-sm font-semibold text-slate-300 uppercase tracking-wider mb-3">Highlights</h4>
                    {edu.achievements.map((achievement, i) => (
                      <div key={i} className="flex items-start gap-3">
                        <div className="w-1.5 h-1.5 rounded-full bg-indigo-400 mt-2 flex-shrink-0" />
                        <span className="text-slate-400 text-sm">{achievement}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Certifications */}
          <div className="space-y-6">
            <h3 className="text-lg font-bold text-slate-100 mb-4">Certifications</h3>
            {certifications.map((cert, index) => (
              <div
                key={index}
                className="p-5 rounded-xl bg-white/5 border border-white/10 hover:border-indigo-500/50 transition-all duration-300"
              >
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-cyan-500 to-blue-500 flex items-center justify-center flex-shrink-0">
                    <Award className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h4 className="text-slate-100 font-medium mb-1">{cert.title}</h4>
                    <p className="text-slate-500 text-sm">{cert.issuer}</p>
                    <p className="text-indigo-400 text-xs mt-1">{cert.year}</p>
                  </div>
                </div>
              </div>
            ))}

            {/* Quick Stats */}
            <div className="p-5 rounded-xl bg-gradient-to-br from-indigo-500/10 to-purple-500/10 border border-indigo-500/20">
              <h4 className="text-slate-100 font-medium mb-3">Academic Status</h4>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-slate-400 text-sm">Current Year</span>
                  <span className="text-indigo-400 font-medium">3rd Year</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-slate-400 text-sm">GPA</span>
                  <span className="text-emerald-400 font-medium">3.59/4.00</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-slate-400 text-sm">Status</span>
                  <span className="text-cyan-400 font-medium">Active</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
