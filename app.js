const express = require('express');
const app = express();
const PORT = 3000;
const HOST = '0.0.0.0';

// Middleware para parsear JSON
app.use(express.json());

// Logs básicos de peticiones
app.use((req, res, next) => {
    console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
    next();
});

// Datos iniciales mock (en memoria)
let users = [
    { id: 1, name: "Juan Perez", email: "juan@example.com", role: "admin" },
    { id: 2, name: "Maria Garcia", email: "maria@example.com", role: "user" },
    { id: 3, name: "Carlos Lopez", email: "carlos@example.com", role: "editor" }
];

// --- Endpoints Principales ---

// 1. Bienvenida
app.get('/', (req, res) => {
    res.status(200).json({
        message: "Bienvenido a la API Mock Multinube",
        description: "Esta API está lista para despliegue en Azure y pruebas desde AWS (EC2/S3)",
        endpoints: ["/", "/api/status", "/api/users"]
    });
});

// 2. Status del Servidor
app.get('/api/status', (req, res) => {
    res.status(200).json({
        status: "ok",
        uptime: process.uptime(),
        timestamp: new Date().toISOString(),
        node_version: process.version
    });
});

// --- CRUD de Usuarios ---

// GET: Listar usuarios
app.get('/api/users', (req, res) => {
    res.status(200).json(users);
});

// GET: Obtener usuario por ID
app.get('/api/users/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const user = users.find(u => u.id === id);
    
    if (user) {
        res.status(200).json(user);
    } else {
        res.status(404).json({ error: "Usuario no encontrado" });
    }
});

// POST: Crear usuario
app.post('/api/users', (req, res) => {
    const { name, email, role } = req.body;
    
    if (!name || !email || !role) {
        return res.status(400).json({ error: "Faltan campos obligatorios (name, email, role)" });
    }

    const newUser = {
        id: users.length > 0 ? Math.max(...users.map(u => u.id)) + 1 : 1,
        name,
        email,
        role
    };

    users.push(newUser);
    console.log(`Usuario creado: ${JSON.stringify(newUser)}`);
    res.status(201).json(newUser);
});

// PUT: Actualizar usuario
app.put('/api/users/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const index = users.findIndex(u => u.id === id);

    if (index !== -1) {
        const { name, email, role } = req.body;
        users[index] = { ...users[index], name, email, role };
        res.status(200).json(users[index]);
    } else {
        res.status(404).json({ error: "Usuario no encontrado" });
    }
});

// DELETE: Eliminar usuario
app.delete('/api/users/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const initialLength = users.length;
    users = users.filter(u => u.id !== id);

    if (users.length < initialLength) {
        console.log(`Usuario con ID ${id} eliminado`);
        res.status(200).json({ 
            message: "Usuario eliminado correctamente", 
            id_eliminado: id 
        });
    } else {
        res.status(404).json({ error: "Usuario no encontrado" });
    }
});

// --- Manejo de Errores ---

// 404 para rutas no existentes
app.use((req, res) => {
    res.status(404).json({ error: "Ruta no encontrada" });
});

// Error general del servidor
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ error: "Algo salió mal en el servidor" });
});

// Iniciar servidor
app.listen(PORT, HOST, () => {
    console.log(`\n🚀 Servidor API Mock Multinube iniciado con éxito`);
    console.log(`--------------------------------------------------`);
    console.log(`🏠 Acceso Local:   http://localhost:${PORT}`);
    console.log(`🌐 Acceso Externo: http://<IP_PUBLICA_AZURE>:${PORT}`);
    console.log(`--------------------------------------------------`);
    console.log(`Presiona Ctrl+C para detener el servidor\n`);
});
