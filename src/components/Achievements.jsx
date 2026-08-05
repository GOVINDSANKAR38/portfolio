import { motion } from "framer-motion";
import {
  FaTrophy,
  FaCode,
  FaMedal,
  FaExternalLinkAlt,
} from "react-icons/fa";

const achievements = [
  {
    icon: <FaCode />,
    title: "SkillRack Programming",
    description:
      "Solved 1900+ programming problems, earned 5280+ points, and secured a Global Rank of 2987 across multiple programming domains.",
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
    title: "Research Paper Presentation",
    description:
      'Presented the research paper "Blockchain-Based Carbon Credit Management and Rewarding System" at the Second National Level Research Conclave 2026 held at Thiagarajar College of Engineering.',
    links: [
      {
        text: "Certificate",
        url: "https://drive.google.com/file/d/1cJL_ZPUxsBpYEaaU_s9x1TtDUaU6AeCU/view",
      },
    ],
  },
];

export default function Achievements() {
  return (
    <section
      id="achievements"
      className="min-h-screen bg-slate-950 text-white py-20 px-6"
    >
      <div className="max-w-6xl mx-auto">
        {/* Section Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-5xl font-bold text-center text-cyan-400 mb-16"
        >
          Achievements
        </motion.h2>

        {/* Achievement Cards */}
        <div className="grid md:grid-cols-3 gap-8">
          {achievements.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2, duration: 0.6 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.05, y: -5 }}
              className="bg-slate-800 rounded-2xl p-8 shadow-xl border border-slate-700 hover:border-cyan-400 transition-all"
            >
              {/* Icon */}
              <div className="text-cyan-400 text-5xl mb-5">
                {item.icon}
              </div>

              {/* Title */}
              <h3 className="text-2xl font-semibold mb-4">
                {item.title}
              </h3>

              {/* Description */}
              <p className="text-gray-300 leading-7 mb-6">
                {item.description}
              </p>

              {/* Links */}
              <div className="flex flex-wrap gap-3">
                {item.links.map((link, i) => (
                  <a
                    key={i}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-cyan-500 hover:bg-cyan-600 px-4 py-2 rounded-lg flex items-center gap-2 transition duration-300"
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