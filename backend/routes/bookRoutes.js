import express from 'express';
import {authenticateToken, authorizeRoles} from '../middleware/authMiddleware.js';
import { applyFine, clearFine, getFineSettings, getIssues, getStudentIssues, isssueManualBooks, returnBook, updateFineSettings } from '../controllers/bookController.js';



const bookRouter = express.Router();
bookRouter.get('/fine-settings' , authenticateToken, getFineSettings);
bookRouter.get('/issues/student' , authenticateToken, authorizeRoles("user") , getStudentIssues);

//admin
bookRouter.get('/issues' , authenticateToken, authorizeRoles("admin") , getIssues);
bookRouter.post('/issue-manual' , authenticateToken, authorizeRoles("admin") , isssueManualBooks);

bookRouter.put("/issues/:id/return" , authenticateToken , authorizeRoles("admin"), returnBook);
bookRouter.put("/issues/:id/fine" , authenticateToken, authorizeRoles("admin"), applyFine);

// clearFinebookRouter.put("/fine-settings" , authenticateToken , authorizeRoles("admin") , updateFineSettings);
bookRouter.put("/fine-settings", authenticateToken, authorizeRoles("admin"), updateFineSettings);

bookRouter.put("/issues/:id/clear-fine",authenticateToken,authorizeRoles("admin"),clearFine);

export default bookRouter;