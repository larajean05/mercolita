import express, { Router } from "express";
import {getAllbyid,} from "../controllers/userControllers.js";

const router = express.Router();

router.get("/user/id", getAllbyid);

export default Router;