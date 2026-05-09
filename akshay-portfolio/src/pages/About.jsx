const About = () => {
  return (
    <section className="min-h-screen pt-40 px-6 bg-black text-white">
      <div className="max-w-6xl mx-auto">

        {/* Heading */}
        <div className="mb-20">
          <h1 className="text-5xl md:text-7xl font-black uppercase">
            About Me
          </h1>

          <div className="w-32 h-1 bg-purple-500 mt-6 rounded-full" />
        </div>

        {/* Content */}
        <div className="grid md:grid-cols-2 gap-16 items-center">

          {/* Left Side */}
          <div>

            <p className="text-zinc-400 text-xl leading-relaxed">
              I’m a creative full stack developer focused on building
              cinematic, interactive, and modern web experiences.
              My passion lies in combining development, motion graphics,
              and storytelling to create visually engaging digital products.
            </p>

            <p className="mt-8 text-zinc-400 text-lg leading-relaxed">
              Currently mastering the MERN stack, GSAP animations,
              Framer Motion, scalable backend systems, and creative UI/UX.
              I love building futuristic interfaces with smooth animations
              and premium user experiences.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-6 mt-12">

              <div className="p-6 rounded-3xl bg-zinc-900 border border-white/10">
                <h2 className="text-4xl font-black text-purple-500">
                  1.5+
                </h2>

                <p className="mt-2 text-zinc-400">
                  Years Experience
                </p>
              </div>

              <div className="p-6 rounded-3xl bg-zinc-900 border border-white/10">
                <h2 className="text-4xl font-black text-blue-500">
                  15+
                </h2>

                <p className="mt-2 text-zinc-400">
                  Projects Built
                </p>
              </div>

            </div>
          </div>

          {/* Right Side */}
          <div className="relative">

            <div className="absolute inset-0 bg-purple-500/20 blur-[120px] rounded-full" />

            <div className="relative rounded-[40px] overflow-hidden border border-white/10 bg-zinc-900 p-10">

              <h2 className="text-3xl font-bold mb-8">
                Skills & Tools
              </h2>

              <div className="flex flex-wrap gap-4">

                {[
                  "React",
                  "Node.js",
                  "MongoDB",
                  "Express",
                  "GSAP",
                  "Framer Motion",
                  "Tailwind CSS",
                  "Socket.io",
                  "Docker",
                  "AWS",
                ].map((skill, index) => (
                  <span
                    key={index}
                    className="px-5 py-3 rounded-full bg-zinc-800 border border-white/10 hover:border-purple-500 duration-300"
                  >
                    {skill}
                  </span>
                ))}

              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
};

export default About;