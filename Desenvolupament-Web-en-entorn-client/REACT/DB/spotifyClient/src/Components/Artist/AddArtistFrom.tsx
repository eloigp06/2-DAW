import { type SubmitEvent } from "react";
import type { ArtistCreate, GETArtist } from "../../ApiManagments/Artist/interfaces/Artist";

interface GetCountry {
    id: string;
    name: string;
}

interface AddArtistFromProps {
    countries: GetCountry[];
    submit: (artist: ArtistCreate) => void;
    artist?: GETArtist;
}

const AddArtistFrom = ({ countries, submit, artist: currentArtist }: AddArtistFromProps) => {
    async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
        event.preventDefault();
        const dades = new FormData(event.currentTarget);
        const artist: ArtistCreate = {
            realName: String(dades.get("realName") ?? "").trim(),
            artist: String(dades.get("artist") ?? "").trim(),
            country: String(dades.get("country") ?? ""),
        };
        await submit(artist);
    }

    return (
        <>
            <h1>Afegir artista</h1>
            <form onSubmit={handleSubmit}>
                <p>
                    <label>
                        Nom:
                        <input type="text" name="realName" defaultValue={currentArtist?.name} required />
                    </label>
                </p>
                <p>
                    <label>
                        Alias:
                        <input type="text" name="artist" defaultValue={currentArtist?.pseudonym ?? ""} required />
                    </label>
                </p>
                <p>
                    <label>
                        País:
                        <select name="country" required defaultValue={currentArtist?.country_id ?? ""}>
                            <option value="" disabled>Selecciona pais</option>
                            {countries.map((country) => (
                                <option key={country.id} value={country.id}>{country.name}</option>
                            ))}
                        </select>
                    </label>
                    <button type="submit">Add</button>
                </p>
            </form>
        </>
    );
};

export default AddArtistFrom;
