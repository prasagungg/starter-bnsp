# Starter BNSP - Node.js Express TypeORM MySQL EJS

## Prerequisites
- Node.js installed
- MySQL Server running

## Setup
1. Clone the repository.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a database in MySQL:
   ```sql
   CREATE DATABASE starter_bnsp;
   ```
4. Configure your database credentials in the `.env` file:
   ```env
   DB_HOST=localhost
   DB_PORT=3306
   DB_USER=root
   DB_PASSWORD=your_password
   DB_NAME=starter_bnsp
   ```

## Running the Application
### Development Mode
```bash
npm run dev
```
The server will start at http://localhost:3000

### Production Mode
1. Build the project:
   ```bash
   npm run build
   ```
2. Start the server:
   ```bash
   npm start
   ```

## Project Structure
- `src/config/database.ts`: TypeORM connection configuration.
- `src/models/userModel.ts`: User entity definition.
- `src/controllers/userController.ts`: Business logic and view rendering.
- `src/views/users/`: EJS templates for the user interface.
- `.env`: Environmental variables.
