import user from "../models/user.js";
import jwt from 'jsonwebtoken';

//to authentic JWT Token
export const authenticateToken = async (req , res ,next) => {
    try {
        const authHeader = req.headers.authorization;
        const token =authHeader && authHeader.split(" ")[1];

        if (!token) {
            return res.status(401).json({
                message: "No token provided, authorization denied"
            })
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        const User = await user.findById(decoded.id).select("-password");

        if(!User) {
            return res.status(401).json({
                message: "Token is not valid or user no longer exists"
            });

        }
        req.user = User;
        next();
    }
    catch (error) {
        console.error("JWT Auth error:" ,error);
        return res.status(401).json({
            message: "Token is not valid"
        });
    }
}

// middleware to authorize specific roles
export const authorizeRoles = (...roles) => {
    return (req, res, next) => {

        console.log("Logged-in email:", req.user?.email);
        console.log("Logged-in role:", req.user?.role);
        console.log("Allowed roles:", roles);

        if(!req.user || !roles.includes(req.user.role)) {
            return res.status(403).json({
                message: "Access Forbidden"
            });
        }
        next() ;
    }
}