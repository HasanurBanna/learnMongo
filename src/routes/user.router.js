import express from "express";
import { creatUser, deleteUser, findUser, readUser, readUserId, userInfoUpdat } from "../controller/user.controller.js";
const router = express.Router();

router.post("/create", creatUser);
router.get("/getUser", readUser);
router.get("createId/:id", readUserId);
router.get("/userfind", findUser);
router.patch("/update/:id", userInfoUpdat);
router.delete("/delete/:id", deleteUser);

export default router;