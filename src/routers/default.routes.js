import express from "express";
import * as wineController from "../controllers/wine.controller.js"

const router = express.Router();

// GET all
router.get("/wines", wineController.getAllWines);
// GET by id
router.get("/wines/:id", wineController.getWineById);
// POST wine
router.post("/wines", wineController.createWine);

export default router;