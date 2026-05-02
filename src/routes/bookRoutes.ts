import { Router } from 'express';
import { getAllBooks, createBookForm, createBook, editBookForm, updateBook, deleteBook } from '../controllers/bookController.js';
import { isAuthenticated, authorize } from '../middleware/authMiddleware.js';
import { upload } from '../config/multer.js';

const router = Router();

// Everyone logged in can see books
router.get('/', isAuthenticated, getAllBooks);

// Only Admin and Petugas can manage books
router.get('/create', isAuthenticated, authorize(['admin', 'petugas']), createBookForm);
router.post('/create', isAuthenticated, authorize(['admin', 'petugas']), upload.single('image'), createBook);

router.get('/edit/:id', isAuthenticated, authorize(['admin', 'petugas']), editBookForm);
router.post('/edit/:id', isAuthenticated, authorize(['admin', 'petugas']), upload.single('image'), updateBook);

router.get('/delete/:id', isAuthenticated, authorize(['admin', 'petugas']), deleteBook);

export default router;
