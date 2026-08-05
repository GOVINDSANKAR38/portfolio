import { motion } from "framer-motion";
import { FaAws, FaJava, FaExternalLinkAlt, FaCertificate } from "react-icons/fa";

const certifications = [
  {
    icon: <FaAws />,
    title: "AWS Academy Certifications",
    description:
      "Successfully completed AWS Academy courses in Generative AI Foundations, Data Engineering, Cloud Security, Cloud Foundations, and Cloud Developing.",
    button: "View Certificates",
    link: "https://drive.google.com/file/d/17g9TjScg50E77yPoOvjTVoyoFLJPDmJK/view?usp=drivesdk",
  },
  {
    icon: <FaJava />,
    title: "Java Programming Certification",
    description:
      "Completed a professional certification covering Java programming fundamentals, object-oriented programming, and application development concepts.",
    button: "View Certificate",
    link: "https://drive.google.com/file/d/1mapz8ExOqiPiYAGndF-U9oZ43vCcMY7r/view?usp=drivesdk",
  },
];

export default function Certifications() {
  return (
    <section
      id="certifications"
      className="bg-slate-900 text-white py-24 px-6"
    >
      <div className="max-w-6xl mx-auto">

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-5xl font-bold text-center text-cyan-400 mb-16"
        >
          Certifications
        </motion.h2>

        <div className="grid md:grid-cols-2 gap-8">

          {certifications.map((cert, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2 }}
              whileHover={{ y: -8 }}
              className="bg-slate-800 rounded-2xl p-8 shadow-lg border border-slate-700 hover:border-cyan-400"
            >
              <div className="text-cyan-400 text-5xl mb-5">
                {cert.icon}
              </div>

              <h3 className="text-2xl font-bold mb-4">
                {cert.title}
              </h3>

              <p className="text-gray-300 leading-7 mb-8">
                {cert.description}
              </p>

              <a
                href={cert.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-cyan-500 hover:bg-cyan-600 px-5 py-3 rounded-lg font-medium transition"
              >
                <FaCertificate />
                {cert.button}
                <FaExternalLinkAlt size={12} />
              </a>
            </motion.div>
          ))}

        </div>

      </div>
    </section>
  );
}