import { Router } from 'express';
import { getAllTransactions, createBorrowForm, processBorrow, processReturn } from '../controllers/transactionController.js';
import { isAuthenticated, authorize } from '../middleware/authMiddleware.js';

const router = Router();

router.get('/', isAuthenticated, authorize(['admin', 'petugas']), getAllTransactions);
router.get('/borrow', isAuthenticated, authorize(['admin', 'petugas']), createBorrowForm);
router.post('/borrow', isAuthenticated, authorize(['admin', 'petugas']), processBorrow);
router.get('/return/:id', isAuthenticated, authorize(['admin', 'petugas']), processReturn);

export default router;
