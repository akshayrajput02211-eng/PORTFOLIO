import Hero from "../sections/Hero";
import Skills from "../sections/Skills";
import FeaturedProjects from "../sections/FeaturedProjects";
import CTA from "../sections/CTA";

const Home = () => {
  return (
    <div>
      <Hero />
      <Skills />
      <FeaturedProjects />
      <CTA />
    </div>
  );
};

export default Home;