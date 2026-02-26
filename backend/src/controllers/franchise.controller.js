import Franchise from '../models/Franchise.js';

export const getAllFranchises = async (req, res) => {
  try {
    const franchises = await Franchise.find({ isActive: true }).sort({ name: 1 });
    res.json(franchises);
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener franquicias', error: error.message });
  }
};

export const getFranchiseById = async (req, res) => {
  try {
    const franchise = await Franchise.findById(req.params.id);
    if (!franchise) {
      return res.status(404).json({ message: 'Franquicia no encontrada' });
    }
    res.json(franchise);
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener franquicia', error: error.message });
  }
};

export const createFranchise = async (req, res) => {
  try {
    const { name, address, location, openingHours, phone } = req.body;

    const franchise = new Franchise({ name, address, location, openingHours, phone });
    await franchise.save();

    res.status(201).json(franchise);
  } catch (error) {
    res.status(500).json({ message: 'Error al crear franquicia', error: error.message });
  }
};

export const updateFranchise = async (req, res) => {
  try {
    const { name, address, location, openingHours, phone, isActive } = req.body;

    const franchise = await Franchise.findByIdAndUpdate(
      req.params.id,
      { name, address, location, openingHours, phone, isActive },
      { new: true, runValidators: true }
    );

    if (!franchise) {
      return res.status(404).json({ message: 'Franquicia no encontrada' });
    }

    res.json(franchise);
  } catch (error) {
    res.status(500).json({ message: 'Error al actualizar franquicia', error: error.message });
  }
};

export const deleteFranchise = async (req, res) => {
  try {
    const franchise = await Franchise.findByIdAndUpdate(
      req.params.id,
      { isActive: false },
      { new: true }
    );

    if (!franchise) {
      return res.status(404).json({ message: 'Franquicia no encontrada' });
    }

    res.json({ message: 'Franquicia eliminada correctamente' });
  } catch (error) {
    res.status(500).json({ message: 'Error al eliminar franquicia', error: error.message });
  }
};
