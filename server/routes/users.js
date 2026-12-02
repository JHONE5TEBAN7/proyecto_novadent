import express from 'express';
import db from '../db.js';
import verifyToken from '../middlewares/auth.js';

const router = express.Router();
const userSelect = {
  id: true,
  name: true,
  email: true,
  role: true,
  createdAt: true
};

router.get('/', verifyToken, async (_req, res) => {
  try {
    const users = await db.user.findMany({
      orderBy: { createdAt: 'asc' },
      select: userSelect
    });
    res.json(users);
  } catch (error) {
    console.error('Error al obtener usuarios:', error);
    res.status(500).json({ message: 'Error al obtener usuarios' });
  }
});

router.put('/:id/role', verifyToken, async (req, res) => {
  try {
    const users = await db.user.update({
      where: { id: Number(req.params.id) },
      data: {role: req.body.role},
      select: userSelect
    });
    res.json(users);    
  } catch (error) {
    console.error('Error al actualizar usuario:', error);
    res.status(500).json({ message: 'Error al actualizar usuario' });   
  }
});

export default router;   
