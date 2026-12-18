import { useEffect, useState } from "react";
import type { GETArtist } from "../../ApiManagments/Artist/interfaces/Artist";
import { ENV } from "../../Config/env";

const ArtistManagment = () => {
    const [artists, setArtists] = useState<GETArtist[]>([]);

    async function carregarDadesArtist() {
        const resposta: Response = await fetch(`${ENV.API_BASE_URL}/artists`);
        const listArtists: GETArtist[] = await resposta.json() as GETArtist[];
        setArtists(listArtists);
    }

    useEffect(() => {
        carregarDadesArtist();
    }, []);

    return (
        <>
            <h1>Artist</h1>
            <table>
                <thead>
                    <tr>
                        <th>Alias</th>
                        <th>Nom</th>
                    </tr>
                </thead>
                <tbody>
                    {artists.map((artist) => (
                        <tr key={artist.id}>
                            <td>{artist.pseudonym}</td>
                            <td>{artist.name}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </>
    );
};

export default ArtistManagment;
