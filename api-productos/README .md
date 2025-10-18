Esta API RESTful, construida con Node.js y Express, implementa las operaciones CRUD (Create, Read, Update, Delete) para el recurso /productos, cumpliendo con todos los métodos HTTP, códigos de estado, y validaciones requeridas.

⚙️ Configuración y Ejecución
Para iniciar el servidor localmente, asegúrate de tener Node.js 18+ y npm instalados.

1. Inicialización del Proyecto
Bash

# Navega a la carpeta del proyecto
cd api-http-5h 

# Instala las dependencias necesarias
npm install express cors
2. Inicio del Servidor
El servidor se ejecuta en el puerto 3000.

Bash

node index.js
El servidor estará operativo en http://localhost:3000.

🧭 Endpoints y Especificaciones
El recurso principal es /productos, y su estructura de datos mínima es:
{"id": "string|uuid", "nombre": "string", "precio": "number", "stock": "number", "activo": "boolean"}

Método	Ruta	Propósito	Éxito (2xx)	Errores (4xx/5xx)	Notas Clave
GET	/productos	Lista productos (soporta filtros).	200 OK	400 Bad Request	Filtros: ?minPrecio, ?maxPrecio, ?activo.
GET	/productos/:id	Detalle de un producto específico.	200 OK	404 Not Found	
POST	/productos	Crea un nuevo producto.	201 Created	422 Unprocessable Content	Incluye el header Location.
PUT	/productos/:id	Reemplazo completo (Upsert).	200 OK / 201 Created	422 Unprocessable Content	Idempotente. Requiere cuerpo completo.
PATCH	/productos/:id	Modificación parcial de campos válidos.	200 OK	404 Not Found / 422 Unprocessable Content	
DELETE	/productos/:id	Elimina un recurso.	204 No Content	404 Not Found	Idempotente.

Exportar a Hojas de cálculo
💡 Idempotencia y Diseño REST
La idempotencia asegura que ejecutar el mismo request múltiples veces tiene el mismo resultado que ejecutarlo solo una vez.

Método	Idempotente	Justificación
POST	❌ No	Cada ejecución genera un nuevo recurso con un ID único, alterando el estado del servidor.
PUT	✅ Sí	Siempre establece el recurso en la URL especificada en un estado conocido, independientemente de cuántas veces se envíe.
DELETE	✅ Sí	Después del primer borrado, las ejecuciones subsiguientes no cambian el resultado (el recurso sigue sin existir).

Exportar a Hojas de cálculo
🧪 Pruebas (cURL)
Estos comandos pueden ser ejecutados en una terminal separada mientras el servidor está corriendo.

1. POST: Crear Recurso (Ejemplo de 201 + Location Header)
Bash

# Nota: La bandera -i muestra los headers para verificar el 'Location'.
curl -X POST http://localhost:3000/productos -i \
  -H "Content-Type: application/json" \
  -d '{"nombre":"Regla","precio":12.5,"stock":20,"activo":true}'
2. PUT: Reemplazo (Idempotente)
(Reemplace <ID> con el ID obtenido en el POST)

Bash

ID="<ID>"
curl -X PUT http://localhost:3000/productos/$ID \
  -H "Content-Type: application/json" \
  -d '{"nombre":"Regla metálica 30cm","precio":18,"stock":25,"activo":true}'
# Respuesta esperada: 200 OK.
3. PATCH: Modificación Parcial
Bash

ID="<ID>"
curl -X PATCH http://localhost:3000/productos/$ID \
  -H "Content-Type: application/json" \
  -d '{"precio":19.5, "stock": 5}'
# Respuesta esperada: 200 OK.
4. DELETE: Borrado (204 No Content)
Bash

ID="<ID>"
curl -X DELETE http://localhost:3000/productos/$ID -i
# Respuesta esperada: 204 No Content.