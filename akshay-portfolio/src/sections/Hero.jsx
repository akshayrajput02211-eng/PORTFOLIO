import { motion } from "framer-motion";

const Hero = () => {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden bg-black text-white">

      <div className="absolute w-[500px] h-[500px] bg-purple-500/20 blur-[120px] rounded-full" />

      <div className="relative z-10 text-center px-6">

        <motion.h1
          initial={{ opacity: 0, y: 80 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-6xl md:text-9xl font-black uppercase"
        >
          AKSHAY
        </motion.h1>

        <motion.h2
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-6 text-2xl md:text-4xl text-purple-400"
        >
          Creative Full Stack Developer
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="max-w-2xl mx-auto mt-6 text-zinc-400 text-lg"
        >
          Building cinematic digital experiences with React,
          GSAP, Node.js & motion design.
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="mt-10 flex gap-4 justify-center"
        >

          <button className="px-8 py-4 rounded-full bg-purple-600 hover:scale-105 duration-300">
            View Projects
          </button>

          <button className="px-8 py-4 rounded-full border border-white/20 hover:bg-white hover:text-black duration-300">
            Hire Me
          </button>

        </motion.div>

      </div>

    </section>
  );
};

export default Hero;