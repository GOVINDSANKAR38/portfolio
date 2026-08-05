import { motion } from "framer-motion";
import { FaUserGraduate, FaLaptopCode, FaAward } from "react-icons/fa";

export default function About() {
  return (
    <section
      id="about"
      className="min-h-screen bg-slate-900 text-white flex items-center px-6 py-20"
    >
      <div className="max-w-6xl mx-auto">

        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-5xl font-bold text-center mb-12 text-cyan-400"
        >
          About Me
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-lg text-gray-300 leading-9 text-center max-w-4xl mx-auto"
        >
          I'm <span className="text-cyan-400 font-semibold">Govindsankar V</span>,
          a Computer Science Engineering graduate passionate about
          Blockchain, Big Data, Cloud Computing, Machine Learning,
          and Software Development.
          I enjoy building secure, scalable, and innovative applications
          while continuously exploring emerging technologies.
        </motion.p>

        <div className="grid md:grid-cols-3 gap-8 mt-16">

          <motion.div
            whileHover={{ scale: 1.05 }}
            className="bg-slate-800 rounded-2xl p-8 text-center shadow-lg"
          >
            <FaUserGraduate
              className="mx-auto text-cyan-400"
              size={50}
            />

            <h3 className="text-2xl font-semibold mt-5">
              Education
            </h3>

            <p className="text-gray-400 mt-3">
              B.E. Computer Science & Engineering
            </p>

            <p className="text-gray-400">
              Thiagarajar College of Engineering
            </p>

            <p className="text-cyan-400 mt-2">
              CGPA: 8.20
            </p>
          </motion.div>

          <motion.div
            whileHover={{ scale: 1.05 }}
            className="bg-slate-800 rounded-2xl p-8 text-center shadow-lg"
          >
            <FaLaptopCode
              className="mx-auto text-cyan-400"
              size={50}
            />

            <h3 className="text-2xl font-semibold mt-5">
              Interests
            </h3>

            <p className="text-gray-400 mt-3">
              Blockchain
            </p>

            <p className="text-gray-400">
              Big Data
            </p>

            <p className="text-gray-400">
              Cloud Computing
            </p>

            <p className="text-gray-400">
              Machine Learning
            </p>
          </motion.div>

          <motion.div
            whileHover={{ scale: 1.05 }}
            className="bg-slate-800 rounded-2xl p-8 text-center shadow-lg"
          >
            <FaAward
              className="mx-auto text-cyan-400"
              size={50}
            />

            <h3 className="text-2xl font-semibold mt-5">
              Highlights
            </h3>

            <p className="text-gray-400 mt-3">
              3 Internships
            </p>

            <p className="text-gray-400">
              1900+ SkillRack Problems
            </p>

            <p className="text-gray-400">
              AWS Certified Learner
            </p>

            <p className="text-gray-400">
              Blockchain Projects
            </p>
          </motion.div>

        </div>
      </div>
    </section>
  );
}