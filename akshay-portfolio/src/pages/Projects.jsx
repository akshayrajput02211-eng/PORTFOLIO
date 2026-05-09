const projects = [
  {
    title: "Uber Clone",
    tech: "React • Node • Socket.io",
  },
  {
    title: "Food Delivery App",
    tech: "MERN Stack",
  },
  {
    title: "AI Landing Page",
    tech: "GSAP • Framer Motion",
  },
];

const Projects = () => {
  return (
    <section
      id="projects"
      className="min-h-screen px-6 py-20"
    >
      <div className="max-w-6xl mx-auto">
        <h2 className="text-5xl font-bold mb-16">
          Featured Projects
        </h2>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="rounded-3xl overflow-hidden bg-zinc-900 border border-white/10"
            >
              <div className="h-[250px] bg-gradient-to-br from-purple-500 to-blue-500" />

              <div className="p-8">
                <h3 className="text-3xl font-bold">
                  {project.title}
                </h3>

                <p className="mt-3 text-zinc-400">
                  {project.tech}
                </p>

                <button className="mt-6 px-5 py-2 bg-white text-black rounded-full">
                  Live Demo
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;