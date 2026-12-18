import { useEffect, useState } from "react";
import ListSongs from "../../Components/Songs/ListSongs";
import type { GetTrack } from "../../ApiManagments/Tracks/Interfaces/Track";
import { ENV } from "../../Config/env";
import AddSongFrom from "../../Components/Songs/AddSongFrom";
import type { FormState } from "./Types/FormState";
import type { TrackCreate } from "../../ApiManagments/Tracks/Interfaces/TrackCreate";
import { PostTrack } from "../../ApiManagments/Tracks/PostTrack";

type TrackResponse = Omit<GetTrack, "artist"> & { name: string };

const TrackManagment = () => {
    const [tracks, setTracks] = useState<GetTrack[]>([]);
    const [newSong, setNewSong] = useState<FormState>({ mode: "none" });

    async function carregarDadesTrack() {
        const resposta: Response = await fetch(`${ENV.API_BASE_URL}/tracks`);
        const listTrack: TrackResponse[] = await resposta.json() as TrackResponse[];
        setTracks(listTrack.map((track) => ({
            ...track,
            artist: track.name,
        })));
    }

    useEffect(() => {
        carregarDadesTrack();
    }, []);

    function addSong() {
        setNewSong({ mode: "new" });
    }

    async function save(track: TrackCreate) {
        await PostTrack(track);
        await carregarDadesTrack();
        setNewSong({ mode: "none" });
    }

    return (
        <>
            <h1>Tracks</h1>
            <main>
                <div className="track-tables">
                    {tracks.length > 0
                        ? (
                            <table>
                                <thead>
                                    <tr>
                                        <th>Título</th>
                                        <th>Artista</th>
                                        <th>Duración</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <ListSongs tracks={tracks} />
                                </tbody>
                            </table>
                        )
                        : <p>No tracks avalible</p>}
                </div>
            </main>
            {newSong.mode === "new"
                ? <AddSongFrom submit={(track) => save(track)} />
                : <button onClick={addSong}>Nova canço</button>}
        </>
    );
};

export default TrackManagment;
