import React from 'react';
import { FaLinkedinIn, FaGithub, FaEnvelope, FaDownload} from "react-icons/fa";
import { SiMysql,SiTensorflow } from "react-icons/si";
import { DiCss3, DiHtml5, DiPython, DiJava } from "react-icons/di";
import { motion } from 'framer-motion';
import profile from '../assets/Photo_Siri.jpg';
import resume from '../assets/GIRIJA_SAI_SIRI_CHERUKURI.pdf';

const Hero = () => {
  const skills = [
  { name: "HTML", icon: <DiHtml5 size={40} color="#E44D26" /> },
  { name: "CSS", icon: <DiCss3 size={40} color="#1572B6" /> },
  { name: "Python", icon: <DiPython size={40} color="#3776AB" /> },
  { name: "Java", icon: <DiJava size={40} color="#007396" /> },
  { name: "MySQL", icon: <SiMysql size={40} color="#4479A1" /> },
  { name: "Machine Learning", icon: <SiTensorflow size={40} color="#FF6F00" /> },
  
];


  const socialLinks = [
    { icon: FaLinkedinIn, url: "https://www.linkedin.com/in/girija-sai-siri-cherukuri-231559256" },
    { icon: FaGithub, url: "https://github.com/SaisiriCherukuri" },
    { icon: FaEnvelope, url: "mailto:saisiricherukuri@gmail.com" },
  ];

  return (
    <div className="bg-[#1e0630] text-white">
      {/* HERO */}
      <section className="min-h-screen flex flex-col md:flex-row justify-between items-center px-10 md:px-24 py-20 relative overflow-hidden gap-12">
                <motion.div
          animate={{ y: [-10, 10, -10] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          className="w-72 h-72 md:w-80 md:h-80 bg-gradient-to-tr from-[#6c2bd9] to-[#40068f] rounded-3xl p-2 shadow-2xl shadow-purple-900/40"
        >
          <div className="bg-[#1b0037] rounded-2xl w-full h-full overflow-hidden">
            <img src={profile} alt="Siri Cherukuri" className="w-full h-full object-cover" />
          </div>
        </motion.div>
        <motion.div
          className="max-w-xl z-10"
          initial={{ opacity: 0, x: 100 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-2xl md:text-3xl font-medium">Hello, I am</h2>
          <h1 className="text-5xl md:text-6xl font-extrabold mt-3">Sai Siri Cherukuri</h1>
          <h2 className="text-3xl md:text-4xl font-bold mt-3">I'm a <span className="text-purple-300">Python Developer</span></h2>
          <p className="text-gray-300 mt-4 leading-relaxed">
            "Crafting scalable backend solutions with Python to power seamless user experiences."
          </p>
          <div className="flex justify-center md:justify-start gap-4 mt-6 text-purple-300 text-2xl">
            {socialLinks.map(({ icon: Icon, url }, idx) => (
              <motion.a
                key={idx}
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.2 }}
                className="border border-purple-300 p-3 rounded-full hover:bg-purple-300 hover:text-[#1e0630] transition"
              >
                <Icon />
              </motion.a>
            ))}
          </div>
          <motion.a
            href={resume}
            download="Resume_Girija_Sai_Siri_Cherukuri.pdf"
            whileHover={{ scale: 1.05 }}
            className="mt-8 inline-block bg-[#7c3aed] hover:bg-[#6d28d9] text-white font-semibold py-3 px-6 rounded-full shadow-lg shadow-purple-600/40 transition duration-300"
          >
            Download Resume <FaDownload className="inline ml-2" />
          </motion.a>
        </motion.div>
      </section>

      {/* ABOUT */}
      <section id="about" className="py-20 px-6 md:px-24">
        <motion.div className="text-center mb-12" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} viewport={{ once: true }}>
          <h2 className="text-4xl font-bold">ABOUT</h2>
          <p className="text-gray-300 mt-3 max-w-3xl mx-auto">
            I’m a dedicated Python Developer specializing in backend systems and AI/ML solutions, leveraging Python’s versatility to build scalable applications, optimize performance, and create intelligent models that drive real-world impact.I’m a dedicated Python Developer specializing in backend systems and AI/ML solutions, leveraging Python’s versatility to build scalable applications, optimize performance, and create intelligent models that drive real-world impact.
          </p>           

        </motion.div>
        <motion.div className="grid md:grid-cols-2 gap-8" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} viewport={{ once: true }}>
          <div className="bg-[#300742] p-6 rounded-xl shadow-lg shadow-purple-800/20">
            <h3 className="text-2xl font-semibold mb-3">Experience</h3>
            <p className="text-gray-300">Hands-on development in both frontend and backend technologies.</p>
          </div>
          <div className="bg-[#300742] p-6 rounded-xl shadow-lg shadow-purple-800/20">
            <h3 className="text-2xl font-semibold mb-3">Education</h3>
            <p className="text-gray-300">B.Tech in Computer Science (AI/ML) from Kalasalingam University.</p>
          </div>
        </motion.div>
      </section>

      {/* SKILLS */}
    <section className="py-20 px-6 md:px-24">
        <h2 className="text-center text-4xl font-bold mb-12">
          TECHNICAL <span className="text-purple-300">SKILLS</span>
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-8">
          {skills.map((skill, idx) => (
            <motion.div
              key={idx}
              className="bg-[#300742] p-6 rounded-xl flex flex-col items-center justify-center shadow-md hover:shadow-purple-500/30 transition"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              viewport={{ once: true }}
            >
              {skill.icon}
              <h3 className="mt-4 font-semibold">{skill.name}</h3>
            </motion.div>
          ))}
        </div>
      </section>

      {/* SERVICES */}
      <section className="py-20 px-6 md:px-24">
        <h2 className="text-center text-4xl font-bold mb-12">MY <span className="text-purple-300">SERVICES</span></h2>
        <div className="grid md:grid-cols-3 gap-10">
          {[
  { title: "Backend Development", desc: "Building robust backend systems with Python." },
  { title: "Java Development", desc: "Building scalable backend systems and applications using Java." },
  { title: "Machine Learning", desc: "Developing intelligent models with Python and ML frameworks." },

          ].map((service, idx) => (
            <motion.div key={idx} className="bg-[#300742] p-8 rounded-2xl text-center shadow-lg hover:shadow-purple-400/30 transition"
              initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: idx * 0.2 }} viewport={{ once: true }}>
              <div className="text-purple-300 text-5xl mb-4">{"</>"}</div>
              <h3 className="text-xl font-bold mb-2">{service.title}</h3>
              <p className="text-gray-300 text-sm leading-relaxed">{service.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="bg-[#1e0630] text-white py-20 px-6 md:px-24">
        <motion.div className="text-center mb-10" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} viewport={{ once: true }}>
          <h2 className="text-4xl font-bold">CONTACT ME</h2>
          <p className="text-gray-400 mt-2">Let's connect and build something amazing</p>
        </motion.div>

        <div className="flex justify-center gap-4 mt-6 text-purple-300 text-2xl">
          {socialLinks.map(({ icon: Icon, url }, idx) => (
            <motion.a key={idx} href={url} target="_blank" rel="noopener noreferrer" whileHover={{ scale: 1.2 }}
              className="border border-purple-300 p-3 rounded-full hover:bg-purple-300 hover:text-[#1e0630] transition">
              <Icon />
            </motion.a>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Hero;
