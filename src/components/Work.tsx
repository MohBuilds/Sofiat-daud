import { ExternalLink, Users, TrendingUp, Heart, Globe } from 'lucide-react';

const projects = [
  {
    id: 1,
    title: "Empowering Young Women's Health",
    organization: "WAND UK",
    description: "Led comprehensive health education workshops focusing on mental health, sexual health, and overall wellbeing for young women.",
    metrics: ["15% Safer Environment", "25+ Young Women per Workshop"],
    icon: <Users className="w-8 h-8 text-teal-600" />,
    color: "from-teal-500 to-blue-500"
  },
  {
    id: 2,
    title: "HPV Vaccine Awareness Research",
    organization: "Healthwatch Greenwich",
    description: "Conducted community-driven research to increase HPV vaccine awareness through educational materials and focus groups.",
    metrics: ["25% Increase in Inquiries", "500+ Educational Pamphlets"],
    icon: <TrendingUp className="w-8 h-8 text-orange-600" />,
    color: "from-orange-500 to-red-500",
    featured: true,
    articleLink: "https://healthwatchgreenwich.co.uk/blog/2025-02-24/bright-future-fight-against-hpv-related-cancers"
  },
  {
    id: 3,
    title: "Supporting Maternal and Child Health",
    organization: "Young Mums Support Network",
    description: "Developed health literacy programs and support workshops for young mothers in the community.",
    metrics: ["Health Literacy for 2,000+ Individuals", "40+ Young Mothers Empowered"],
    icon: <Heart className="w-8 h-8 text-pink-600" />,
    color: "from-pink-500 to-purple-500"
  },
  {
    id: 4,
    title: "Rural Health Campaigns in Nigeria",
    organization: "Primary Health Care Initiative",
    description: "Strengthened primary health care systems through vaccination campaigns and health data collection.",
    metrics: ["5% Increase in Vaccination Rates", "Data for 10,000+ Children"],
    icon: <Globe className="w-8 h-8 text-green-600" />,
    color: "from-green-500 to-teal-500"
  }
];

export default function Work() {
  return (
    <section id="work" className="py-20 bg-gray-50">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">My Work & Impact</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Transforming communities through research, education, and advocacy in public health
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-16">
            {projects.map((project) => (
              <div key={project.id} className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden group">
                <div className={`h-2 bg-gradient-to-r ${project.color}`}></div>
                
                <div className="p-8">
                  <div className="flex items-start gap-4 mb-6">
                    <div className="flex-shrink-0">
                      {project.icon}
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-gray-900 mb-2">{project.title}</h3>
                      <p className="text-teal-600 font-semibold text-sm">{project.organization}</p>
                    </div>
                  </div>

                  <p className="text-gray-700 mb-6 leading-relaxed">{project.description}</p>

                  <div className="space-y-3 mb-6">
                    {project.metrics.map((metric, index) => (
                      <div key={index} className="flex items-center gap-3">
                        <div className="w-2 h-2 bg-teal-500 rounded-full"></div>
                        <span className="text-gray-800 font-medium">{metric}</span>
                      </div>
                    ))}
                  </div>

                  {project.featured && (
                    <a 
                      href={project.articleLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-teal-600 hover:text-teal-700 font-semibold transition-colors"
                    >
                      Read Featured Article <ExternalLink size={16} />
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Video Spotlight */}
          <div className="bg-white rounded-2xl shadow-lg p-8 mb-16">
            <div className="text-center mb-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Watch My Insights: Young Londoners' Health Experiences</h3>
              <p className="text-gray-600 max-w-3xl mx-auto">
                Hear directly from me about the findings of our research into young Londoners' experiences 
                with health services, highlighting key challenges and recommendations.
              </p>
            </div>
            
            <div className="relative max-w-4xl mx-auto">
              <div className="aspect-video rounded-xl overflow-hidden shadow-lg">
                <iframe
                  src="https://www.youtube.com/embed/jZTaOhQQ_fk"
                  title="Young Londoners' Health Experiences Research"
                  className="w-full h-full"
                  style={{ border: 'none' }}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                ></iframe>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}