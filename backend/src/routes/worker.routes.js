import express from 'express';
import { 
  getAllWorkers, 
  getWorkersByFranchise, 
  getWorkerById, 
  createWorker, 
  updateWorker, 
  deleteWorker,
  updateMyProfile
} from '../controllers/worker.controller.js';
import { protect, authorize } from '../middleware/auth.middleware.js';

const router = express.Router();

router.get('/', protect, getAllWorkers);
router.get('/franchise/:franchiseId', getWorkersByFranchise);
router.get('/:id', protect, getWorkerById);

router.put('/me', protect, updateMyProfile);

router.post('/', protect, authorize('admin'), createWorker);
router.put('/:id', protect, authorize('admin'), updateWorker);
router.delete('/:id', protect, authorize('admin'), deleteWorker);

export default router;
