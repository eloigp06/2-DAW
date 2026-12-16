import { ENV } from "../../Config/env";

export async function PostPlayList(newPlayList: { title: string; user: string }): Promise<boolean> {
    const response: Response = await fetch(
        `${ENV.API_BASE_URL}/playLists/`,
        {
            method: "POST",
            headers: {
                "Content-type": "application/json"
            },
            body: JSON.stringify(newPlayList),
        }
    );
    return response.ok;
}
