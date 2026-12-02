import { ENV } from "../../Config/env";

export async function PostPlayListsTracks(newPlayListTrack: { playList: string; track: string }): Promise<void> {
    const response: Response = await fetch(
        `${ENV.API_BASE_URL}/playListTracks/`,{
            method: "POST",
            headers: {
                "Content-type": "application/json"
            },
            body: JSON.stringify(newPlayListTrack),
        }
    )
}