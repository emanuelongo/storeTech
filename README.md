# TaskFlow API
> API RESTful para la gestión colaborativa de proyectos y tareas.

TaskFlow es una API desarrollada con **NestJS** y **TypeORM**, diseñada para equipos que necesitan una herramienta simple pero potente para organizar su trabajo.  
Permite manejar **equipos**, **proyectos**, **listas de tareas**, **tareas asignadas** y **comentarios**, todo con autenticación segura basada en JWT.

---

## Características principales

- Registro e inicio de sesión con **JWT**
- Gestión de **equipos** (creación, invitación y eliminación de miembros)
- Creación de **proyectos** dentro de equipos
- Organización por **listas de tareas** (Por hacer, En progreso, Hecho, etc.)
- Asignación de tareas a usuarios del equipo
- Control de acceso con **autorización basada en pertenencia**
- Movimiento de tareas entre listas
- Comentarios en tareas 
- **Contraseñas hasheadas** y **rutas protegidas**

---

## Tecnologías utilizadas

- [NestJS](https://nestjs.com/)
- [TypeORM](https://typeorm.io/)
- [freesqldatabase](https://www.freesqldatabase.com/)
- [bcrypt](https://www.npmjs.com/package/bcrypt)
- [jsonwebtoken](https://www.npmjs.com/package/jsonwebtoken)
- [class-validator](https://github.com/typestack/class-validator)

---

## Instalación y configuración

### 1. Clonar el repositorio

```bash
git clone https://github.com/emanuelongo/task_flow.git
cd task_flow

---

### 2. Instalar dependencias

npm install

### 3. Configurar variables de entorno

Crea un archivo .env en la raíz del proyecto:

DB_HOST=**sql5.freesqldatabase.com**
DB_PORT=**3306**
DB_USERNAME=**sql5802163**
DB_PASSWORD=**qfE7SsGttI**
DB_DATABASE=**sql5802163**
JWT_SECRET=**una_clave_secreta_muy_larga_con_demasiada_longitud_como_para_el_examen**
JWT_EXPIRES_IN=**1h**
SALT_ROUNDS=**10**

### 4. Ejecutar el servidor en desarrollo

npm run start:dev

### 5. Pruebas manuales sugeridas con POSTMAN u otro

POST /users/register { "email":"a@b.com","password":"123456" } 

POST /auth/login { "email":"a@b.com","password":"123456" } → copia access_token 

Authorization header: Authorization: Bearer <token> 

POST /teams { "name":"Equipo Alfa" } → crea team y líder (el usuario creado) 

POST /teams/:teamId/invite (solo leader) { "email":"user2@x.com" } 

POST /teams/:teamId/projects (member) { "name":"Proyecto 1" } 

POST /projects/:projectId/lists { "name":"Por Hacer" } 

POST /lists/:listId/tasks { "title":"Tarea 1","description":"...","assigneeIds":[2] } 

PATCH /tasks/:taskId/move { "toListId": otherListId } 

PATCH /tasks/:taskId/assign { "assigneeIds":[2,3] } 

POST /tasks/:taskId/comments { "text":"Buen trabajo" }


**Emanuel Gallego Cano**
**egallego086@soyudemedellin.edu.co**
**emanuel1001cano@gmail.com**

**Universidad de Medellín**