import Appointment from '../models/Appointment.js';

export const getAllAppointments = async (req, res) => {
  try {
    const appointments = await Appointment.find()
      .populate('userId', 'name phone email')
      .populate('workerId')
      .populate('franchiseId', 'name address')
      .sort({ date: -1, time: -1 });
    res.json(appointments);
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener citas', error: error.message });
  }
};

export const getAppointmentsByUser = async (req, res) => {
  try {
    const appointments = await Appointment.find({ userId: req.params.userId })
      .populate('workerId')
      .populate('franchiseId', 'name address')
      .sort({ date: -1, time: -1 });
    res.json(appointments);
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener citas', error: error.message });
  }
};

export const getAppointmentsByWorker = async (req, res) => {
  try {
    const { workerId } = req.params;
    const { date } = req.query;

    const query = { workerId };
    if (date) {
      const startDate = new Date(date);
      startDate.setHours(0, 0, 0, 0);
      const endDate = new Date(date);
      endDate.setHours(23, 59, 59, 999);
      query.date = { $gte: startDate, $lte: endDate };
    }

    const appointments = await Appointment.find(query)
      .populate('userId', 'name phone')
      .sort({ time: 1 });
    res.json(appointments);
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener citas', error: error.message });
  }
};

export const getAppointmentsByFranchise = async (req, res) => {
  try {
    const { franchiseId } = req.params;
    const { date } = req.query;

    const query = { franchiseId };
    if (date) {
      const startDate = new Date(date);
      startDate.setHours(0, 0, 0, 0);
      const endDate = new Date(date);
      endDate.setHours(23, 59, 59, 999);
      query.date = { $gte: startDate, $lte: endDate };
    }

    const appointments = await Appointment.find(query)
      .populate('userId', 'name phone')
      .populate('workerId')
      .sort({ date: -1, time: -1 });
    res.json(appointments);
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener citas', error: error.message });
  }
};

export const createAppointment = async (req, res) => {
  try {
    const { workerId, franchiseId, date, time, service, notes } = req.body;
    const userId = req.user.id;

    const timeParts = time.split(':');
    const bookedHour = parseInt(timeParts[0]);
    const bookedMinute = parseInt(timeParts[1]);

    const blockedSlots = [];
    for (let i = 0; i < 3; i++) {
      let blockHour = bookedHour;
      let blockMinute = bookedMinute + (i * 30);
      
      if (blockMinute >= 60) {
        blockHour += Math.floor(blockMinute / 60);
        blockMinute = blockMinute % 60;
      }
      
      if (blockHour < 21) {
        blockedSlots.push(`${blockHour.toString().padStart(2, '0')}:${blockMinute.toString().padStart(2, '0')}`);
      }
    }

    const existingAppointments = await Appointment.findOne({
      workerId,
      date: new Date(date),
      time: { $in: blockedSlots },
      status: { $in: ['pending', 'confirmed'] }
    });

    if (existingAppointments) {
      return res.status(400).json({ message: 'Ya existe una cita en este horario o en la siguiente hora' });
    }

    const appointment = new Appointment({
      userId,
      workerId,
      franchiseId,
      date,
      time,
      service,
      notes
    });

    await appointment.save();

    const populatedAppointment = await Appointment.findById(appointment._id)
      .populate('userId', 'name phone')
      .populate('workerId')
      .populate('franchiseId', 'name address');

    res.status(201).json(populatedAppointment);
  } catch (error) {
    res.status(500).json({ message: 'Error al crear cita', error: error.message });
  }
};

export const updateAppointment = async (req, res) => {
  try {
    const { status, date, time, service, notes } = req.body;

    const appointment = await Appointment.findByIdAndUpdate(
      req.params.id,
      { status, date, time, service, notes },
      { new: true, runValidators: true }
    )
      .populate('userId', 'name phone')
      .populate('workerId')
      .populate('franchiseId', 'name address');

    if (!appointment) {
      return res.status(404).json({ message: 'Cita no encontrada' });
    }

    res.json(appointment);
  } catch (error) {
    res.status(500).json({ message: 'Error al actualizar cita', error: error.message });
  }
};

export const deleteAppointment = async (req, res) => {
  try {
    const appointment = await Appointment.findByIdAndDelete(req.params.id);
    if (!appointment) {
      return res.status(404).json({ message: 'Cita no encontrada' });
    }
    res.json({ message: 'Cita eliminada correctamente' });
  } catch (error) {
    res.status(500).json({ message: 'Error al eliminar cita', error: error.message });
  }
};

export const getAvailableSlots = async (req, res) => {
  try {
    const { workerId, date } = req.query;

    const startDate = new Date(date);
    startDate.setHours(0, 0, 0, 0);
    const endDate = new Date(date);
    endDate.setHours(23, 59, 59, 999);

    const appointments = await Appointment.find({
      workerId,
      date: { $gte: startDate, $lte: endDate },
      status: { $in: ['pending', 'confirmed'] }
    }).select('time');

    const bookedSlots = appointments.map(a => a.time);

    const allSlots = [];
    for (let hour = 9; hour <= 20; hour++) {
      allSlots.push(`${hour.toString().padStart(2, '0')}:00`);
      allSlots.push(`${hour.toString().padStart(2, '0')}:30`);
    }

    const blockedSlots = new Set();
    
    for (const bookedSlot of bookedSlots) {
      const timeParts = bookedSlot.split(':');
      let blockHour = parseInt(timeParts[0]);
      let blockMinute = parseInt(timeParts[1]);
      
      for (let i = 0; i < 3; i++) {
        if (blockHour < 21) {
          blockedSlots.add(`${blockHour.toString().padStart(2, '0')}:${blockMinute.toString().padStart(2, '0')}`);
        }
        blockMinute += 30;
        if (blockMinute >= 60) {
          blockHour += 1;
          blockMinute = blockMinute % 60;
        }
      }
    }

    const availableSlots = allSlots.filter(slot => !blockedSlots.has(slot));

    res.json(availableSlots);
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener horarios disponibles', error: error.message });
  }
};
