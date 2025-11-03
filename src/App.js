import React, { useEffect, useState } from "react";
import axios from "axios";
import { db } from "./firebaseConfig";
import ProjectForm from "./components/ProjectForm";
import ProjectList from "./components/ProjectList";
import "./App.css";

function App() {
  const [projects, setProjects] = useState([]);
  const [showForm, setShowForm] = useState(false);

  // Agrego la integración con Firestore (lectura en tiempo real)
  useEffect(() => {
    const unsub = db.collection("projects").onSnapshot((snap) => {
      const rows = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
      setProjects(rows);
    });
    // Se retorna la función de limpieza para cancelar la suscripción
    return () => unsub();
  }, []);

  // Integración Firestore (escritura) y Axios
  const handleAddProject = async ({ name, description }) => {
    // Se agregan validaciones de acuerdo a lo solicitado
    if (!name?.trim()) return alert("El nombre es obligatorio");
    if (!description?.trim() || description.trim().length < 10)
      return alert("La descripción debe tener al menos 10 caracteres");

    try {
      // Solicitud HTTP con axios
      const { data } = await axios.get(
        "https://jsonplaceholder.typicode.com/todos/1"
      );

      // Escritura en Firestore
      await db.collection("projects").add({
        name: name.trim(),
        description: description.trim(),
        // Se guardan los datos de la API simulada
        additionalData: { title: data?.title ?? "sin título" },
        createdAt: new Date().toISOString(),
      });
      setShowForm(false);
    } catch (error) {
      console.error("Error al guardar:", error);
    }
  };

  return (
    <div className="app-container">
      <h1>Gestión de Proyectos - Caso 1</h1>
      {/* toggle en el botón para mostrar/ocultar el formulario */}
      <button className="toggle-form-btn" onClick={() => setShowForm((v) => !v)}>
        {showForm ? "Ocultar Formulario" : "Agregar Proyecto"}
      </button>

      {/* Renderizado condicional para mostrar/ocultar el formulario */}
      {showForm && <ProjectForm onSubmit={handleAddProject} />}

      <h2>Proyectos</h2>
      {/* Renderizado condicional (con ternario) para mostrar lista o mensaje */}
      {projects.length === 0 ? (
        <p className="no-projects-msg">No hay proyectos</p>
      ) : (
        <ProjectList projects={projects} />
      )}
    </div>
  );
}

export default App;