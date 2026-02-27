# ToDoList-Backend

# ⚙️ Task Manager API - Backend

Servidor robusto construido con Node.js y MongoDB para la persistencia de tareas.

## 🚀 Tecnologías
- **Node.js & Express**: Framework del servidor.
- **MongoDB & Mongoose**: Base de datos NoSQL y modelado de datos.
- **CORS**: Configuración de acceso seguro para el frontend.

## 🛠️ Configuración (Variables de Entorno)
Crea un archivo `.env` en la raíz del backend:


--- CONFIGURACIÓN .ENV ---

PORT=3000
URI_MONGO=mongodb://localhost:27017/PruebaDB

--- BACKEND API ENDPOINTS ---

BASE URL: http://localhost:3000/Tasks/v1/Task

[GET]    /tasks       -> Listar todas las tareas
[POST]   /            -> Crear una nueva tarea
[PUT]    /:id         -> Actualizar tarea (ID por parámetro)
[DELETE] /:id         -> Eliminar tarea (ID por parámetro)

--- ESTRUCTURA DEL OBJETO (JSON) ---

{
  "title": "Nombre de la tarea",
  "description": "Detalles opcionales",
  "status": "pendiente" | "en_proceso" | "finalizado"
}