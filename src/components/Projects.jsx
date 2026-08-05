import { motion } from "framer-motion";
import { FaGithub, FaCode } from "react-icons/fa";

const projects = [
  {
    title: "Carbon Credit Management System",
    tech: [
      "Ethereum",
      "Solidity",
      "Web3.py",
      "Flask",
      "Hadoop HDFS",
    ],
    description:
      "Developed a blockchain-based carbon credit management system integrating Ethereum smart contracts with Hadoop HDFS for secure, transparent, and scalable carbon audit management. Implemented SHA-256 based file integrity verification and decentralized transaction tracking.",
    github:
      "https://github.com/GOVINDSANKAR38/Carbon_Credit_Management_System",
  },

  {
    title: "Restaurant Management System",
    tech: [
      "PHP",
      "MySQL",
      "HTML",
      "CSS",
    ],
    description:
      "Developed a complete restaurant management system featuring user authentication, table reservation, order management, billing, payment processing, employee management, customer records, and automated report generation using a normalized MySQL database.",
    github:
      "https://github.com/GOVINDSANKAR38/Restaurant-Management-System",
  },

  {
    title: "Cricket Match Chase Prediction",
    tech: [
      "Python",
      "Scikit-learn",
      "Pandas",
      "NumPy",
      "Matplotlib",
    ],
    description:
      "Built a machine learning model to predict cricket match chase outcomes using multiple classification algorithms with data preprocessing, feature engineering, and performance evaluation.",
    github:
      "https://github.com/GOVINDSANKAR38/Cricket_Match_Chase_Prediction",
  },
];

export default function Projects() {
  return (
    <section
      id="projects"
      className="bg-slate-950 text-white py-24 px-6"
    >
      <div className="max-w-7xl mx-auto">

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-5xl font-bold text-center text-cyan-400 mb-16"
        >
          Projects
        </motion.h2>

        <div className="grid md:grid-cols-3 gap-8">

          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2 }}
              whileHover={{
                y: -10,
                transition: { duration: 0.2 },
              }}
              className="bg-slate-800 rounded-2xl p-8 shadow-lg border border-slate-700 hover:border-cyan-400"
            >
              <FaCode
                className="text-cyan-400 text-5xl mb-6"
              />

              <h3 className="text-2xl font-bold mb-4">
                {project.title}
              </h3>

              <p className="text-gray-300 leading-7 mb-6">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2 mb-8">
                {project.tech.map((tech) => (
                  <span
                    key={tech}
                    className="bg-slate-900 border border-cyan-500 px-3 py-1 rounded-full text-sm"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-cyan-500 hover:bg-cyan-600 px-5 py-3 rounded-lg font-medium transition"
              >
                <FaGithub />
                View on GitHub
              </a>

            </motion.div>
          ))}

        </div>

      </div>
    </section>
  );
}