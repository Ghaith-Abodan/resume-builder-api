import express from "express";
import { registerUser,loginUser, getUserById, getUserResume } from "../controllers/userController.js";
import protect from "../middllewares/authMiddleware.js";

const userRouter=express.Router();

userRouter.post('/register',registerUser);
userRouter.post('/login',loginUser);
userRouter.get('/data',protect,getUserById);
userRouter.get('/resumes',protect,getUserResume);


export default userRouter;