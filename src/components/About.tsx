export default function About() {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          <div className="grid lg:grid-cols-3 gap-12 items-center">
            {/* Content */}
            <div className="lg:col-span-2 space-y-6">
              <h2 className="text-4xl font-bold text-gray-900 mb-8">About Me</h2>
              
              <div className="space-y-6 text-lg text-gray-700 leading-relaxed">
                <p>
                  My journey in public health began with a simple belief: that every individual, 
                  regardless of their background, deserves access to quality healthcare and health education. 
                  Growing up in Nigeria and now working in London, I've witnessed firsthand the health 
                  disparities that exist across different communities and populations.
                </p>
                
                <p>
                  I specialize in working with vulnerable populations, particularly youth and women, 
                  using evidence-based research and community engagement to address health inequalities. 
                  My approach combines rigorous data analysis with grassroots advocacy, ensuring that 
                  research translates into real-world impact.
                </p>
                
                <p>
                  Through my work with organizations like WAND UK, Healthwatch Greenwich, and the 
                  Young Mums Support Network, I've learned that sustainable health improvements come 
                  from empowering communities with knowledge, resources, and a voice in their own 
                  health outcomes. This global perspective continues to shape my commitment to 
                  reducing health inequalities through education and advocacy.
                </p>
              </div>
            </div>

            {/* Image */}
            <div className="relative">
              <div className="bg-gradient-to-br from-teal-100 to-blue-100 rounded-2xl p-8">
                <div className="bg-white rounded-xl p-6 shadow-lg">
                  <div className="w-full h-64 bg-gradient-to-br from-teal-200 to-blue-200 rounded-lg flex items-center justify-center">
                    <span className="text-teal-700 font-semibold">Professional Setting Photo</span>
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