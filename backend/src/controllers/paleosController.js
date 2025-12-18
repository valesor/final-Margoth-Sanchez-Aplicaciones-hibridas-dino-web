import Paleontologist from "../models/Paleontologist.js";
import Joi from "joi";

const schema = Joi.object({
  name: Joi.string().required(),
  country: Joi.string().allow(""),
  specialty: Joi.string().allow(""),
});

// Crear
export const createPaleo = async (req, res) => {
  const { error } = schema.validate(req.body);
  if (error) return res.status(400).json({ message: error.details[0].message });

  try {
    const paleo = new Paleontologist(req.body);
    await paleo.save();
    return res.status(201).json(paleo);
  } catch (err) {
    return res.status(500).json({ message: "Error del servidor" });
  }
};

// Lista Paleontólogos
export const listPaleos = async (req, res) => {
  try {
    const paleos = await Paleontologist.find();
    return res.json(paleos);
  } catch (err) {
    return res.status(500).json({ message: "Error del servidor" });
  }
};

// Obtener Paleontólogo por ID
export const getPaleo = async (req, res) => {
  try {
    const paleo = await Paleontologist.findById(req.params.id);
    if (!paleo) return res.status(404).json({ message: "No encontrado" });
    return res.json(paleo);
  } catch (err) {
    // si el id no es válido, tira 400
    return res.status(400).json({ message: "ID inválido" });
  }
};

// Editar Paleontólogo
export const updatePaleo = async (req, res) => {
  const { error } = schema.validate(req.body);
  if (error) return res.status(400).json({ message: error.details[0].message });

  try {
    const paleo = await Paleontologist.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    if (!paleo) return res.status(404).json({ message: "No encontrado" });
    return res.json(paleo);
  } catch (err) {
    return res.status(400).json({ message: "ID inválido" });
  }
};

// Eliminar Paleontólogo
export const deletePaleo = async (req, res) => {
  try {
    const paleo = await Paleontologist.findByIdAndDelete(req.params.id);

    if (!paleo) {
      return res.status(404).json({ message: "Paleontólogo no encontrado" });
    }

    return res.json({ message: "Paleontólogo eliminado" });
  } catch (err) {
    return res.status(400).json({ message: "ID inválido" });
  }
};
