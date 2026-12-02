# Sistema web para la gestión de una clínica odontológica

**Proyecto académico - Backend**

**Institución:** Institución Universitaria Salazar y Herrera.  
**Programa:** Ingeniería de Sistemas.  
**Asignatura:** Lenguaje de programación para la web.  
**Docente:** Andres Felipe Diaz Monsalve.  
**Integrantes:** Jhon Esteban Cossio, Juan David Renjifo, Anderson Montoya, Jean Pool Builes.

## Resumen

NovaDent es el backend de un sistema de apoyo a la gestión de una clínica odontológica. Implementa una API REST con Express y persistencia de datos mediante PostgreSQL y Prisma. La API permite gestionar autenticación, usuarios, pacientes, odontólogos, servicios y citas.

Este repositorio corresponde al **backend** de la aplicación.

**Palabras clave:** odontología, API REST, Express, PostgreSQL, Prisma, JWT.

## 1. Introducción

El backend centraliza el acceso a los datos y las operaciones relacionadas con usuarios, pacientes, odontólogos y citas. Expone endpoints HTTP que pueden ser consumidos por el frontend de NovaDent o por otro cliente compatible.

La API utiliza autenticación con JWT y roles de usuario para proteger las operaciones. Las respuestas se entregan en formato JSON.

## 2. Planteamiento del problema

La gestión manual o desarticulada de citas y registros puede generar inconsistencias en la información, dificultades de coordinación y duplicidad de datos. El sistema requiere un servidor que concentre la persistencia y habilite operaciones controladas sobre los recursos principales de la clínica.

## 3. Objetivos

### 3.1 Objetivo general

Desarrollar una API backend para gestionar la información de usuarios, pacientes, odontólogos y citas de una clínica odontológica.

### 3.2 Objetivos específicos

- Implementar autenticación y generación de tokens JWT.
- Gestionar registros de usuarios, pacientes y odontólogos.
- Administrar citas odontológicas y sus estados.
- Persistir la información mediante PostgreSQL y Prisma.
- Exponer los recursos mediante endpoints REST consumibles por el frontend.
- Configurar CORS y variables de entorno para integración con el cliente web.

## 4. Alcance

El backend incluye:

- Registro e inicio de sesión de usuarios.
- Autenticación mediante JWT en rutas protegidas.
- Gestión de usuarios y perfiles.
- Gestión de pacientes.
- Gestión de odontólogos y sus cuentas asociadas.
- Creación, consulta, actualización y eliminación de citas.
- Consulta de servicios disponibles.
- Conexión con una base de datos PostgreSQL mediante Prisma.

## 5. Tecnologías utilizadas

| Tecnología | Uso |
| --- | --- |
| Node.js | Ejecución del servidor |
| Express 5 | Servidor HTTP y definición de rutas REST |
| PostgreSQL | Base de datos relacional |
| Prisma 7 | ORM y administración de esquema y migraciones |
| PostgreSQL Adapter para Prisma | Conexión de Prisma con PostgreSQL |
| JSON Web Token | Autenticación basada en tokens |
| bcrypt | Cifrado de contraseñas |
| CORS | Control del acceso desde el frontend |
| Morgan | Registro de solicitudes HTTP |
| dotenv | Gestión de variables de entorno |

## 6. Organización del proyecto

```text
.
├── prisma/
│   ├── migrations/   Migraciones de la base de datos
│   ├── schema.prisma Esquema de datos y relaciones
│   └── seed.js       Datos iniciales
├── public/           Recursos estáticos servidos por Express
├── server/
│   ├── routes/       Rutas y controladores HTTP
│   ├── middlewares/  Validación de autenticación y autorización
│   ├── app.js        Configuración y arranque de Express
│   └── db.js         Cliente de Prisma
├── generated/prisma/ Cliente generado por Prisma
├── .env.example      Variables de entorno de referencia
└── package.json      Dependencias y scripts
```

## 7. Modelo de datos

El esquema principal incluye:

- **User:** usuarios del sistema, roles, datos personales y relación opcional con odontólogo.
- **Dentist:** información profesional de los odontólogos.
- **Patient:** los pacientes se representan como usuarios con rol `patient`.
- **Appointment:** cita asociada a un paciente y un odontólogo.
- **Service:** servicios odontológicos disponibles.

Los roles admitidos son:

- `admin`
- `doctor`
- `receptionist`
- `patient`

## 8. Requisitos

- Node.js 20.19 o superior, o Node.js 22.12 o superior.
- npm.
- Una instancia de PostgreSQL accesible.
- Una conexión a la base de datos mediante `DATABASE_URL`.
- El frontend opcionalmente configurado para consumir la API.

## 9. Instalación y ejecución

Clonar el repositorio e instalar las dependencias:

```bash
npm install
```

Crear un archivo `.env` en la raíz con el siguiente contenido:

```env
PORT=3000
FRONTEND_URL=http://localhost:5173
JWT_SECRET=cambiar_por_un_secreto_seguro
JWT_EXPIRES_IN=2h
DATABASE_URL=postgresql://usuario:contraseña@localhost:5432/novadent
```

Aplicar las migraciones de Prisma:

```bash
npx prisma migrate deploy
```

Iniciar el servidor:

```bash
npm start
```

Para desarrollo con reinicio automático:

```bash
npm run dev
```

La API quedará disponible en `http://localhost:3000` y comprobará su estado en:

```text
GET http://localhost:3000/api/estado
```

## 10. Endpoints principales

| Método | Ruta | Descripción |
| --- | --- | --- |
| GET | `/api/estado` | Comprueba el estado del servidor |
| POST | `/api/auth/registro` | Registra un usuario |
| POST | `/api/auth/register` | Registra un paciente con datos del formulario |
| POST | `/api/auth/login` | Inicia sesión y devuelve el token JWT |
| GET | `/api/users` | Consulta usuarios |
| GET/POST | `/api/patients` | Consulta o crea pacientes |
| PUT/DELETE | `/api/patients/:id` | Actualiza o elimina un paciente |
| GET/POST | `/api/dentists` | Consulta o crea odontólogos |
| PUT/DELETE | `/api/dentists/:id` | Actualiza o elimina un odontólogo |
| GET/POST | `/api/appointments` | Consulta o crea citas |
| PUT/DELETE | `/api/appointments/:id` | Actualiza o elimina una cita |
| GET/POST | `/api/services` | Consulta o crea servicios |
| GET/POST | `/api/profile` | Consulta o actualiza el perfil |

Las rutas protegidas requieren el encabezado:

```text
Authorization: Bearer <token>
```

Los endpoints de este backend pueden evolucionar; se recomienda verificar las rutas activas en `server/routes/` antes de integrarlas.

## 11. Seguridad

- Las contraseñas se almacenan cifradas con bcrypt.
- Las rutas protegidas requieren un token JWT válido.
- `JWT_SECRET` debe ser privado y diferente en cada entorno.
- Las operaciones sensibles deben validar siempre el rol y la identidad del usuario.
- No incluir contraseñas, tokens ni datos reales de pacientes en el repositorio.
- Configurar `FRONTEND_URL` con el origen autorizado del frontend.

## 12. Consideraciones académicas y técnicas

- Este repositorio contiene el backend y no sustituye las validaciones necesarias en el frontend.
- Las migraciones deben ejecutarse antes de iniciar la aplicación contra una base nueva.
- PostgreSQL debe estar disponible y coincidir con la cadena configurada en `DATABASE_URL`.
- Las cuentas y datos de prueba deben utilizarse únicamente en entornos académicos o locales.
- Para despliegue, configurar variables de entorno desde la plataforma y restringir los orígenes CORS.

## 13. Licencia y uso

Proyecto desarrollado con fines académicos. Los términos de distribución o reutilización deben definirse de acuerdo con las indicaciones de la institución y de sus integrantes.
