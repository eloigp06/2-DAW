import { Router } from "express";
import { getAllPlayListTracksController, getPlayListTrackByIdController, getTracksByPlayListController, getPostPlayListTrackController, getDeletePlayListTrackController, deleteTrackFromPlaylistController } from "../controllers/playListTracksController";

export const playListTracksRouter: Router = Router();

playListTracksRouter.get("/", getAllPlayListTracksController);
playListTracksRouter.get("/:id", getPlayListTrackByIdController);
playListTracksRouter.get("/playlist/:playListId", getTracksByPlayListController);
playListTracksRouter.delete("/playlist/:playListId/track/:trackId", deleteTrackFromPlaylistController);
playListTracksRouter.post("/", getPostPlayListTrackController);
playListTracksRouter.delete("/:id", getDeletePlayListTrackController);