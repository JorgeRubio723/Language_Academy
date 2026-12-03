require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static(__dirname));

const PORT = process.env.PORT || 3000;
const URI = process.env.MONGODB_URI;

if (!URI) {
  console.error('Falta MONGODB_URI en el archivo .env');
  process.exit(1);
}

mongoose.connect(URI)
  .then(() => console.log('Conectado a Proyecto_finalSUB2 en MongoDB Atlas'))
  .catch((err) => console.error('Error conectando a MongoDB:', err));

const usuarioSchema = new mongoose.Schema({
  nombre: { type: String, required: true },
  correo: { type: String, required: true, unique: true },
  claveCifrada: { type: String, required: true },
  xp: { type: Number, default: 0 },
  nivel: { type: Number, default: 1 },
  completadas: { type: [String], default: [] }
}, { collection: 'usuarios' });

const progresoSchema = new mongoose.Schema({
  usuarioId: { type: mongoose.Schema.Types.ObjectId, ref: 'Usuario', required: true },
  correo: String,
  xp: { type: Number, default: 0 },
  nivel: { type: Number, default: 1 },
  completadas: { type: [String], default: [] },
  actualizadoEn: { type: Date, default: Date.now }
}, { collection: 'Progreso' });

const Usuario = mongoose.model('Usuario', usuarioSchema);
const Progreso = mongoose.model('Progreso', progresoSchema);

app.post('/api/registro', async (req, res) => {
  try {
    const correo = String(req.body.correo || '').trim().toLowerCase();
    const nombre = String(req.body.nombre || '').trim();
    const claveCifrada = String(req.body.claveCifrada || '');

    if (!nombre || !correo || !claveCifrada) {
      return res.status(400).json({ error: 'Faltan datos obligatorios.' });
    }

    const existe = await Usuario.findOne({ correo });
    if (existe) return res.status(400).json({ error: 'Ese correo ya está registrado.' });

    const nuevo = await Usuario.create({ nombre, correo, claveCifrada });

    await Progreso.create({
      usuarioId: nuevo._id,
      correo: nuevo.correo,
      xp: 0,
      nivel: 1,
      completadas: []
    });

    res.status(201).json({
      id: nuevo._id,
      nombre: nuevo.nombre,
      correo: nuevo.correo,
      xp: nuevo.xp,
      nivel: nuevo.nivel,
      completadas: nuevo.completadas
    });
  } catch {
    res.status(500).json({ error: 'No se pudo registrar el usuario.' });
  }
});

app.post('/api/login', async (req, res) => {
  const correo = String(req.body.correo || '').trim().toLowerCase();
  const claveCifrada = String(req.body.claveCifrada || '');

  const user = await Usuario.findOne({ correo, claveCifrada });
  if (!user) return res.status(401).json({ error: 'Correo o contraseña incorrectos.' });

  res.json({
    id: user._id,
    nombre: user.nombre,
    correo: user.correo,
    xp: user.xp,
    nivel: user.nivel,
    completadas: user.completadas
  });
});

app.put('/api/progreso', async (req, res) => {
  const { id, xp, nivel, completadas } = req.body;
  const actualizado = await Usuario.findByIdAndUpdate(
    id,
    { xp, nivel, completadas },
    { new: true }
  );
  if (!actualizado) return res.status(404).json({ error: 'Usuario no encontrado.' });

  await Progreso.findOneAndUpdate(
    { usuarioId: actualizado._id },
    { xp, nivel, completadas, actualizadoEn: new Date() },
    { upsert: true }
  );

  res.json({ xp: actualizado.xp, nivel: actualizado.nivel, completadas: actualizado.completadas });
});

app.listen(PORT, () => console.log(`Servidor corriendo en http://localhost:${PORT}`));
