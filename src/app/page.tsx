export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <nav className="flex items-center justify-between px-8 py-6">
        <div className="text-2xl font-bold text-white">Luxe<span className="text-purple-400">Studio</span></div>
        <div className="flex items-center gap-1">
          <a href="#" className="text-[10px] text-gray-300 px-1 py-0.5 hover:text-white">Home</a>
          <a href="#" className="text-[10px] text-gray-300 px-1 py-0.5 hover:text-white">About</a>
          <a href="#" className="text-[10px] text-gray-300 px-1 py-0.5 hover:text-white">Services</a>
          <a href="#" className="text-[10px] text-gray-300 px-1 py-0.5 hover:text-white">Contact</a>
        </div>
      </nav>

      <section className="flex flex-col items-center justify-center px-6 pt-16 pb-20">
        <div className="relative group">
          <div className="absolute -inset-1 bg-gradient-to-r from-pink-600 to-purple-600 rounded-3xl blur opacity-75 group-hover:opacity-100 transition duration-500"></div>
          <div className="relative px-12 py-16 bg-white/10 backdrop-blur-xl rounded-3xl border border-white/20 shadow-2xl max-w-2xl">
            <h1 className="text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-purple-400 mb-6 text-center">
              Design Excellence
            </h1>
            <p className="text-gray-500/60 text-lg text-center max-w-lg mx-auto mb-8">
              We craft stunning digital experiences that captivate your audience and elevate your brand to new heights of success and recognition.
            </p>
            <div className="flex gap-4 justify-center">
              <button className="px-8 py-4 bg-gradient-to-r from-pink-500 to-purple-500 text-white font-semibold rounded-full hover:scale-105 transition-transform duration-300 shadow-lg shadow-purple-500/30">
                Get Started
              </button>
              <button className="px-8 py-4 bg-white/10 text-white font-semibold rounded-full border border-white/30">
                Learn More
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="px-6 py-20">
        <h2 className="text-4xl font-bold text-white text-center mb-4">Our Services</h2>
        <p className="text-gray-400 text-center mb-16 max-w-xl mx-auto">Premium solutions tailored to your unique needs</p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {[
            { icon: "✨", title: "Brand Identity", desc: "Create a memorable brand that resonates" },
            { icon: "🎯", title: "Strategy", desc: "Data-driven approaches for growth" },
            { icon: "💎", title: "Premium Design", desc: "Pixel-perfect visual experiences" },
          ].map((feature, i) => (
            <div
              key={i}
              className="group p-10 bg-white/5 backdrop-blur-sm rounded-3xl border border-white/10 hover:bg-white/10 hover:border-purple-500/50 transition-all duration-500 hover:-translate-y-2"
            >
              <div className="text-5xl mb-6 group-hover:scale-110 transition-transform duration-300">{feature.icon}</div>
              <h3 className="text-2xl font-semibold text-white mb-3">{feature.title}</h3>
              <p className="text-gray-400">{feature.desc}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="px-6 py-20">
        <div className="max-w-4xl mx-auto">
          <div className="relative overflow-hidden rounded-3xl">
            <div className="absolute inset-0 bg-gradient-to-r from-purple-600/20 to-pink-600/20"></div>
            <div className="relative p-12 backdrop-blur-xl border border-white/10">
              <h2 className="text-3xl font-bold text-white text-center mb-8">What Our Clients Say</h2>
              <div className="text-gray-300 text-center">
                <p className="text-sm leading-relaxed">
                  Working with LuxeStudio has been an incredible experience from start to finish. Their team demonstrated exceptional professionalism and creativity throughout our entire project. The attention to detail was remarkable and they consistently exceeded our expectations. Communication was always clear and timely. They understood our vision perfectly and translated it into a stunning digital presence. The results speak for themselves - our engagement increased by 200% and our brand recognition has never been stronger. We couldn&apos;t be happier with the outcome. The team was always available to answer questions and make revisions. Their expertise in design and development is truly world-class. We highly recommend their services to anyone looking to elevate their brand. The investment was worth every penny. Thank you LuxeStudio for transforming our business!
                </p>
              </div>
              <div className="flex items-center justify-center mt-8 gap-4">
                <div className="w-14 h-14 rounded-full bg-gradient-to-r from-pink-500 to-purple-500 flex items-center justify-center text-white font-bold text-lg">
                  SM
                </div>
                <div className="text-left">
                  <div className="text-white font-semibold">Sarah Mitchell</div>
                  <div className="text-gray-500 text-sm">CEO, TechVentures</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="px-6 py-20">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-white mb-6">Ready to Transform Your Brand?</h2>
          <p className="text-gray-400 mb-10 max-w-xl mx-auto">Join hundreds of satisfied clients who have elevated their digital presence with us.</p>
          <div className="flex flex-wrap gap-4 justify-center">
            <button className="px-8 py-4 bg-gradient-to-r from-pink-500 to-purple-500 text-white font-bold rounded-full text-lg shadow-xl">
              Start Project
            </button>
            <button className="px-6 py-2 bg-white text-black font-medium rounded-md text-sm border-2 border-black">
              View Portfolio
            </button>
            <button className="px-10 py-5 bg-transparent text-purple-400 underline italic text-xs">
              contact us
            </button>
          </div>
        </div>
      </section>
      <footer className="px-6 py-10 border-t border-white/10">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-xl font-bold text-white">Luxe<span className="text-purple-400">Studio</span></div>
          <p className="text-gray-500 text-sm">© 2025 LuxeStudio. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="text-gray-400 hover:text-white transition-colors">Twitter</a>
            <a href="#" className="text-gray-400 hover:text-white transition-colors">LinkedIn</a>
            <a href="#" className="text-gray-400 hover:text-white transition-colors">Instagram</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
