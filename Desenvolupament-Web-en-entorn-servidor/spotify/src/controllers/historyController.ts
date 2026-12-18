import { errorService } from "../interfaces/error/errorSrvice";
import { historyBD } from "../interfaces/history/historyBD";
import { createHistory, getAllHistory, getHistoryById, getTrackHistorySum } from "../Services/history.Service";
import type { TrackHistorySum } from "../Services/history.Service";
import { Request, Response } from "express";
import { successService } from "../interfaces/error/success.Service";
import { historyes } from "../data/history/history";

export async function getAllHistoryController(_req: Request, res: Response): Promise<Response> {

    const historyes: historyBD[] = await getAllHistory();

    return res.status(200).json(historyes);
}

export async function getTrackHistorySumController(_req: Request, res: Response): Promise<Response> {
    const trackHistory: TrackHistorySum[] = await getTrackHistorySum();
    return res.status(200).json(trackHistory);
}

export function getHistoryByIdController(req: Request, res: Response): Response {
    const findsHistory: historyBD | undefined = getHistoryById(req.params.id as string);
    if (!findsHistory) {
        return res.status(404).json({ message: "History not found" })
    }
    return res.status(200).json(findsHistory);
}

export function getPostHistoryController(req: Request, res: Response): Response {
    const result: successService<historyBD> | errorService = createHistory(req.body);

    if (!result.success) {
        const errorResult = result as errorService;
        return res.status(result.code).json({ message: errorResult.message })
    }
    historyes.push((result as successService<historyBD>).data);
    return res.status(result.code).json(result);
}