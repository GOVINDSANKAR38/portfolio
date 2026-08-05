import { FaGithub, FaLinkedin, FaDownload } from "react-icons/fa";
import { TypeAnimation } from "react-type-animation";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section
      id="hero"
      className="min-h-screen bg-linear-to-br from-slate-950 via-slate-900 to-slate-800 flex items-center justify-center px-6"
    >
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">

        {/* Left Side */}
        <motion.div
          initial={{ x: -80, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 1 }}
        >

          <p className="text-cyan-400 text-xl mb-3">
            Hello, I'm
          </p>

          <h1 className="text-6xl font-bold">
            Govindsankar V
          </h1>

          <div className="text-3xl font-semibold text-cyan-400 mt-5">
            <TypeAnimation
              sequence={[
                "Software Engineer",
                2000,
                "Blockchain Developer",
                2000,
                "Cloud Enthusiast",
                2000,
                "Machine Learning Developer",
                2000,
                "Big Data Enthusiast",
                2000,
              ]}
              repeat={Infinity}
            />
          </div>

          <p className="text-gray-300 mt-8 text-lg leading-8">
            Passionate Computer Science Engineer specializing in
            Blockchain, Cloud Computing, Machine Learning,
            Big Data and Full Stack Development.
          </p>

          <div className="flex gap-5 mt-10">

            <a
              href="/resume.pdf"
              className="bg-cyan-500 hover:bg-cyan-600 px-6 py-3 rounded-xl flex items-center gap-3"
            >
              <FaDownload />
              Resume
            </a>

            <a
              href="https://github.com/GOVINDSANKAR38"
              target="_blank"
              rel="noreferrer"
              className="border border-cyan-400 px-5 py-3 rounded-xl hover:bg-cyan-500"
            >
              <FaGithub size={24} />
            </a>

            <a
              href="https://www.linkedin.com/in/govindsankar-v-a2b686347"
              target="_blank"
              rel="noreferrer"
              className="border border-cyan-400 px-5 py-3 rounded-xl hover:bg-cyan-500"
            >
              <FaLinkedin size={24} />
            </a>

          </div>

        </motion.div>

        {/* Right Side */}
        <motion.div
          initial={{ x: 80, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 1 }}
          className="flex justify-center"
        >

          <img
            src="/profile.jpg"
            alt="Profile"
            className="w-64 h-64 rounded-full border-4 border-cyan-400 shadow-2xl object-cover"
  style={{ objectPosition: "center 15%" }}
          />

        </motion.div>

      </div>
    </section>
  );
}