import { ENV } from "../../Config/env";

export async function DeletePlayListTrack(playlistId: string, trackId: string): Promise<boolean> {
    const response: Response = await fetch(
        `${ENV.API_BASE_URL}/playListTracks/playlist/${playlistId}/track/${trackId}`,
        {
            method: "DELETE",
        }
    );
    return response.ok;
}
