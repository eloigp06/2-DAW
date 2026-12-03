import { useEffect, useState } from "react";
import { Link } from "react-router";
import { ENV } from "../../Config/env";
import type { HistoryRecord } from "../../ApiManagments/History/Intrefaces/HistoryRecord";
import type { GetTrack } from "../../ApiManagments/Tracks/Interfaces/Track";

const HisyotyPage = () => {
    const [history, setHistory] = useState<HistoryRecord[]>([]);
    const [tracks, setTracks] = useState<GetTrack[]>([]);

    async function carregarHistorial() {
        const resposta = await fetch(`${ENV.API_BASE_URL}/histories`);
        const listHistory: HistoryRecord[] = await resposta.json() as HistoryRecord[];
        setHistory(listHistory);

        const respostaTracks = await fetch(`${ENV.API_BASE_URL}/tracks`);
        const listTracks: GetTrack[] = await respostaTracks.json() as GetTrack[];
        setTracks(listTracks);
    }
    useEffect(
        () => {
            carregarHistorial();
        }, []
    );

    return (
        <>
            <h1>Historial</h1>
            <form >
                <button type="button">
                    <Link to="/Play"> Menu </Link>
                </button>
                <button type="button">
                    <Link to="/PlayListsPage"> PlayList </Link>
                </button>

                <table>
                    <tbody>
                        {history.map((entry) => (
                            <tr key={entry.id}>
                                <td>{tracks.find((track) => track.id === entry.track_id)?.title}</td>
                                <td>{new Date(entry.date).toLocaleString("es-ES")}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </form>
        </>
    )
}

export default HisyotyPage;