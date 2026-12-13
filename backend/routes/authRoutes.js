import express from 'express';
import { completeProfile, getUser, getUsers, loginUSer, registerAdmin, registerUser, updateProfile, verifyOtp } from '../controllers/auth.controller.js';
// import { authenticateToken, authorizeRoles } from '../middleware/authMiddleware.js';
import { authenticateToken, authorizeRoles } from '../middleware/authMiddleware.js';

const authRoutes = express.Router();

authRoutes.post('/register' , registerUser);
authRoutes.post("/verify-otp", verifyOtp);
authRoutes.post("/complete-profile", completeProfile);

authRoutes.post("/login", loginUSer);
authRoutes.post("/register-admin", registerAdmin);

// protected routes
authRoutes.get("/me", authenticateToken, getUser);
authRoutes.put("/update-profile", authenticateToken, updateProfile);

authRoutes.get("/users", authenticateToken, authorizeRoles("admin"), getUsers);

export default authRoutes;