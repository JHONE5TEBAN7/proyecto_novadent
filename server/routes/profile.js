import express from "express";
import db from "../db.js";
import verifyToken from "../middlewares/auth.js";

const router = express.Router();

const profileSelect = {
  id: true,
  name: true,
  phone: true,
  email: true,
  createdAt: true,
};

router.get("/", verifyToken, async (req, res) => {
  try {
    const userId = req.user.id;
    const profile = await db.user.findUnique({
      where: { id: userId },
      select: profileSelect,
    });

    if (!profile) {
      return res.status(404).json({ message: "Perfil no encontrado" });
    }

    res.json(profile);
  } catch (error) {
    console.error("Error al obtener perfil:", error);
    res.status(500).json({ message: "Error al obtener perfil" });
  }
});

router.put("/", verifyToken, async (req, res) => {
  try {
    const userId = req.user.id;
    const { name, phone, email } = req.body;

    if (!name || !phone || !email) {
      return res.status(400).json({ message: "Nombre, teléfono y correo son obligatorios" });
    }

    const updatedProfile = await db.user.update({
      where: { id: userId },
      data: { name, phone, email },
      select: profileSelect,
    });

    res.json(updatedProfile);
  } catch (error) {
    console.error("Error al actualizar perfil:", error);
    res.status(500).json({ message: "Error al actualizar perfil" });
  }
});

export default router;