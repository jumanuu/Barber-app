import express from 'express';
import { 
  getAllAppointments,
  getAppointmentsByUser,
  getAppointmentsByWorker,
  getAppointmentsByFranchise,
  createAppointment,
  updateAppointment,
  deleteAppointment,
  getAvailableSlots
} from '../controllers/appointment.controller.js';
import { protect, authorize } from '../middleware/auth.middleware.js';

const router = express.Router();

router.get('/slots', getAvailableSlots);

router.get('/user/:userId', protect, getAppointmentsByUser);
router.get('/worker/:workerId', protect, getAppointmentsByWorker);
router.get('/franchise/:franchiseId', protect, authorize('admin'), getAppointmentsByFranchise);

router.get('/', protect, authorize('admin'), getAllAppointments);
router.post('/', protect, createAppointment);
router.put('/:id', protect, updateAppointment);
router.delete('/:id', protect, authorize('admin', 'client'), deleteAppointment);

export default router;
