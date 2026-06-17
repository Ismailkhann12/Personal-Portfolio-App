import ProfileCard from "./ProfileCard";

function ProfileCards() {
  return (
    <section className="py-5 bg-light">
      <div className="container">

        <h2 className="text-center fw-bold mb-5">My Profile</h2>

        <div className="row g-4">

          <ProfileCard
            image="https://images.unsplash.com/photo-1523240795612-9a054b0db644"
            title="Education"
            desc="Computer Science background with focus on modern web technologies and development."
            link="/education"
          />

          <ProfileCard
            image="https://images.unsplash.com/photo-1521737604893-d14cc237f11d"
            title="Skills"
            desc="React, JavaScript, HTML, CSS, Bootstrap and WordPress development expertise."
            link="/skills"
          />

          <ProfileCard
            image="https://images.unsplash.com/photo-1504384308090-c894fdcc538d"
            title="Experience"
            desc="Practical experience in building responsive websites and real-world projects."
            link="/experience"
          />

        </div>

      </div>
    </section>
  );
}

export default ProfileCards;