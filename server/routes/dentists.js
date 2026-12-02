import express from 'express';
import db from '../db.js';
import bcrypt from 'bcrypt';
import verifyToken from '../middlewares/auth.js';

const router = express.Router();

function requireAdmin(req, res, next) {
  const role = String(req.user?.role ?? '').trim().toLowerCase();

  if (!['admin', 'administrador'].includes(role)) {
    return res.status(403).json({
      message: 'Solo un administrador puede realizar esta acción'
    });
  }

  return next();
}

router.get('/', verifyToken, async (_req, res) => {
  try {
    const dentists = await db.dentist.findMany({ orderBy: { createdAt: 'desc' } });
    res.json(dentists);
  } catch (error) {
    console.error('Error al obtener odontólogos:', error);
    res.status(500).json({ message: 'Error al obtener odontólogos' });
  }
});

router.post('/', verifyToken, requireAdmin, async (req, res) => {
  try {
    const { name, specialty, phone, email, password } = req.body;

    if (!name || !specialty || !phone || !email || !password) {
      return res.status(400).json({
        message: 'Nombre, especialidad, teléfono, correo y contraseña son obligatorios'
      });
    }

    if (password.length < 8) {
      return res.status(400).json({
        message: 'La contraseña temporal debe tener al menos 8 caracteres'
      });
    }

    const normalizedEmail = email.trim().toLowerCase();
    const passwordHash = await bcrypt.hash(password, 10);

    const dentist = await db.$transaction(async (tx) => {
      const createdDentist = await tx.dentist.create({
        data: {
          name: name.trim(),
          specialty,
          phone,
          email: normalizedEmail,
          active: true
        }
      });

      await tx.user.create({
        data: {
          name: name.trim(),
          email: normalizedEmail,
          phone,
          role: 'doctor',
          passwordHash,
          dentistId: createdDentist.id
        }
      });

      return createdDentist;
    });

    res.status(201).json(dentist);
  } catch (error) {
    if (error.code === 'P2002') {
      return res.status(409).json({
        message: 'Ya existe una cuenta o un odontólogo registrado con ese correo'
      });
    }

    console.error('Error al crear odontólogo y cuenta:', error);
    res.status(500).json({ message: 'Error al crear odontólogo' });
  }
});

router.put('/:id', verifyToken, async (req, res) => {
  try {
    const dentistId = Number(req.params.id);
    if (!Number.isInteger(dentistId) || dentistId <= 0) {
      return res.status(400).json({ message: 'El identificador del odontólogo no es válido' });
    }

    const { name, specialty, phone, email, active } = req.body;
    const dentist = await db.dentist.update({
      where: { id: dentistId },
      data: { name, specialty, phone, email, active }
    });
    res.json(dentist);
  } catch (error) {
    console.error('Error al actualizar odontólogo:', error);
    res.status(500).json({ message: 'Error al actualizar odontólogo' });
  }
});

router.delete('/:id', verifyToken, async (req, res) => {
  try {
    const dentistId = Number(req.params.id);
    if (!Number.isInteger(dentistId) || dentistId <= 0) {
      return res.status(400).json({ message: 'El identificador del odontólogo no es válido' });
    }

    await db.dentist.delete({ where: { id: dentistId } });
    res.status(204).end();
  } catch (error) {
    console.error('Error al eliminar odontólogo:', error);
    res.status(500).json({ message: 'Error al eliminar odontólogo' });
  }
});

export default router;
