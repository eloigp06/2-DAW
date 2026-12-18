import { Router } from "express";
import { getAllHistoryController, getHistoryByIdController, getPostHistoryController, getTrackHistorySumController } from "../controllers/historyController";

export const historyRouter: Router = Router();

historyRouter.get("/", getAllHistoryController);
historyRouter.get("/tracks", getTrackHistorySumController);
historyRouter.get("/:id", getHistoryByIdController);
historyRouter.post("/", getPostHistoryController);
