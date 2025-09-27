import { Download, ArrowDown } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 flex items-center justify-center overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%234A90E2' fill-opacity='0.1'%3E%3Ccircle cx='30' cy='30' r='4'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }} />
      </div>

      <div className="container mx-auto px-6 py-20 relative z-10">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Content */}
            <div className="space-y-8">
              <div className="space-y-4">
                <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
                  <span className="text-teal-600">Sofiat Daud:</span>
                  <br />
                  Bridging Communities and Health
                </h1>
                <p className="text-xl text-gray-600 leading-relaxed">
                  Public Health Professional specializing in youth empowerment, health equity, 
                  and community-driven research through data and advocacy.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <button 
                  onClick={() => document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' })}
                  className="bg-teal-600 hover:bg-teal-700 text-white px-8 py-4 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
                >
                  View My Work
                </button>
                <a 
                  href="/resume.pdf" 
                  download
                  className="border-2 border-orange-400 text-orange-600 hover:bg-orange-400 hover:text-white px-8 py-4 rounded-lg font-semibold transition-all duration-300 flex items-center gap-2 justify-center"
                >
                  <Download size={20} />
                  Download Resume
                </a>
              </div>
            </div>

            {/* Profile Image */}
            <div className="relative">
              <div className="relative w-full max-w-md mx-auto">
                <div className="absolute inset-0 bg-gradient-to-r from-teal-400 to-blue-500 rounded-2xl transform rotate-6"></div>
                <div className="relative bg-white p-2 rounded-2xl shadow-2xl">
                  <img 
                    src="/Gemini_Generated_Image_mozv3ymozv3ymozv.png" 
                    alt="Sofiat Daud - Public Health Professional"
                    className="w-full h-auto rounded-xl object-cover aspect-square"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <ArrowDown className="text-teal-600" size={24} />
      </div>
    </section>
  );
}