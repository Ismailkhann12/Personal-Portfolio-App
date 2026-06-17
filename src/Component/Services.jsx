import ExpertiseCard from "../component/ExpertiseCard";

function Services() {
  return (
    <section className="py-5 bg-light">
      <div className="container">

        <h2 className="text-center fw-bold mb-5">Expertise</h2>

        <div className="row g-4">

          <ExpertiseCard
            image="https://images.unsplash.com/photo-1498050108023-c5249f4df085"
            title="Web Development"
            desc="Responsive and modern websites using React, Bootstrap & WordPress."
          />

          <ExpertiseCard
            image="https://images.unsplash.com/photo-1559028012-481c04fa702d"
            title="UI/UX Design"
            desc="Clean, modern and user-friendly interface designs focused on UX."
          />

          <ExpertiseCard
            image="https://media.iqonic.design/iqonic-design/wp-content/uploads/2021/06/Wordpress-commercial-real-estate.jpg"
            title="WordPress"
            desc="Custom WordPress development, theme customization & optimization."
          />

        </div>

      </div>
    </section>
  );
}

export default Services;