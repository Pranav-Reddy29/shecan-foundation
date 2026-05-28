import { motion } from "framer-motion";

function Story() {
  return (
    <section id="story" className="py-28 bg-white">

      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">

        <motion.img
          src="/images/story.jpg"
          alt="Story"
          className="w-full h-112.5 object-cover rounded-[35px] shadow-2xl"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
        />

        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
        >

          <h2 className="text-5xl font-bold text-purple-700">
            Our Story
          </h2>

          <p className="mt-8 text-lg text-gray-600 leading-8">
            She Can Foundation was founded with a mission
            to empower women through education and support.
          </p>

          <a
            href="https://shecanfoundation.org/our-story"
            target="_blank"
            rel="noopener noreferrer"
          >
            <button className="mt-10 bg-linear-to-r from-purple-700 to-pink-500 text-white px-8 py-4 rounded-full font-semibold hover:scale-105 transition shadow-xl">
              Read Full Story
            </button>
          </a>
        </motion.div>
      </div>
    </section>
  );
}

export default Story;