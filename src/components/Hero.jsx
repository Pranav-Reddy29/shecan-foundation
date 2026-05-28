import { motion } from "framer-motion";

function Hero() {
  return (
    <section className="min-h-screen bg-linear-to-br from-pink-100 via-purple-100 to-indigo-100 flex items-center pt-28 overflow-hidden">

      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">

        <motion.div
          initial={{ opacity: 0, x: -60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >

          <p className="text-purple-700 font-semibold uppercase tracking-widest mb-4">
            Empowering Women Everyday
          </p>

          <h1 className="text-5xl md:text-7xl font-extrabold leading-tight text-gray-800">
            Together We Can
            <span className="block gradient-text">
              Create Change
            </span>
          </h1>

          <p className="mt-8 text-lg text-gray-600 leading-8 max-w-xl">
            She Can Foundation empowers women through education,
            mentorship, leadership, and equal opportunities.
          </p>

          <div className="flex flex-wrap gap-5 mt-10">

            <a
              href="https://shecanfoundation.org/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <button className="bg-linear-to-r from-purple-700 to-pink-500 text-white px-8 py-4 rounded-full font-semibold hover:scale-105 transition shadow-xl">
                Visit Official Website
              </button>
            </a>

            <a
              href="https://shecanfoundation.org/our-story"
              target="_blank"
              rel="noopener noreferrer"
            >
              <button className="border-2 border-purple-700 text-purple-700 px-8 py-4 rounded-full font-semibold hover:bg-purple-700 hover:text-white transition">
                Learn More
              </button>
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="relative"
        >

          <img
            src="/images/hero.jpg"
            alt="Women Empowerment"
            className="w-full h-125 object-cover rounded-[40px] shadow-2xl border-4 border-white"
          />

          <div className="absolute -bottom-6 -left-6 bg-white p-5 rounded-2xl shadow-xl">
            <h3 className="text-3xl font-bold text-purple-700">
              10K+
            </h3>

            <p className="text-gray-600">
              Lives Impacted
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default Hero;