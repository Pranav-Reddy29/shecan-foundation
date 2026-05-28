function JoinUs() {
  return (
    <section id="join" className="py-28 bg-white">

      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">

        <div>

          <h2 className="text-5xl font-bold text-purple-700">
            Become A Volunteer
          </h2>

          <p className="mt-8 text-lg text-gray-600 leading-8">
            Join our mission and help empower women
            through education and opportunities.
          </p>

          <div className="flex gap-5 mt-10">

            <a
              href="https://shecanfoundation.org/donate"
              target="_blank"
              rel="noopener noreferrer"
            >
              <button className="bg-linear-to-r from-purple-700 to-pink-500 text-white px-8 py-4 rounded-full font-semibold hover:scale-105 transition shadow-xl">
                Join Community
              </button>
            </a>

            <a
              href="https://shecanfoundation.org/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <button className="border-2 border-purple-700 text-purple-700 px-8 py-4 rounded-full font-semibold hover:bg-purple-700 hover:text-white transition">
                Contact Us
              </button>
            </a>
          </div>
        </div>

        <img
          src="/images/volunteer.jpg"
          alt="Volunteer"
          className="w-full h-125 object-cover rounded-[35px] shadow-2xl"
        />
      </div>
    </section>
  );
}

export default JoinUs;