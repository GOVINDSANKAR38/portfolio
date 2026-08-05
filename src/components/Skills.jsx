import { motion } from "framer-motion";

const skillCategories = [
  {
    title: "Programming Languages",
    skills: [
      "Java",
      "Python",
      "C",
      "JavaScript",
      "HTML",
      "CSS",
    ],
  },
  {
    title: "Core Computer Science",
    skills: [
      "Data Structures & Algorithms",
      "Object-Oriented Programming",
      "Database Management Systems",
      "Operating Systems",
    ],
  },
  {
    title: "Machine Learning",
    skills: [
      "Scikit-learn",
      "Pandas",
      "NumPy",
      "Matplotlib",
      "Data Preprocessing",
      "Feature Engineering",
    ],
  },
  {
    title: "Big Data",
    skills: [
      "Apache Spark",
      "PySpark",
      "Hadoop",
      "Apache Hive",
      "MongoDB",
    ],
  },
  {
    title: "Blockchain",
    skills: [
      "Ethereum",
      "Solidity",
      "Smart Contracts",
    ],
  },
  {
    title: "Cloud",
    skills: [
      "Amazon Web Services (AWS)",
    ],
  },
];

export default function Skills() {
  return (
    <section
      id="skills"
      className="min-h-screen bg-slate-950 text-white py-20 px-6"
    >
      <div className="max-w-7xl mx-auto">

        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-5xl font-bold text-center text-cyan-400 mb-16"
        >
          Technical Skills
        </motion.h2>

        <div className="grid md:grid-cols-2 gap-8">

          {skillCategories.map((category, index) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.15 }}
              whileHover={{ scale: 1.03 }}
              className="bg-slate-800 rounded-2xl p-8 shadow-lg border border-slate-700"
            >
              <h3 className="text-2xl font-semibold text-cyan-400 mb-5">
                {category.title}
              </h3>

              <div className="flex flex-wrap gap-3">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="bg-slate-900 border border-cyan-500 text-gray-200 px-4 py-2 rounded-full hover:bg-cyan-500 hover:text-white transition duration-300"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}

        </div>
      </div>
    </section>
  );
}