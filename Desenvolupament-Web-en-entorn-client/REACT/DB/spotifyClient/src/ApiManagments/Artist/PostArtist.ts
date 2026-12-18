import { ENV } from "../../Config/env";
import type { ArtistCreate } from "./interfaces/Artist";

export async function PostArtist(newArtist: ArtistCreate): Promise<boolean> {
    const response: Response = await fetch(
        `${ENV.API_BASE_URL}/artists`,
        {
            method: "POST",
            headers: {
                "Content-type": "application/json"
            },
            body: JSON.stringify(newArtist),
        }
    );
    return response.ok;
}
