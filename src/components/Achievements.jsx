import { motion } from "framer-motion";
import { FaTrophy, FaCode, FaMedal, FaExternalLinkAlt } from "react-icons/fa";

const achievements = [
  {
    icon: <FaCode />,
    title: "SkillRack Programming",
    description:
      "Solved 1900+ programming problems, earned 5280+ points, and achieved a Global Rank of 2987.",
    links: [
      {
        text: "Profile",
        url: "http://www.skillrack.com/profile/466532/8a5e2aaff983409235465c1cc0a5ffc866bf6c58",
      },
      {
        text: "Certificate",
        url: "https://drive.google.com/file/d/1CX3oZry4M_p5Mas_RZuHHI9XXcbVHXV5/view",
      },
    ],
  },
  {
    icon: <FaTrophy />,
    title: "SAP India iTech HackFest 2025",
    description:
      "Participated in the National Level Regional Round and presented a blockchain-based project before the judging panel.",
    links: [
      {
        text: "Certificate",
        url: "https://drive.google.com/file/d/1UXWTDA9f1VFANTRGj7OzrDJPXYpcjooR/view",
      },
    ],
  },
  {
    icon: <FaMedal />,
    title: "Wipro Certified Program",
    description:
      "Successfully completed the Wipro Certified Professional Program (CPPE).",
    links: [],
  },
];

export default function Achievements() {
  return (
    <section
      id="achievements"
      className="min-h-screen bg-slate-950 text-white py-20 px-6"
    >
      <div className="max-w-6xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-5xl font-bold text-center text-cyan-400 mb-16"
        >
          Achievements
        </motion.h2>

        <div className="grid md:grid-cols-3 gap-8">
          {achievements.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2 }}
              whileHover={{ scale: 1.05 }}
              className="bg-slate-800 rounded-2xl p-8 shadow-lg border border-slate-700"
            >
              <div className="text-cyan-400 text-5xl mb-5">
                {item.icon}
              </div>

              <h3 className="text-2xl font-semibold mb-4">
                {item.title}
              </h3>

              <p className="text-gray-300 leading-7 mb-6">
                {item.description}
              </p>

              <div className="flex flex-wrap gap-3">
                {item.links.map((link, i) => (
                  <a
                    key={i}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-cyan-500 hover:bg-cyan-600 px-4 py-2 rounded-lg flex items-center gap-2 transition"
                  >
                    {link.text}
                    <FaExternalLinkAlt size={12} />
                  </a>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}