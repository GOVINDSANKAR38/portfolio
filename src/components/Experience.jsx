import { motion } from "framer-motion";
import { FaBriefcase } from "react-icons/fa";

const experiences = [
  {
    company: "Accenture",
    role: "Custom Software Engineer Intern",
    duration: "Dec 2025 – May 2026",
    location: "Chennai, India",
    description: [
      "Contributed to a live enterprise project for L'Oréal in an Agile development environment.",
      "Worked with SAP Cloud Platform Integration (SAP CPI) to build and manage enterprise integration workflows.",
      "Participated in API integration, debugging, testing, deployment, and software development activities.",
      "Collaborated with cross-functional teams during sprint planning, daily stand-ups, and technical discussions.",
      "Gained practical exposure to enterprise software architecture, cloud integration, and client-driven development.",
    ],
    certificate: "#",
    badge: "#",
  },
  {
    company: "FuturiK Technologies",
    role: "Full Stack & Cloud Hosting Intern",
    duration: "May 2024 – Jun 2024",
    location: "Madurai, India",
    description: [
      "Designed and developed a responsive full-stack web application.",
      "Implemented frontend and backend functionalities with database integration.",
      "Deployed the application on a cloud hosting platform and managed deployment workflows.",
      "Performed testing, debugging, and performance optimization to improve application reliability.",
    ],
    demo: "https://futuriktechnologies.com/tce/Govindsankar/",
    certificate:
      "https://drive.google.com/file/d/1ZGueWR26giVecPvmP1OFmjdT8V2dUKic/view?usp=drivesdk",
  },
  {
    company: "FuturiK Technologies",
    role: "Python Machine Learning Intern",
    duration: "Dec 2024",
    location: "Madurai, India",
    description: [
      "Developed a cricket match chase prediction system using Python and Scikit-learn.",
      "Performed data preprocessing, feature engineering, and exploratory data analysis.",
      "Trained and evaluated multiple machine learning classification models.",
      "Visualized model performance using Pandas, NumPy, and Matplotlib.",
    ],
    github:
      "https://github.com/GOVINDSANKAR38/Cricket_Match_Chase_Prediction",
    certificate:
      "https://drive.google.com/file/d/1dInsoJ3flWGnqJcHza7Rr6dfBsfO92W8/view?usp=drivesdk",
  },
];

export default function Experience() {
  return (
    <section
      id="experience"
      className="bg-slate-900 text-white py-24 px-6"
    >
      <div className="max-w-6xl mx-auto">

        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-5xl font-bold text-center text-cyan-400 mb-20"
        >
          Experience
        </motion.h2>

        <div className="relative border-l-4 border-cyan-500 ml-6">

          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -60 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.2 }}
              className="relative ml-10 mb-16"
            >
              <div className="absolute -left-[58px] top-2 bg-cyan-500 rounded-full p-3">
                <FaBriefcase />
              </div>

              <div className="bg-slate-800 rounded-2xl p-8 shadow-lg hover:shadow-cyan-500/30 transition">

                <h3 className="text-2xl font-bold">
                  {exp.role}
                </h3>

                <p className="text-cyan-400 text-lg mt-1">
                  {exp.company}
                </p>

                <p className="text-gray-400 mb-5">
                  {exp.duration} • {exp.location}
                </p>

                <ul className="list-disc ml-5 space-y-2 text-gray-300">
                  {exp.description.map((point, i) => (
                    <li key={i}>{point}</li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-4 mt-6">

                  {exp.demo && (
                    <a
                      href={exp.demo}
                      target="_blank"
                      rel="noreferrer"
                      className="bg-cyan-500 hover:bg-cyan-600 px-5 py-2 rounded-lg"
                    >
                      Live Demo
                    </a>
                  )}

                  {exp.github && (
                    <a
                      href={exp.github}
                      target="_blank"
                      rel="noreferrer"
                      className="bg-slate-700 hover:bg-slate-600 px-5 py-2 rounded-lg"
                    >
                      GitHub
                    </a>
                  )}

                  {exp.certificate && (
                    <a
                      href={exp.certificate}
                      target="_blank"
                      rel="noreferrer"
                      className="bg-slate-700 hover:bg-slate-600 px-5 py-2 rounded-lg"
                    >
                      Certificate
                    </a>
                  )}

                  {exp.badge && (
                    <a
                      href={exp.badge}
                      target="_blank"
                      rel="noreferrer"
                      className="bg-slate-700 hover:bg-slate-600 px-5 py-2 rounded-lg"
                    >
                      Badge
                    </a>
                  )}

                </div>

              </div>
            </motion.div>
          ))}

        </div>
      </div>
    </section>
  );
}