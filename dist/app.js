import express from 'express';
import userRoutes from './routes/userRoutes.js';
const app = express();
app.use(express.json());
// Routes
app.use('/api/users', userRoutes);
app.get('/', (req, res) => {
    res.send('Welcome to the MVC API');
});
export default app;
//# sourceMappingURL=app.js.map