import { FaBookReader, FaHandsHelping, FaUsers } from "react-icons/fa";

const data = [
  {
    icon: <FaBookReader />,
    title: "Education",
    desc: "Providing learning opportunities for women."
  },
  {
    icon: <FaHandsHelping />,
    title: "Support",
    desc: "Building strong communities and support systems."
  },
  {
    icon: <FaUsers />,
    title: "Leadership",
    desc: "Helping women become future leaders."
  }
];

function Mission() {
  return (
    <section id="mission" className="py-28 bg-purple-50">

      <div className="max-w-7xl mx-auto px-6">

        <h2 className="text-5xl font-bold text-center text-purple-700">
          Our Mission
        </h2>

        <div className="grid md:grid-cols-3 gap-10 mt-20">

          {data.map((item, index) => (
            <div
              key={index}
              className="bg-white p-10 rounded-3xl shadow-lg text-center hover:-translate-y-3 transition"
            >

              <div className="text-6xl text-purple-700 flex justify-center mb-6">
                {item.icon}
              </div>

              <h3 className="text-2xl font-bold mb-4">
                {item.title}
              </h3>

              <p className="text-gray-600 leading-7">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Mission;