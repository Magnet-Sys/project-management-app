import React, { useState } from "react";
// Agrego la importación de validator con nueva sintaxis
import SimpleReactValidator from "simple-react-validator";

function ProjectForm({ onSubmit }) {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [, forceUpdate] = useState(0);

  // Se instancia el validador con useState
  const [validator] = useState(
    new SimpleReactValidator({
      autoForceUpdate: { forceUpdate: () => forceUpdate((x) => x + 1) },
      messages: {
        required: "Este campo es obligatorio",
        min: "Debe tener al menos :min caracteres",
      },
    })
  );

  const handleSubmit = (e) => {
    e.preventDefault();
    // Verifico si todas las validaciones son correctas
    if (validator.allValid()) {
      onSubmit({ name, description });
      setName("");
      setDescription("");
      validator.hideMessages();
    } else {
      // Muestro los mensajes de error
      validator.showMessages();
      forceUpdate((x) => x + 1);
    }
  };

  return (
    <form className="project-form" onSubmit={handleSubmit}>
      <div className="form-group">
        <label>Nombre del proyecto</label>
        <input value={name} onChange={(e) => setName(e.target.value)} />
        <div className="validation-error">
          {/* Agrego la validación required */}
          {validator.message("nombre", name, "required")}
        </div>
      </div>

      <div className="form-group">
        <label>Descripción</label>
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
        <div className="validation-error">
          {/* Agrego las validaciones de required y min:10 */}
          {validator.message("descripción", description, "required|min:10")}
        </div>
      </div>

      <button className="submit-btn" type="submit">
        Guardar
      </button>
    </form>
  );
}

export default ProjectForm;