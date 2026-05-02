import { Router } from 'express';
import { getAllMembers, createMemberForm, createMember, editMemberForm, updateMember, deleteMember } from '../controllers/memberController.js';
import { isAuthenticated, authorize } from '../middleware/authMiddleware.js';

const router = Router();

router.get('/', isAuthenticated, authorize(['admin', 'petugas']), getAllMembers);
router.get('/create', isAuthenticated, authorize(['admin', 'petugas']), createMemberForm);
router.post('/create', isAuthenticated, authorize(['admin', 'petugas']), createMember);
router.get('/edit/:id', isAuthenticated, authorize(['admin', 'petugas']), editMemberForm);
router.post('/edit/:id', isAuthenticated, authorize(['admin', 'petugas']), updateMember);
router.get('/delete/:id', isAuthenticated, authorize(['admin', 'petugas']), deleteMember);

export default router;
