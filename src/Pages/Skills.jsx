import ProfessionalCard from "../component/ProfessionalCard";
import SkillCategory from "../component/SkillCategory";
import "./Skills.css";
function Skills() {
  return (
    <div className="bg-light">

      {/* HEADER */}
      <section className="py-5 text-center bg-dark text-white Skills-header mt-5 d-flex align-items-center">
        <div className="container">
          <h1 className="fw-bold">Skills & Expertise</h1>

          <p className="lead mt-3 fw-semibold">
            A combination of technical expertise, development tools,
            and professional abilities used to create modern web solutions.
          </p>
        </div>
      </section>


      {/* SKILLS SECTION */}
      <section className="py-5">
        <div className="container">
<h2 className="text-center fw-bold mb-5">
  Technical Expertise
</h2>
         <div className="row g-4">

  <SkillCategory
    title="Programming Languages"
    skills={["JavaScript (ES6+)"]}
  />

  <SkillCategory
    title="Frontend Development"
    skills={["HTML5", "CSS3", "WordPress"]}
  />

  <SkillCategory
    title="Libraries & Frameworks"
    skills={["React JS", "Bootstrap", "Tailwind CSS"]}
  />

  <SkillCategory
    title="Development Tools"
    skills={["Git", "GitHub", "VS Code"]}
    col="col-md-6"
  />

  <SkillCategory
    title="Languages"
    skills={["English", "Urdu"]}
    col="col-md-6"
  />

</div>

          {/* PROFESSIONAL SKILLS */}
<div className="mt-5">

  <h2 className="text-center fw-bold mb-5">
    Professional Skills
  </h2>

  <div className="row g-4">

    <ProfessionalCard
      image="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=600"
      title="Communication"
      desc="Strong verbal and written communication skills with clients and teams."
    />

    <ProfessionalCard
      image="https://images.unsplash.com/photo-1516321165247-4aa89a48be28?w=600"
      title="Problem Solving"
      desc="Ability to analyze complex problems and develop efficient solutions."
    />

    <ProfessionalCard
      image="https://images.unsplash.com/photo-1506784365847-bbad939e9335?w=600"
      title="Time Management"
      desc="Managing tasks efficiently while meeting deadlines and priorities."
    />

  </div>

</div>

        </div>
      </section>

    </div>
  );
}

export default Skills;