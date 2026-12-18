import { useEffect, useState } from "react";
import type { TrackHistorySum } from "../../ApiManagments/History/Intrefaces/TrackHistorySum";
import { ENV } from "../../Config/env";

const HistoryManagment = () => {
    const [tracks, setTracks] = useState<TrackHistorySum[]>([]);

    async function carregarDadesHistory() {
        const resposta: Response = await fetch(`${ENV.API_BASE_URL}/histories/tracks`);
        const trackHistory: TrackHistorySum[] = await resposta.json() as TrackHistorySum[];
        setTracks(trackHistory);
    }

    useEffect(() => {
        carregarDadesHistory();
    }, []);

    return (
        <>
            <h1>History</h1>
            <table>
                <thead>
                    <tr>
                        <th>Track</th>
                        <th>Artist</th>
                        <th>Cops escoltats</th>
                    </tr>
                </thead>
                <tbody>
                    {tracks.map((track) => (
                        <tr key={track.id}>
                            <td>{track.title}</td>
                            <td>{track.artist}</td>
                            <td>{track.reproductions}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </>
    );
};

export default HistoryManagment;
