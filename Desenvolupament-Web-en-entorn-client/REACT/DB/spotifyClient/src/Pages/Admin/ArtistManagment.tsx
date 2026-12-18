import { useEffect, useState } from "react";
import type { GETArtist, ArtistCreate } from "../../ApiManagments/Artist/interfaces/Artist";
import { PostArtist } from "../../ApiManagments/Artist/PostArtist";
import { PutArtist } from "../../ApiManagments/Artist/PutArtist";
import { ENV } from "../../Config/env";
import AddArtistFrom from "../../Components/Artist/AddArtistFrom";

interface GetCountry {
    id: string;
    name: string;
}

type ArtistFormState = { mode: "none" } | { mode: "new" } | { mode: "edit"; artist: GETArtist };

const ArtistManagment = () => {
    const [artists, setArtists] = useState<GETArtist[]>([]);
    const [countries, setCountries] = useState<GetCountry[]>([]);
    const [artistForm, setArtistForm] = useState<ArtistFormState>({ mode: "none" });

    async function carregarDadesArtist() {
        const resposta: Response = await fetch(`${ENV.API_BASE_URL}/artists`);
        const listArtists: GETArtist[] = await resposta.json() as GETArtist[];
        setArtists(listArtists);
    }

    async function carregarDadesCountry() {
        const resposta: Response = await fetch(`${ENV.API_BASE_URL}/countryes`);
        const listCountries: GetCountry[] = await resposta.json() as GetCountry[];
        setCountries(listCountries);
    }

    useEffect(() => {
        carregarDadesArtist();
        carregarDadesCountry();
    }, []);

    function addArtist() {
        setArtistForm({ mode: "new" });
    }

    function editArtist(artist: GETArtist) {
        setArtistForm({ mode: "edit", artist });
    }

    async function save(artist: ArtistCreate) {
        const created = await PostArtist(artist);
        if (created) {
            await carregarDadesArtist();
            setArtistForm({ mode: "none" });
        }
    }

    async function update(artist: ArtistCreate) {
        const id = artistForm.mode === "edit" ? artistForm.artist.id : "";
        const updated = await PutArtist(artist, id);
        if (updated) {
            await carregarDadesArtist();
            setArtistForm({ mode: "none" });
        }
    }

    return (
        <>
            <h1>Artist</h1>
            {artistForm.mode === "new"
                ? <AddArtistFrom countries={countries} submit={save} />
                : artistForm.mode === "edit"
                    ? <AddArtistFrom countries={countries} submit={update} artist={artistForm.artist} />
                    : <button onClick={addArtist}>Nuevo artista</button>}
            <table>
                <thead>
                    <tr>
                        <th>Alias</th>
                        <th>Nom</th>
                        <th></th>
                    </tr>
                </thead>
                <tbody>
                    {artists.map((artist) => (
                        <tr key={artist.id}>
                            <td>{artist.pseudonym}</td>
                            <td>{artist.name}</td>
                            <td><button type="button" onClick={() => editArtist(artist)}>Edit</button></td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </>
    );
};

export default ArtistManagment;
