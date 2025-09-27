import { BookOpen, Download } from 'lucide-react';

export default function Dissertation() {
  const keyTakeaways = [
    "Education significantly influences attitudes toward HPV vaccination among Nigerian youth",
    "Targeted educational interventions can increase vaccine acceptance rates",
    "Cultural and social factors play crucial roles in health decision-making",
    "Community-based education programs show higher effectiveness than traditional approaches"
  ];

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Dissertation Spotlight</h2>
            <p className="text-xl text-gray-600">Academic research contributing to public health knowledge</p>
          </div>

          <div className="bg-gradient-to-br from-teal-50 to-blue-50 rounded-2xl p-8 lg:p-12">
            <div className="grid lg:grid-cols-3 gap-8 items-center">
              {/* Content */}
              <div className="lg:col-span-2 space-y-6">
                <div className="flex items-center gap-3 mb-6">
                  <BookOpen className="w-8 h-8 text-teal-600" />
                  <span className="text-teal-600 font-semibold text-sm uppercase tracking-wide">Dissertation</span>
                </div>

                <h3 className="text-2xl font-bold text-gray-900 leading-tight">
                  "The role of education in shaping attitude towards HPV Vaccination among Nigerian youths"
                </h3>

                <p className="text-gray-700 leading-relaxed">
                  This research investigates how educational interventions influence young people's attitudes 
                  toward HPV vaccination in Nigeria. Using mixed-methods research, the study examines the 
                  relationship between health literacy, cultural factors, and vaccination acceptance among 
                  Nigerian youth aged 18-25.
                </p>

                <div className="space-y-4">
                  <h4 className="text-lg font-semibold text-gray-900">Key Takeaways:</h4>
                  <ul className="space-y-3">
                    {keyTakeaways.map((takeaway, index) => (
                      <li key={index} className="flex items-start gap-3">
                        <div className="w-2 h-2 bg-teal-500 rounded-full mt-2 flex-shrink-0"></div>
                        <span className="text-gray-700">{takeaway}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button className="inline-flex items-center gap-2 bg-teal-600 hover:bg-teal-700 text-white px-6 py-3 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105">
                  <Download size={20} />
                  View Research Details
                </button>
              </div>

              {/* Dissertation Cover Mockup */}
              <div className="relative">
                <div className="bg-white rounded-xl shadow-lg p-6 transform rotate-3 hover:rotate-0 transition-transform duration-300">
                  <div className="bg-gradient-to-br from-teal-600 to-blue-700 text-white p-6 rounded-lg text-center">
                    <div className="mb-4">
                      <BookOpen className="w-12 h-12 mx-auto mb-2" />
                    </div>
                    <h4 className="font-bold text-sm mb-2">Master's Dissertation</h4>
                    <p className="text-xs leading-tight">
                      The role of education in shaping attitude towards HPV Vaccination among Nigerian youths
                    </p>
                    <div className="mt-4 pt-4 border-t border-white/20">
                      <p className="text-xs">Sofiat Daud</p>
                      <p className="text-xs opacity-75">2024</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}