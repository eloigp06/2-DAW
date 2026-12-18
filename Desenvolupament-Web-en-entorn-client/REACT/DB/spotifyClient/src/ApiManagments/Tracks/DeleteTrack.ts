import { ENV } from "../../Config/env";

export async function DeleteTrack(trackId: string): Promise<boolean> {
    const response: Response = await fetch(
        `${ENV.API_BASE_URL}/tracks/${trackId}`,
        {
            method: "DELETE",
        }
    );
    return response.ok;
}
