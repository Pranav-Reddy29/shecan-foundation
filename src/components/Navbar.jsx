function Navbar() {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-white/90 backdrop-blur-md shadow-md border-b border-purple-100">

      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

        <div className="flex items-center gap-3">

          <img
            src="/images/logo.png"
            alt="Logo"
            className="w-12 h-12 object-cover rounded-full"
          />

          <h1 className="text-2xl md:text-3xl font-extrabold gradient-text">
            She Can Foundation
          </h1>
        </div>

        <div className="hidden md:flex items-center gap-8 font-medium text-gray-700">

          <a href="#story" className="hover:text-purple-700 transition">
            About
          </a>

          <a href="#mission" className="hover:text-purple-700 transition">
            Mission
          </a>

          <a href="#join" className="hover:text-purple-700 transition">
            Join Us
          </a>

          <a
            href="https://shecanfoundation.org/donate"
            target="_blank"
            rel="noopener noreferrer"
          >
            <button className="bg-linear-to-r from-purple-700 to-pink-500 text-white px-6 py-2 rounded-full hover:scale-105 transition shadow-lg">
              Donate
            </button>
          </a>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;