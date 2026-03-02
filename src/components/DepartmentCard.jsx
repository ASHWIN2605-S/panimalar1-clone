import DepartmentCard from "../components/DepartmentCard";

function Departments() {
  return (
    <div className="page">
      <h1>Our Departments</h1>

      <div className="card-container">
        <DepartmentCard
          title="Computer Science Engineering"
          description="Focuses on programming, AI, data science and software development."
        />

        <DepartmentCard
          title="Information Technology"
          description="Specializes in networking, cloud computing and cybersecurity."
        />

        <DepartmentCard
          title="Electronics & Communication"
          description="Covers embedded systems, VLSI and communication technologies."
        />

        <DepartmentCard
          title="Mechanical Engineering"
          description="Deals with manufacturing, robotics and thermal engineering."
        />
      </div>
    </div>
  );
}

export default Departments;