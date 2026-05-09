import ProjectCard from "../components/ProjectCard";

const FeaturedProjects = () => {
  return (
    <section className="py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-5xl font-black mb-20">
          Featured Projects
        </h2>

        <div className="grid md:grid-cols-2 gap-10">
          <ProjectCard
            title="Uber Clone"
            tech="React • Node • Socket.io"
          />

          <ProjectCard
            title="Food Delivery App"
            tech="MERN Stack"
          />

          <ProjectCard
            title="AI Landing Page"
            tech="GSAP • Framer Motion"
          />

          <ProjectCard
            title="Realtime Chat App"
            tech="MongoDB • Express"
          />
        </div>
      </div>
    </section>
  );
};

export default FeaturedProjects;