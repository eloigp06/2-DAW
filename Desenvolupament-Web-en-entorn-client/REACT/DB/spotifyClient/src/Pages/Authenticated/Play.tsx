import { useState, useEffect } from "react";
import type { AddHistory } from "../../ApiManagments/History/Intrefaces/HistoryCreate";
import type { GetTrack } from "../../ApiManagments/Tracks/Interfaces/Track";
import type { GetPlayList } from "../../ApiManagments/PlayLists/interface/PlayList";
import { PostPlayListsTracks } from "../../ApiManagments/PlayListsTrack/PostPlayListsTracks";
import PlayCard from "../../Components/Playing/PlayCard";
import SongCard from "../../Components/Songs/SongCard";
import type { Like } from "../../Components/Songs/Types/Like";
import type { TrackView } from "../../Components/Songs/Types/TrackView";
import { ENV } from "../../Config/env";
import { getUser } from "../../Data/user";
import { Link } from "react-router";
import ListSongs from "../../Components/Songs/ListSongs";

const Play = () => {

    const [tracks, setTracks] = useState<GetTrack[]>([]);
    const [playlists, setPlaylists] = useState<GetPlayList[]>([]);
    const [volume, setVolume] = useState<number>(10);
    const [escolta] = useState(false);
    const [playingTitle, setIsPlaying] = useState<string | null>(null);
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
        if (listTrack.length > 0) {
            const initalTrack = listTrack[Math.floor(Math.random() * listTrack.length)];
            if (initalTrack) {
                setTrack({
                    ...initalTrack,
                    reproduccions: Math.floor(Math.random() * 1000),
                    likes: {
                        like: false,
                        totalLikes: 0,
                    },
                });
            }
        }
    }

    async function carregarPlaylists() {

        const resposta = await fetch(`${ENV.API_BASE_URL}/playLists`);

        const listPlaylists: GetPlayList[] = await resposta.json() as GetPlayList[];
        setPlaylists(listPlaylists);

    }
    useEffect(
        () => {
            carregarDadesTrack();
            carregarPlaylists();
        }, []
    );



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

    function playTrack(selectedTrack: GetTrack) {
        setTrack((previousTrack) => ({
            ...selectedTrack,
            reproduccions: previousTrack.id === selectedTrack.id
                ? previousTrack.reproduccions + 1
                : 1,
            likes: previousTrack.id === selectedTrack.id
                ? previousTrack.likes
                : { like: false, totalLikes: 0 },
        }));
        setIsPlaying(selectedTrack.title);
        void incrementReproduction(selectedTrack.id).catch((error: unknown) => {
            console.error("No se pudo guardar el historial:", error);
        });
    }

    async function addTrackToPlaylist(trackId: string, playlistId: string) {
        await PostPlayListsTracks({ playList: playlistId, track: trackId });
    }

    function handleClickRandom() {
        const random = Math.floor(Math.random() * tracks.length);

        const trackRandom = (): TrackView => {
            return {
                ...tracks[random],
                "likes": {
                    "like": true,
                    "totalLikes": Math.floor(Math.random() * 10000)
                },
                "reproduccions": Math.floor(Math.random() * 10000)

            }
        }
        setTrack(trackRandom);
    }

    function gestionarLikes() {
        const tr = (prev: TrackView): TrackView => {

            let increment: number = 1;
            if (prev.likes.like) {
                increment = -1;
            }
            const likeObj: Like = {
                like: !prev.likes.like,
                totalLikes: prev.likes.totalLikes + increment
            }

            return {
                ...prev,
                "likes": likeObj
            }
        }
        setTrack(tr);
    }

    function VolumenDown() {
        if (volume > 0) {
            setVolume(volume - 1);
        }
    }

    function VolumenUp() {
        if (volume < 100) {
            setVolume(volume + 1);
        }
    }



    return (
        <>
            <main>
                <div className="track-tables">
                    {
                        tracks.length > 0 ?
                            <table>
                                <thead>
                                    <title>ListSong</title>
                                </thead>
                                <tbody>
                                    <ListSongs
                                        tracks={tracks}
                                        play={playTrack}
                                        playlists={playlists}
                                        addToPlaylist={addTrackToPlaylist}
                                    />
                                </tbody>
                            </table>
                            : <p>No tracks avalible</p>
                    }
                </div>

                <aside>

                    <header className="app-header">
                        <h1>SPOTIFY</h1>
                        <button>
                            <Link to="/PlayListsPage"> PlayList </Link>
                        </button>
                        <button>
                            <Link to="/HisyotyPage"> Historial </Link>
                        </button>
                        <div className="controls">
                            <button type="button" onClick={handleClickRandom}>
                                Random
                            </button>
                        </div>
                    </header>

                    <SongCard
                        trackInfo={track}
                        like={() => gestionarLikes()}
                    />
                    <hr />
                    <PlayCard
                        volupeUp={() => VolumenUp()}
                        volumeDown={() => VolumenDown()}
                        volume={volume}
                        escolta={escolta}
                        title={track.title}
                        playingTitle={playingTitle}
                        stop={() => setIsPlaying(null)}

                    />
                </aside>

            </main>

        </>

    )
}

export default Play;