const functions = require("firebase-functions");
const admin = require("firebase-admin");

admin.initializeApp();

// Definición de Firebase Function.

// Función para eliminar un proyecto
exports.deleteProject = functions.https.onCall(async (request) => {
  // Se utiliza request de Firebase Functions, ya que data context generaba un error de datos en el entorno de ejecución.
  const { projectId } = request.data || {};

  if (!projectId) {
    throw new functions.https.HttpsError(
      "invalid-argument",
      "ID de proyecto requerido."
    );
  }

  try {
    // Lógica de borrado en Firestore
    await admin.firestore().collection("projects").doc(String(projectId)).delete();
    console.log("Proyecto eliminado:", projectId);
    return { success: true, message: "Proyecto eliminado correctamente." };
  } catch (err) {
    console.error("Error al eliminar proyecto:", err);
    throw new functions.https.HttpsError(
      "internal",
      "Error al eliminar proyecto.",
      { message: err.message || String(err) }
    );
  }
});

// Función para eliminar una tarea
exports.deleteTask = functions.https.onCall(async (request) => {
  const { taskId } = request.data || {};

  if (!taskId) {
    throw new functions.https.HttpsError(
      "invalid-argument",
      "ID de tarea requerido."
    );
  }

  try {
    await admin.firestore().collection("tasks").doc(String(taskId)).delete();
    console.log("Tarea eliminada:", taskId);
    return { success: true, message: "Tarea eliminada correctamente." };
  } catch (err) {
    console.error("Error al eliminar tarea:", err);
    throw new functions.https.HttpsError(
      "internal",
      "Error al eliminar tarea.",
      { message: err.message || String(err) }
    );
  }
});