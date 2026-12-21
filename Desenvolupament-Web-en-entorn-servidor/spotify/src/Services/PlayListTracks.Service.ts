import { PlayListTracks } from "../interfaces/PlayListTracks/playListTracks";
import { PlayListTracksBD } from "../interfaces/PlayListTracks/playListTracksBD";
import { errorService } from "../interfaces/error/errorSrvice";
import { successService } from "../interfaces/error/success.Service";
import { deleteService } from "../interfaces/error/delete.Service";
import { isValidPlayListTrack } from "../validators/playListTracks.validator";
import { ConnectionPool, IResult } from "mssql";
import sql from "mssql";
import { getConnection } from "../config/database";
import { createSuccessService } from "../interfaces/error/CreateSuccess.Service";
import { getPlayListById } from "./playList.Service";
import { getTrackById } from "./track.Service";

export async function getAllPlayListTracks(): Promise<PlayListTracksBD[]> {
    const pool: ConnectionPool = await getConnection();
    const request: sql.Request = pool.request();
    const queryText: string = `SELECT * FROM PlayListTracks`;
    const result: IResult<PlayListTracksBD> = await request.query(queryText);
    return result.recordset;
}

export async function getPlayListTrackById(id: string): Promise<successService<PlayListTracksBD> | errorService> {
    const pool: ConnectionPool = await getConnection();
    const request: sql.Request = pool.request();
    const queryText: string = `SELECT * FROM PlayListTracks WHERE id = @id`;

    request.input("id", sql.UniqueIdentifier, id);
    const result: IResult<PlayListTracksBD> = await request.query(queryText);
    if (result.recordset.length === 0) {
        return { success: false, code: 404, message: "PlayList not found" };
    }
    return { success: true, code: 200, data: result.recordset[0] };
}

export async function getTracksByPlayListId(playListId: string): Promise<PlayListTracksBD[]> {
    const pool: ConnectionPool = await getConnection();
    const request: sql.Request = pool.request();
    const queryText: string = `SELECT * FROM PlaylistTracks WHERE playlist_id = @playListId`;

    request.input("playListId", sql.UniqueIdentifier, playListId);
    const result: IResult<PlayListTracksBD> = await request.query(queryText);
    return result.recordset;
}

export async function createPlayListTrack(playListTrack: PlayListTracks): Promise<createSuccessService | errorService> {
    if (!isValidPlayListTrack(playListTrack)) {
        return { success: false, code: 400, message: "Invalid data" };
    }

    const playList = await getPlayListById(playListTrack.playList);
    const track = await getTrackById(playListTrack.track);

    const pool: ConnectionPool = await getConnection();
    const request: sql.Request = pool.request();
    const queryText: string = `INSERT INTO PlaylistTracks (playlist_id, track_id) VALUES (@playlist_id, @track_id)`

    request.input("playlist_id", sql.UniqueIdentifier, playListTrack.playList);
    request.input("track_id", sql.UniqueIdentifier, playListTrack.track);
    const result: IResult<number> = await request.query(queryText);

    return { success: true, code: 201, data: result.rowsAffected[0] };
}

export async function deletePlayListTrack(id: string): Promise<deleteService | errorService> {
    const pool: ConnectionPool = await getConnection();
    const request: sql.Request = pool.request();
    request.input("id", sql.UniqueIdentifier, id);

    const result: IResult<number> = await request.query(
        `DELETE FROM PlaylistTracks WHERE id = @id`
    );

    if (result.rowsAffected[0] === 0) {
        return { success: false, code: 404, message: "PlayList track relation not found" };
    }

    return { success: true, code: 200 };
}

export async function deleteTrackFromPlaylist(playlistId: string, trackId: string): Promise<deleteService | errorService> {
    const pool: ConnectionPool = await getConnection();
    const request: sql.Request = pool.request();
    request.input("playlist_id", sql.UniqueIdentifier, playlistId);
    request.input("track_id", sql.UniqueIdentifier, trackId);

    const result: IResult<number> = await request.query(
        `DELETE FROM PlaylistTracks WHERE playlist_id = @playlist_id AND track_id = @track_id`
    );

    if (result.rowsAffected[0] === 0) {
        return { success: false, code: 404, message: "Track not found in playlist" };
    }

    return { success: true, code: 200 };
}
