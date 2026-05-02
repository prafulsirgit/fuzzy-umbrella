export default function ShreeShyamHomePage() {
  return (
    <div className="min-h-screen bg-black text-white font-sans pb-24 sm:pb-0 overflow-x-hidden">
      {/* Navbar */}
      <header className="sticky top-0 z-40 backdrop-blur-md bg-black/90 border-b border-yellow-700 px-4 md:px-10 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="bg-yellow-500 text-black font-bold rounded-xl w-12 h-12 flex items-center justify-center text-xl shadow-lg">
            SS
          </div>
          <div>
            <h1 className="font-bold text-yellow-400 text-base md:text-xl">Shree Shyam Metal</h1>
            <p className="text-[10px] md:text-xs text-gray-400">WHOLESALE SCRAP BUYER</p>
          </div>
        </div>

        <nav className="hidden lg:flex gap-8 text-gray-300 text-sm">
          <a href="#" className="hover:text-yellow-400 transition">Home</a>
          <a href="#" className="hover:text-yellow-400 transition">About</a>
          <a href="#" className="hover:text-yellow-400 transition">Materials</a>
          <a href="#" className="hover:text-yellow-400 transition">Gallery</a>
          <a href="#" className="hover:text-yellow-400 transition">Contact</a>
        </nav>

        <button className="hidden sm:block bg-yellow-500 hover:scale-105 transition text-black px-5 py-2 rounded-xl font-semibold">
          📞 Call Now
        </button>
      </header>

      {/* Hero */}
      <section className="px-4 sm:px-6 md:px-16 py-12 md:py-24 bg-gradient-to-br from-black via-zinc-900 to-yellow-950">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <p className="inline-block border border-yellow-500 text-yellow-400 px-4 py-2 rounded-full text-xs sm:text-sm mb-6">
              📍 NAGPUR'S #1 WHOLESALE SCRAP BUYER
            </p>

            <h2 className="text-4xl sm:text-5xl md:text-7xl font-extrabold leading-tight">
              <span className="text-yellow-400">Shree Shyam</span><br />
              Metal Scrap
            </h2>

            <p className="text-lg sm:text-xl md:text-2xl text-gray-300 mt-5">
              Trusted Bulk Scrap Buyer in Nagpur
            </p>

            <div className="mt-6 border border-yellow-600 rounded-xl p-4 text-yellow-400 font-semibold inline-block text-sm sm:text-base">
              ⚠ BULK ONLY <span className="text-gray-400">(No household pickup)</span>
            </div>

            <p className="mt-6 text-gray-300 leading-relaxed max-w-xl text-sm sm:text-lg">
              Best rates, digital weighing, instant payment and reliable service for vendors & collectors.
            </p>

            <div className="hidden sm:flex gap-4 mt-8">
              <button className="bg-yellow-500 hover:scale-105 hover:shadow-2xl active:scale-95 transition-all duration-300 text-black px-8 py-4 rounded-xl font-bold cursor-pointer focus:outline-none focus:ring-4 focus:ring-yellow-400/40">
                📞 Call Now
              </button>
              <button className="bg-green-500 hover:scale-105 hover:shadow-2xl active:scale-95 transition-all duration-300 px-8 py-4 rounded-xl font-bold cursor-pointer focus:outline-none focus:ring-4 focus:ring-green-400/40">
                💬 WhatsApp
              </button>
            </div>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-2 gap-4">
            {["Best Market Rates","Digital Weighing","Fast Payment","Trusted Service"].map((item) => (
              <div key={item} className="bg-zinc-900 border border-yellow-700 p-6 rounded-2xl text-center hover:scale-105 transition shadow-lg">
                <p className="text-yellow-400 text-lg font-bold">✔</p>
                <p className="mt-2 text-gray-300 text-sm sm:text-base">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mobile Sticky CTA */}
      <div className="sm:hidden fixed bottom-0 left-0 w-full bg-black/95 backdrop-blur-md border-t border-yellow-700 p-3 flex gap-3 z-50">
        <button className="flex-1 bg-yellow-500 text-black py-3 rounded-xl font-bold active:scale-95 hover:brightness-110 transition-all duration-300 cursor-pointer shadow-lg">
          📞 Call
        </button>
        <button className="flex-1 bg-green-500 text-white py-3 rounded-xl font-bold active:scale-95 hover:brightness-110 transition-all duration-300 cursor-pointer shadow-lg">
          💬 WhatsApp
        </button>
      </div>
    </div>
  );
}
