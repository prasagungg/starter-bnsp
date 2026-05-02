import { users } from '../models/userModel.js';
export const getAllUsers = (req, res) => {
    res.json(users);
};
export const getUserById = (req, res) => {
    const { id } = req.params;
    if (typeof id !== 'string') {
        res.status(400).json({ message: 'Invalid ID' });
        return;
    }
    const userId = parseInt(id);
    const user = users.find(u => u.id === userId);
    if (user) {
        res.json(user);
    }
    else {
        res.status(404).json({ message: 'User not found' });
    }
};
//# sourceMappingURL=userController.js.map