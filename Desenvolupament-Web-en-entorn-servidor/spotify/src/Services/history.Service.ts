import { randomUUID } from "crypto";
import { errorService } from "../interfaces/error/errorSrvice";
import { successService } from "../interfaces/error/success.Service";
import { historyBD } from "../interfaces/history/historyBD";
import { historyes } from "../data/history/history";
import { History } from "../interfaces/history/history";
import { isValidHistory } from "../validators/history.validator";
import { createSuccessService } from "../interfaces/error/CreateSuccess.Service";
import sql, { ConnectionPool, IResult } from "mssql"
import { getConnection } from "../config/database";

export interface TrackHistorySum {
    id: string;
    title: string;
    artist: string;
    reproductions: number;
}

export async function getAllHistory(): Promise<historyBD[]> {
    const pool: ConnectionPool = await getConnection();
    const request: sql.Request = pool.request();
    const queryText: string = `Select * from History ORDER BY [date] DESC`;

    const result: IResult<historyBD> = await request.query(queryText);
    return result.recordset;
}

export async function getTrackHistorySum(): Promise<TrackHistorySum[]> {
    const pool: ConnectionPool = await getConnection();
    const request: sql.Request = pool.request();
    const queryText: string = `
        SELECT t.id, t.title, a.name AS artist, COUNT(h.id) AS reproductions
        FROM Track t
        INNER JOIN Artist a ON t.artist_id = a.id
        LEFT JOIN History h ON h.track_id = t.id
        GROUP BY t.id, t.title, a.name
        ORDER BY t.title`;

    const result: IResult<TrackHistorySum> = await request.query(queryText);
    return result.recordset;
}

export function getHistoryById(idHistory: string): historyBD | undefined {

    return historyes.find((h: historyBD) => { return h.id === idHistory });
}

export function createHistory(history: historyBD): successService<historyBD> | errorService {

    if (!isValidHistory(history)) {
        return { success: false, code: 400, message: "Invalid data" };
    }

    const uuid: string = randomUUID();

    const historyRecord: historyBD = {
        id: uuid,
        user: history.user.trim().replace(/\s+/g, " "),
        track: history.track.trim().replace(/\s+/g, " "),
        date: history.date
    };

    return { success: true, code: 201, data: historyRecord };
}

export async function addTrackUserHistory(historyTrack: History): Promise<createSuccessService | errorService> {

    if (!isValidHistory(historyTrack)) {
        return { success: false, code: 400, message: "Invalid data" };
    }
    const pool: ConnectionPool = await getConnection();
    const request: sql.Request = pool.request();

    const queryText: string = `INSERT INTO History(user_id,track_id) VALUES(@user_id, @track_id)`;


    request.input("user_id", sql.UniqueIdentifier, historyTrack.user);
    request.input("track_id", sql.UniqueIdentifier, historyTrack.track);

    const result: IResult<number> = await request.query(queryText);

    return { success: true, code: 201, data: result.rowsAffected[0] };
}

