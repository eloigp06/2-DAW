import { Router } from "express";
import { getAllHistoryController, getHistoryByIdController, getPostHistoryController } from "../controllers/historyController";

export const historyRouter: Router = Router();

historyRouter.get("/", getAllHistoryController);
historyRouter.get("/:id", getHistoryByIdController);
historyRouter.post("/", getPostHistoryController);
