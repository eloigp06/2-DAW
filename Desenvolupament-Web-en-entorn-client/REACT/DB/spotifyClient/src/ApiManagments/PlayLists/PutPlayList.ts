import { ENV } from "../../Config/env";

export async function PutPlayList(playListId: string, playList: { title: string; user: string }): Promise<boolean> {
    const response: Response = await fetch(
        `${ENV.API_BASE_URL}/playLists/${playListId}`,
        {
            method: "PUT",
            headers: {
                "Content-type": "application/json"
            },
            body: JSON.stringify(playList),
        }
    );
    return response.ok;
}
