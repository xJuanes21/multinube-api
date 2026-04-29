# 🚀 MultiCloud Mock API - Práctica Profesional

Esta es una API REST estructurada para demostraciones de comunicación entre múltiples nubes (Azure, AWS, GCP). Diseñada para ser desplegada en entornos Linux (Ubuntu) y consumida de forma externa para validar conectividad, latencia y gestión de recursos en la nube.

**Desarrollado por:** 🧑‍💻 [JUAN ESTEBAN SALAZAR TORO]

---

## 🛠️ Tecnologías y Características

- **Runtime:** Node.js v20+
- **Framework:** Express.js
- **Persistencia:** Mock Data (In-memory storage)
- **Protocolo:** HTTP/REST
- **Configuración:** Escucha en `0.0.0.0` para acceso externo.

---

## 📂 Estructura del Proyecto

- `app.js`: Servidor principal con toda la lógica y endpoints.
- `test-api.js`: Script de pruebas automatizadas para validación rápida.
- `package.json`: Definición de dependencias y scripts de arranque.

---

## 🚀 Instalación y Despliegue en la Nube (Azure/AWS)

### 1. Clonar y Configurar
```bash
git clone <URL_DEL_REPO>
cd multinube-api-practica
npm install
```

### 2. Ejecutar la API
```bash
# Modo estándar
node app.js

# Recomendado: Ejecutar con PM2 para persistencia
sudo npm install -g pm2
pm2 start app.js --name "cloud-api"
```

### 3. Configuración de Red
> [!IMPORTANT]
> Asegúrese de abrir el puerto **3000** (TCP) en el Firewall / NSG de su proveedor de nube (Azure Networking / AWS Security Groups).

---

## 📡 Endpoints de la API

| Método | Endpoint | Descripción |
| :--- | :--- | :--- |
| `GET` | `/` | Mensaje de bienvenida. |
| `GET` | `/api/status` | Estado del servidor y uptime. |
| `GET` | `/api/users` | Listado de usuarios en memoria. |
| `POST` | `/api/users` | Crear un nuevo usuario. |
| `PUT` | `/api/users/:id` | Actualizar datos de un usuario. |
| `DELETE` | `/api/users/:id` | Eliminar un usuario. |

---

## 🧪 Pruebas Rápidas

Para validar la API desde cualquier terminal (AWS EC2 o Local), puede usar el script incluido:

```bash
node test-api.js
```

O mediante `curl`:
```bash
curl -X GET http://<TU_IP_PUBLICA>:3000/api/status
```

---

## 📝 Licencia
Este proyecto es de uso académico para la práctica de Computación Multinube.
