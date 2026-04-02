import express from "express";
import { addRating } from "../controllers/ratingController.js";
import authUser from "../middlewares/authUser.js";
import { getDoctorReviews } from "../controllers/ratingController.js";

const ratingRouter = express.Router();

ratingRouter.post("/add", authUser, addRating);
ratingRouter.get("/doctor/:doctorId", getDoctorReviews);

export default ratingRouter;