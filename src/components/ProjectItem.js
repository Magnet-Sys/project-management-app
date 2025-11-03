import React from "react";
import { functions } from "../firebaseConfig";

export default function ProjectItem({ project }) {
  // Hago la llamada a Firebase Function
  const handleDeleteProject = async () => {
    if (!project?.id) {
      alert("No se encontró el ID del proyecto.");
      return;
    }

    try {
      // Obtengo la referencia a la función
      const deleteProjectFn = functions.httpsCallable("deleteProject");

      // Invoco la función pasándole el projectId
      const result = await deleteProjectFn({ projectId: project.id });

      console.log("Resultado de deleteProject:", result.data);
      alert(result.data?.message || "Proyecto eliminado correctamente.");
    } catch (error) {
      console.error("Error al eliminar proyecto:", error);
      alert("Error al eliminar el proyecto. Revisa la consola.");
    }
  };

  return (
    <li className="project-item">
      <strong>{project.name}</strong>
      <p>{project.description}</p>

      {project.additionalData && (
        <>
          <p className="api-info">
            Info API: {project.additionalData.title}
          </p>
        </>
      )}

      {/* Con el botón invoco la función handleDeleteProject para eliminar un proyecto */}
      <button
        onClick={handleDeleteProject}
        className="delete-btn"
      >
        Eliminar Proyecto
      </button>
    </li>
  );
}