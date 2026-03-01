import express from 'express';

const app = express();
app.use(express.json());

const users = [];
let userId = 1;


// POST user
app.post('/users', (req, res) => {
  const { name, email } = req.body;

  // Validación básica
  if (!name || !email) {
    return res.status(400).json({ error: 'Nombre y email son requeridos' });
  }

  // Verificar email duplicado
  const existingUser = users.find((u) => u.email === email);
  if (existingUser) {
    return res.status(409).json({ error: 'Email ya registrado' });
  }

  const newUser = {
    id: userId++,
    name,
    email,
    createdAt: new Date().toISOString(),
  };

  users.push(newUser);

  console.log(`✅ Usuario creado: ${newUser.name} (ID: ${newUser.id})`);
  res.status(201).json(newUser);
});

/**
 * Listar todos los usuarios
 * GET /api/users
 */
app.get('/users', (req, res) => {
  console.log(`📋 Listando ${users.length} usuarios`);
  res.json(users);
});

/**
 * Obtener usuario por ID
 * GET /users/:id
 */
app.get('/users/:id', (req, res) => {
  const user = users.find((u) => u.id === parseInt(req.params.id));

  if (!user) {
    return res.status(404).json({ error: 'Usuario no encontrado' });
  }

  res.json(user);
});

const PORT = process.env.PORT || 3001;

app.listen(PORT, () => {
  console.log(`🚀 Users Service corriendo en puerto ${PORT}`);
});