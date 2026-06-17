import Hero from "../component/Hero";
import About from "../component/About";
import ProfileCards from "../component/ProfileCards";
import Services from "../component/Services";
import CTA from "../component/CTA";
import "./Home.css";
function Home() {
  return (
    <div className="bg-light">
      <Hero />
      <About />
      <ProfileCards />
      <Services />
      <CTA />
    </div>
  );
}

export default Home;