import Worker from '../models/Worker.js';
import User from '../models/User.js';

export const getAllWorkers = async (req, res) => {
  try {
    const workers = await Worker.find()
      .populate('userId', 'name email phone')
      .populate('franchiseId', 'name address')
      .sort({ createdAt: -1 });
    res.json(workers);
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener trabajadores', error: error.message });
  }
};

export const getWorkersByFranchise = async (req, res) => {
  try {
    const { franchiseId } = req.params;
    const workers = await Worker.find({ franchiseId, isActive: true })
      .populate('userId', 'name');
    res.json(workers);
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener trabajadores', error: error.message });
  }
};

export const getWorkerById = async (req, res) => {
  try {
    const worker = await Worker.findById(req.params.id)
      .populate('userId', 'name email phone')
      .populate('franchiseId', 'name address');
    
    if (!worker) {
      return res.status(404).json({ message: 'Trabajador no encontrado' });
    }
    res.json(worker);
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener trabajador', error: error.message });
  }
};

export const createWorker = async (req, res) => {
  try {
    const { userId, franchiseId, specialties, schedule } = req.body;

    const existingWorker = await Worker.findOne({ userId });
    if (existingWorker) {
      return res.status(400).json({ message: 'El usuario ya es trabajador' });
    }

    const worker = new Worker({ userId, franchiseId, specialties, schedule });
    await worker.save();

    const populatedWorker = await Worker.findById(worker._id)
      .populate('userId', 'name email phone')
      .populate('franchiseId', 'name address');

    res.status(201).json(populatedWorker);
  } catch (error) {
    res.status(500).json({ message: 'Error al crear trabajador', error: error.message });
  }
};

export const updateWorker = async (req, res) => {
  try {
    const { specialties, schedule, isActive, franchiseId } = req.body;

    const worker = await Worker.findByIdAndUpdate(
      req.params.id,
      { specialties, schedule, isActive, franchiseId },
      { new: true, runValidators: true }
    ).populate('userId', 'name email phone').populate('franchiseId', 'name address');

    if (!worker) {
      return res.status(404).json({ message: 'Trabajador no encontrado' });
    }

    res.json(worker);
  } catch (error) {
    res.status(500).json({ message: 'Error al actualizar trabajador', error: error.message });
  }
};

export const deleteWorker = async (req, res) => {
  try {
    const worker = await Worker.findByIdAndDelete(req.params.id);
    if (!worker) {
      return res.status(404).json({ message: 'Trabajador no encontrado' });
    }
    res.json({ message: 'Trabajador eliminado correctamente' });
  } catch (error) {
    res.status(500).json({ message: 'Error al eliminar trabajador', error: error.message });
  }
};

export const updateMyProfile = async (req, res) => {
  try {
    const worker = await Worker.findOne({ userId: req.user.id });
    if (!worker) {
      return res.status(404).json({ message: 'Perfil de trabajador no encontrado' });
    }

    const { photo, studies, experience, specialties } = req.body;

    if (photo !== undefined) worker.photo = photo;
    if (studies !== undefined) worker.studies = studies;
    if (experience !== undefined) worker.experience = experience;
    if (specialties !== undefined) worker.specialties = specialties;

    await worker.save();

    const updatedWorker = await Worker.findById(worker._id)
      .populate('userId', 'name email phone')
      .populate('franchiseId', 'name address');

    res.json(updatedWorker);
  } catch (error) {
    res.status(500).json({ message: 'Error al actualizar perfil', error: error.message });
  }
};
