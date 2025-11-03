import React from "react";
import ProjectItem from "./ProjectItem";

function ProjectList({ projects }) {
  return (
    // Se utiliza React.Fragment para evitar nodos DOM innecesarios
    <React.Fragment>
      <ul className="project-list">
        {/* Utilizo map() para renderizar la lista y se asigna un key único a cada item */}
        {projects.map((p) => (
          <ProjectItem key={p.id} project={p} />
        ))}
      </ul>
    </React.Fragment>
  );
}

export default ProjectList;