import { Request, Response } from "express";
import { PlayListTracksBD } from "../interfaces/PlayListTracks/playListTracksBD";
import { errorService } from "../interfaces/error/errorSrvice";
import { createPlayListTrack, deletePlayListTrack, deleteTrackFromPlaylist, getAllPlayListTracks, getPlayListTrackById, getTracksByPlayListId } from "../Services/PlayListTracks.Service";
import { successService } from "../interfaces/error/success.Service";
import { deleteService } from "../interfaces/error/delete.Service";
import { createSuccessService } from "../interfaces/error/CreateSuccess.Service";

export async function getAllPlayListTracksController(_req: Request, res: Response): Promise<Response> {
  const playListTracks: PlayListTracksBD[] = await getAllPlayListTracks();
  return res.status(200).json(playListTracks);
}

export async function getPlayListTrackByIdController(req: Request, res: Response): Promise<Response> {
  const relation: successService<PlayListTracksBD> | errorService = await getPlayListTrackById(req.params.id as string);
  if (!relation) {
    return res.status(404).json({ message: "PlayList track relation not found" });
  }
  return res.status(200).json(relation);
}

export async function getTracksByPlayListController(req: Request, res: Response): Promise<Response> {
  const relation: PlayListTracksBD[] = await getTracksByPlayListId(req.params.playListId as string);
  return res.status(200).json(relation);
}

export async function getPostPlayListTrackController(req: Request, res: Response): Promise<Response> {
  const result: createSuccessService | errorService = await createPlayListTrack(req.body);

  if (!result.success) {
    const errorResult = result as errorService;
    return res.status(result.code).json({ message: errorResult.message });
  }

  return res.status(result.code).json(result);
}

export async function getDeletePlayListTrackController(req: Request, res: Response): Promise<Response> {
  const result: deleteService | errorService = await deletePlayListTrack(req.params.id as string);

  if (!result.success) {
    const errorResult = result as errorService;
    return res.status(result.code).json({ message: errorResult.message });
  }

  return res.status(result.code).json(result);
}

export async function deleteTrackFromPlaylistController(req: Request, res: Response): Promise<Response> {
  const result: deleteService | errorService = await deleteTrackFromPlaylist(
    req.params.playListId as string,
    req.params.trackId as string,
  );

  if (!result.success) {
    const errorResult = result as errorService;
    return res.status(result.code).json({ message: errorResult.message });
  }

  return res.status(result.code).json(result);
}