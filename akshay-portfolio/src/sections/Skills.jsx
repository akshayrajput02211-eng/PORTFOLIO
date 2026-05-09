const skills = [
  "React",
  "Node.js",
  "MongoDB",
  "GSAP",
  "Framer Motion",
  "Tailwind CSS",
  "Express",
  "JavaScript",
];

const Skills = () => {
  return (
    <section className="min-h-screen bg-black text-white px-6 py-32">

      <h2 className="text-5xl font-black text-center mb-20">
        Skills
      </h2>

      <div className="max-w-6xl mx-auto flex flex-wrap gap-6 justify-center">

        {skills.map((skill, index) => (
          <div
            key={index}
            className="px-8 py-4 rounded-2xl bg-zinc-900 border border-zinc-800 hover:border-purple-500 duration-300"
          >
            {skill}
          </div>
        ))}

      </div>
    </section>
  );
};

export default Skills;