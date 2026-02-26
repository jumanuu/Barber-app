import express from 'express';
import { 
  getAllFranchises, 
  getFranchiseById, 
  createFranchise, 
  updateFranchise, 
  deleteFranchise 
} from '../controllers/franchise.controller.js';
import { protect, authorize } from '../middleware/auth.middleware.js';

const router = express.Router();

router.get('/', getAllFranchises);
router.get('/:id', getFranchiseById);

router.post('/', protect, authorize('admin'), createFranchise);
router.put('/:id', protect, authorize('admin'), updateFranchise);
router.delete('/:id', protect, authorize('admin'), deleteFranchise);

export default router;
