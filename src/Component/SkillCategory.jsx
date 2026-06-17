function SkillCategory({ title, skills, col = "col-md-4" }) {
  return (
    <div className={col}>
      <div className="card skill-card h-100">

        <h3 className="mb-4">{title}</h3>

        <ul>
          {skills.map((skill, index) => (
            <li className="fs-5" key={index}>{skill}</li>
          ))}
        </ul>

      </div>
    </div>
  );
}

export default SkillCategory;