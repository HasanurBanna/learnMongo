import express from "express";
import { creatUser, deleteUser, readUser, readUserId, userInfoUpdat } from "../controller/user.controller.js";
const router = express.Router();

router.post("/create", creatUser);
router.get("/", readUser);
router.get("/:id", readUserId);
router.patch("/update/:id", userInfoUpdat);
router.delete("/delete/:id", deleteUser);

export default router;