import { ENV } from "../../Config/env";

export async function DeletePlayList(playListId: string): Promise<boolean> {
    const response: Response = await fetch(
        `${ENV.API_BASE_URL}/playLists/${playListId}`,
        {
            method: "DELETE",
        }
    );
    return response.ok;
}
