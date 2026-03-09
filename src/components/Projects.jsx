export default function Projects() {

  const projects = [
    {
      title: "Caro Game",
      desc: "A Caro (Gomoku) game built with Flutter."
    },
    {
      title: "Mini AI Q&A",
      desc: "AI system that answers questions based on PDF documents using RAG."
    }
  ]

  return (
    <section>
      <h2>Projects</h2>

      <div className="projects">

        {projects.map((p, i) => (
          <div className="card" key={i}>
            <h3>{p.title}</h3>
            <p>{p.desc}</p>
          </div>
        ))}

      </div>
    </section>
  )
}