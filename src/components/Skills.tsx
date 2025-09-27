import { Search, Monitor, Heart, Globe } from 'lucide-react';

const skillCategories = [
  {
    title: "Research",
    icon: <Search className="w-8 h-8" />,
    color: "text-teal-600",
    bgColor: "bg-teal-100",
    skills: [
      "Qualitative & Quantitative Research",
      "Data Collection & Analysis",
      "Survey Design",
      "Focus Group Facilitation",
      "Literature Review",
      "Research Methodology"
    ]
  },
  {
    title: "Technical",
    icon: <Monitor className="w-8 h-8" />,
    color: "text-blue-600",
    bgColor: "bg-blue-100",
    skills: [
      "SPSS",
      "Microsoft Office Suite",
      "Data Visualization",
      "Statistical Analysis",
      "Report Writing",
      "Database Management"
    ]
  },
  {
    title: "Public Health",
    icon: <Heart className="w-8 h-8" />,
    color: "text-pink-600",
    bgColor: "bg-pink-100",
    skills: [
      "Health Education",
      "Community Outreach",
      "Program Development",
      "Health Promotion",
      "Policy Analysis",
      "Epidemiology"
    ]
  },
  {
    title: "Languages",
    icon: <Globe className="w-8 h-8" />,
    color: "text-green-600",
    bgColor: "bg-green-100",
    skills: [
      "English (Fluent)",
      "Yoruba (Native)",
      "Hausa (Conversational)",
      "Cross-cultural Communication"
    ]
  }
];

export default function Skills() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Skills & Expertise</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              A comprehensive toolkit for addressing public health challenges through research and community engagement
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {skillCategories.map((category, index) => (
              <div key={index} className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 p-8 group">
                <div className={`${category.bgColor} ${category.color} w-16 h-16 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  {category.icon}
                </div>
                
                <h3 className="text-xl font-bold text-gray-900 mb-6">{category.title}</h3>
                
                <ul className="space-y-3">
                  {category.skills.map((skill, skillIndex) => (
                    <li key={skillIndex} className="flex items-center gap-3">
                      <div className={`w-2 h-2 ${category.color.replace('text-', 'bg-')} rounded-full`}></div>
                      <span className="text-gray-700 text-sm">{skill}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}