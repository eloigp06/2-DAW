import { Link } from "react-router";
import { useEffect, useState } from "react";
import type { GetTrack } from "../../ApiManagments/Tracks/Interfaces/Track";
import { ENV } from "../../Config/env";
import PlayListCard from "../../Components/PlayListReproductor/PlayListCard";
import type { GetPlayList } from "../../ApiManagments/PlayLists/interface/PlayList";
import type { GetPlayListsTracks } from "../../ApiManagments/PlayListsTrack/interface/PlayListsTracks";
import { PostPlayListsTracks } from "../../ApiManagments/PlayListsTrack/PostPlayListsTracks";
import type { TrackView } from "../../Components/Songs/Types/TrackView";
import { DeletePlayList } from "../../ApiManagments/PlayLists/DeletePlayList";

const PlayListPage = () => {
  const [tracks, setTracks] = useState<GetTrack[]>([]);
    const [playingTitle, setIsPlaying] = useState<string | null>(null);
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

    async function deletePlaylist(playlistId: string) {
        const deleted = await DeletePlayList(playlistId);
        if (!deleted) {
            return;
        }
        setPlaylist((current) => current.filter((playList) => playList.id !== playlistId));
        setPlaylistTracks((current) => current.filter((playListTrack) => playListTrack.playlist_id !== playlistId));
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
                    <PlayListCard
                        playList={playlists}
                        playListTracks={playlistTracks}
                        tracks={tracks}
                        onAddTrack={addTrackToPlaylist}
                        onDelete={deletePlaylist}
                        onPlay={(song) => {
                            setTrack({
                                ...song,
                                reproduccions: 0,
                                likes: { like: false, totalLikes: 0 },
                            });
                            setIsPlaying(song.title);
                        }}
                    />
                    {playingTitle !== null && (
                        <div>
                            <p>Reproduint: {track.title}</p>
                            <button type="button" onClick={() => setIsPlaying(null)}>Stop</button>
                        </div>
                    )}
                </div>
            </main>
        </>
    )
}

export default PlayListPage;