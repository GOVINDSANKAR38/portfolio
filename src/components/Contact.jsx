import { motion } from "framer-motion";
import {
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
  FaGithub,
  FaLinkedin,
  FaCode,
  FaPaperPlane,
} from "react-icons/fa";

export default function Contact() {
  return (
    <section
      id="contact"
      className="bg-slate-950 text-white py-24 px-6"
    >
      <div className="max-w-6xl mx-auto">

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-5xl font-bold text-center text-cyan-400 mb-16"
        >
          Contact Me
        </motion.h2>

        <div className="grid md:grid-cols-2 gap-14">

          {/* Left Section */}

          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
          >

            <h3 className="text-3xl font-semibold mb-6">
              Let's Connect 👋
            </h3>

            <p className="text-gray-300 leading-8 mb-10">
              I'm currently seeking opportunities in
              <span className="text-cyan-400"> Software Engineering</span>,
              <span className="text-cyan-400"> Blockchain</span>,
              <span className="text-cyan-400"> Big Data</span>,
              <span className="text-cyan-400"> Cloud Computing</span>,
              and
              <span className="text-cyan-400"> Machine Learning</span>.
              Feel free to reach out for internships, full-time roles,
              collaborations, or exciting projects.
            </p>

            <div className="space-y-6">

              <div className="flex items-center gap-4">
                <FaEnvelope className="text-cyan-400 text-2xl" />
                <a
                  href="mailto:govindsankar2004@gmail.com"
                  className="hover:text-cyan-400"
                >
                  govindsankar2004@gmail.com
                </a>
              </div>

              <div className="flex items-center gap-4">
                <FaPhone className="text-cyan-400 text-2xl" />
                <a
                  href="tel:+916379398127"
                  className="hover:text-cyan-400"
                >
                  +91 63793 98127
                </a>
              </div>

              <div className="flex items-center gap-4">
                <FaMapMarkerAlt className="text-cyan-400 text-2xl" />
                <span>Madurai, Tamil Nadu, India</span>
              </div>

            </div>

            <div className="flex gap-5 mt-10">

              <a
                href="https://github.com/GOVINDSANKAR38"
                target="_blank"
                rel="noreferrer"
                className="bg-slate-800 p-4 rounded-full hover:bg-cyan-500 transition"
              >
                <FaGithub size={24} />
              </a>

              <a
                href="https://www.linkedin.com/in/govindsankar-v-a2b686347"
                target="_blank"
                rel="noreferrer"
                className="bg-slate-800 p-4 rounded-full hover:bg-cyan-500 transition"
              >
                <FaLinkedin size={24} />
              </a>

              <a
                href="http://www.skillrack.com/profile/466532/8a5e2aaff983409235465c1cc0a5ffc866bf6c58"
                target="_blank"
                rel="noreferrer"
                className="bg-slate-800 p-4 rounded-full hover:bg-cyan-500 transition"
              >
                <FaCode size={24} />
              </a>

            </div>

          </motion.div>

          {/* Right Section */}

          <motion.form
  initial={{ opacity: 0, x: 50 }}
  whileInView={{ opacity: 1, x: 0 }}
  action="https://formspree.io/f/xoeaaoyz"
  method="POST"
  className="bg-slate-800 rounded-2xl p-8 space-y-6 shadow-xl"
>

  <input
    type="text"
    name="name"
    placeholder="Your Name"
    required
    className="w-full bg-slate-900 border border-slate-700 rounded-lg p-4 outline-none focus:border-cyan-400"
  />

  <textarea
    name="message"
    rows="6"
    placeholder="Write your message..."
    required
    className="w-full bg-slate-900 border border-slate-700 rounded-lg p-4 outline-none focus:border-cyan-400"
  ></textarea>

  <button
    type="submit"
    className="w-full bg-cyan-500 hover:bg-cyan-600 py-4 rounded-lg flex justify-center items-center gap-3 font-semibold transition"
  >
    <FaPaperPlane />
    Send Message
  </button>

</motion.form>

        </div>

      </div>
    </section>
  );
}