import { ENV } from "../../Config/env";
import type { ArtistCreate } from "./interfaces/Artist";

export async function PutArtist(artist: ArtistCreate, id: string): Promise<boolean> {
    const response: Response = await fetch(
        `${ENV.API_BASE_URL}/artists/${id}`,
        {
            method: "PUT",
            headers: {
                "Content-type": "application/json"
            },
            body: JSON.stringify(artist),
        }
    );
    return response.ok;
}