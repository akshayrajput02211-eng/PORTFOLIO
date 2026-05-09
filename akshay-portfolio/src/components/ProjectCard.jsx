import Tilt from "react-parallax-tilt";

const ProjectCard = ({ title, tech }) => {
  return (
    <Tilt>
      <div className="rounded-3xl overflow-hidden bg-zinc-900 border border-white/10 hover:border-purple-500 duration-300">

        <div className="h-[250px] bg-gradient-to-br from-purple-500 to-blue-500" />

        <div className="p-8">
          <h3 className="text-3xl font-bold">{title}</h3>

          <p className="mt-4 text-zinc-400">{tech}</p>

          <button className="mt-6 px-5 py-3 rounded-full bg-white text-black">
            Live Demo
          </button>
        </div>
      </div>
    </Tilt>
  );
};

export default ProjectCard;