import { Router } from 'express';
import { getAllUsers, createUserForm, createUser, editUserForm, updateUser, deleteUser } from '../controllers/userController.js';
import { isAuthenticated, authorize } from '../middleware/authMiddleware.js';

const router = Router();

// Read
router.get('/', isAuthenticated, authorize(['admin', 'petugas']), getAllUsers);

// Create
router.get('/create', isAuthenticated, authorize(['admin']), createUserForm);
router.post('/create', isAuthenticated, authorize(['admin']), createUser);

// Update
router.get('/edit/:id', isAuthenticated, authorize(['admin']), editUserForm);
router.post('/edit/:id', isAuthenticated, authorize(['admin']), updateUser);

// Delete
router.get('/delete/:id', isAuthenticated, authorize(['admin']), deleteUser);

export default router;
