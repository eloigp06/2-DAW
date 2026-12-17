import { useState } from "react";
import type { PlayListCardProps } from "./Types/PlayListCardProps";
import type { GetPlayListsTracks } from "../../ApiManagments/PlayListsTrack/interface/PlayListsTracks";
import type { GetTrack } from "../../ApiManagments/Tracks/Interfaces/Track";

const PlayListCard = ({ playList, playListTracks, tracks, onPlay, hiddenPlayTrackId, onAddTrack, onDelete, onEdit, onDeleteTrack }: PlayListCardProps) => {
    const [expandedPlaylists, setExpandedPlaylists] = useState<Set<string>>(() => new Set());
    const [selectedTracks, setSelectedTracks] = useState<Record<string, string>>({});
    const [addingPlaylistId, setAddingPlaylistId] = useState<string | null>(null);

    function togglePlaylist(playlistId: string) {
        setExpandedPlaylists((current) => {
            const next = new Set(current);
            if (next.has(playlistId)) {
                next.delete(playlistId);
            } else {
                next.add(playlistId);
            }
            return next;
        });
    }

    async function addTrack(playlistId: string) {
        const trackId = selectedTracks[playlistId];
        if (!trackId) {
            return;
        }

        setAddingPlaylistId(playlistId);
            await onAddTrack(trackId, playlistId);
            setSelectedTracks((current) => ({ ...current, [playlistId]: "" }));
            setAddingPlaylistId(null);
        
    }

    return (
        <section id="playlist">
            <h2>Playlists</h2>
            {playList.map((playList) => {
                const playlistSongs = playListTracks
                    .filter((playListTracks) => playListTracks.playlist_id === playList.id)
                    .map((playListTracks) => ({
                        playListTracks,
                        track: tracks.find((track) => track.id === playListTracks.track_id),
                    }))
                    .filter((item): item is { playListTracks: GetPlayListsTracks; track: GetTrack } => item.track !== undefined);
                const isExpanded = expandedPlaylists.has(playList.id);

                return (

                    < article key={playList.id} >
                        <h3>{playList.title}</h3>
                        <button type="button" onClick={() => onEdit(playList)}>Edit</button>
                        <button
                            type="button"
                            onClick={() => onDelete(playList.id)}
                        >
                            Elimina playlist
                        </button>
                        <button
                            type="button"
                            onClick={() => togglePlaylist(playList.id)}
                        >
                            {isExpanded ? "Amaga cançons" : "Mostra cançons"}
                        </button>
                        <select
                            value={selectedTracks[playList.id] ?? ""}
                            onChange={(event) => setSelectedTracks((current) => ({
                                ...current,
                                [playList.id]: event.target.value,
                            }))}
                        >
                            <option value="">Selecciona canción</option>
                            {tracks.map((track) => (
                                <option key={track.id} value={track.id}>{track.title} — {track.artist}</option>
                            ))}
                        </select>
                        <button
                            type="button"
                            disabled={!selectedTracks[playList.id] || addingPlaylistId === playList.id}
                            onClick={() => void addTrack(playList.id)}
                        >
                            Add
                        </button>
                        {isExpanded && (
                            <ul id={`playlist-songs-${playList.id}`}>
                                {playlistSongs.length > 0
                                    ? playlistSongs.map(({ playListTracks, track }) => (
                                        <li key={`${playListTracks.playlist_id}-${playListTracks.track_id}`}>
                                            <span>{track.title} — {track.artist}</span>
                                            {track.id !== hiddenPlayTrackId && (
                                                <button type="button" onClick={() => onPlay(track)}>Play</button>
                                            )}
                                            <button
                                                type="button"
                                                onClick={() => onDeleteTrack(playList.id, track.id)}
                                            >
                                                Quitar canción
                                            </button>
                                        </li>
                                    ))
                                    : <></>}
                            </ul>
                        )}
                    </article>
                );
            })}
        </section>
    );
};

export default PlayListCard;