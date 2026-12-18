import { Link } from "react-router";
import { useEffect, useState, type SubmitEvent } from "react";
import type { GetTrack } from "../../ApiManagments/Tracks/Interfaces/Track";
import { ENV } from "../../Config/env";
import PlayListCard from "../../Components/PlayListReproductor/PlayListCard";
import PlayListEdit from "../../Components/PlayListReproductor/PlayListEdit";
import type { GetPlayList } from "../../ApiManagments/PlayLists/interface/PlayList";
import type { GetPlayListsTracks } from "../../ApiManagments/PlayListsTrack/interface/PlayListsTracks";
import { PostPlayListsTracks } from "../../ApiManagments/PlayListsTrack/PostPlayListsTracks";
import { DeletePlayListTrack } from "../../ApiManagments/PlayListsTrack/DeletePlayListTrack";
import type { TrackView } from "../../Components/Songs/Types/TrackView";
import { DeletePlayList } from "../../ApiManagments/PlayLists/DeletePlayList";
import { PostPlayList } from "../../ApiManagments/PlayLists/PostPlayList";
import { PutPlayList } from "../../ApiManagments/PlayLists/PutPlayList";
import { getUser } from "../../Data/user";
import type { AddHistory } from "../../ApiManagments/History/Intrefaces/HistoryCreate";

type PlayListFormState = { mode: "none" } | { mode: "edit"; playList: GetPlayList };

const PlayListPage = () => {
  const [tracks, setTracks] = useState<GetTrack[]>([]);
    const [playListTitle, setPlayListTitle] = useState("");
  const [playListForm, setPlayListForm] = useState<PlayListFormState>({ mode: "none" });
    const [playingTitle, setIsPlaying] = useState<string | null>(null);
    const [hiddenPlayTrackId, setHiddenPlayTrackId] = useState<string | null>(null);
    const [playlistTracks, setPlaylistTracks] = useState<GetPlayListsTracks[]>([]);
    const [playlists, setPlaylist] = useState<GetPlayList[]>([]);
    const [track, setTrack] = useState<TrackView>(() =>
    ({
        ...tracks[Math.floor(Math.random() * tracks.length)],
        "reproduccions": Math.floor(Math.random() * 1000),
        "likes": {
            "like": false,
            "totalLikes": 0
        }
    }
    ));

    async function carregarDadesTrack() {
        const resposta: Response = await fetch(`${ENV.API_BASE_URL}/tracks`);
        const listTrack: GetTrack[] = await resposta.json() as GetTrack[];
        setTracks(listTrack);

    }

    async function carregarDadesPlayList() {
        const resposta: Response = await fetch(`${ENV.API_BASE_URL}/playLists`);
        const listPlayList: GetPlayList[] = await resposta.json() as GetPlayList[];
        setPlaylist(listPlayList);
    }

    async function carregarDadesPlayListsTracks() {
        const resposta: Response = await fetch(`${ENV.API_BASE_URL}/playListTracks`);
        const listPlaylistTracks: GetPlayListsTracks[] = await resposta.json() as GetPlayListsTracks[];
        setPlaylistTracks(listPlaylistTracks);
    }

    async function addTrackToPlaylist(trackId: string, playlistId: string) {
        await PostPlayListsTracks({ playList: playlistId, track: trackId });
        const resposta: Response = await fetch(`${ENV.API_BASE_URL}/playListTracks`);
        const listPlaylistTracks: GetPlayListsTracks[] = await resposta.json() as GetPlayListsTracks[];
        setPlaylistTracks(listPlaylistTracks);
    }

    async function deleteTrackFromPlaylist(playlistId: string, trackId: string) {
        const deleted = await DeletePlayListTrack(playlistId, trackId);
        if (deleted) {
            setPlaylistTracks((current) => current.filter((playListTrack) => (
                playListTrack.playlist_id !== playlistId || playListTrack.track_id !== trackId
            )));
        }
    }

    async function incrementReproduction(trackId: string) {
        const newHistory: AddHistory = {
            user: getUser(),
            track: trackId
        }
        const response: Response = await fetch(
            `${ENV.API_BASE_URL}/tracks/user/history`,
            {
                method: "POST",
                headers: {
                    "Content-type": "application/json"
                },
                body: JSON.stringify(newHistory),
            })
        if (!response.ok) {
            return false;
        }
        const result = await response.json();
        console.log(result);
    }

    async function deletePlaylist(playlistId: string) {
        const deleted = await DeletePlayList(playlistId);
        if (!deleted) {
            return;
        }
        setPlaylist((current) => current.filter((playList) => playList.id !== playlistId));
        setPlaylistTracks((current) => current.filter((playListTrack) => playListTrack.playlist_id !== playlistId));
    }

    function editPlaylist(playList: GetPlayList) {
        setPlayListForm({ mode: "edit", playList });
    }

    function stopTrack() {
        setIsPlaying(null);
        setHiddenPlayTrackId(null);
    }

    async function updatePlaylistTitle(title: string) {
        const playListId = playListForm.mode === "edit" ? playListForm.playList.id : "";
        await PutPlayList(playListId, {
            title,
            user: getUser(),
        });
        await carregarDadesPlayList();
        setPlayListForm({ mode: "none" });
    }

    async function createPlaylist(event: SubmitEvent<HTMLFormElement>) {
        event.preventDefault();
        const created = await PostPlayList({
            title: playListTitle,
            user: getUser(),
        });
        if (created) {
            setPlayListTitle("");
            await carregarDadesPlayList();
        }
    }

    useEffect(
        () => {
            carregarDadesTrack();
            carregarDadesPlayList();
            carregarDadesPlayListsTracks();
        }, []
    );
    return (
        <>
            <h1>PlayLists</h1>
            <form >
                <button>
                    <Link to="/Play"> Menu </Link>

                </button>
                <button>
                    <Link to="/HisyotyPage"> Historial </Link>
                </button>
            </form>
            <main>
                <div className="track-tables">
                    <form onSubmit={createPlaylist}>
                        <label>
                            Nom de la playlist:
                            <input
                                type="text"
                                value={playListTitle}
                                onChange={(event) => setPlayListTitle(event.target.value)}
                                required
                            />
                        </label>
                        <button type="submit">Crea una llista de reproduccio</button>
                    </form>
                    <PlayListCard
                        playList={playlists}
                        playListTracks={playlistTracks}
                        tracks={tracks}
                        hiddenPlayTrackId={hiddenPlayTrackId}
                        onAddTrack={addTrackToPlaylist}
                        onDelete={deletePlaylist}
                        onEdit={editPlaylist}
                        onDeleteTrack={deleteTrackFromPlaylist}
                        onPlay={(song) => {
                            setHiddenPlayTrackId(song.id);
                            void incrementReproduction(song.id);
                            setTrack({
                                ...song,
                                reproduccions: 0,
                                likes: { like: false, totalLikes: 0 },
                            });
                            setIsPlaying(song.title);
                        }}
                    />
                    {playListForm.mode === "edit" && (
                        <PlayListEdit playList={playListForm.playList} submit={updatePlaylistTitle} />
                    )}
                    {playingTitle !== null && (
                        <div>
                            <p>Reproduint: {track.title}</p>
                            <button type="button" onClick={stopTrack}>Stop</button>
                        </div>
                    )}
                </div>
            </main>
        </>
    )
}

export default PlayListPage;