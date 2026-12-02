import { useState } from "react";
import type { GetPlayList } from "../../ApiManagments/PlayLists/interface/PlayList";

interface AddToPlaylistProps {
    trackId: string;
    trackTitle: string;
    playlists: GetPlayList[];
    addToPlaylist: (trackId: string, playlistId: string) => void;
}

const AddToPlaylist = (props: AddToPlaylistProps) => {
    const [selectedPlaylistId, setSelectedPlaylistId] = useState("");

    return (
        <td>
            <select
                aria-label={`Playlist per ${props.trackTitle}`}
                value={selectedPlaylistId}
                onChange={(event) => setSelectedPlaylistId(event.target.value)}
            >
                <option value="">Selecciona playlist</option>
                {props.playlists.map((playlist) => (
                    <option key={playlist.id} value={playlist.id}>{playlist.title}</option>
                ))}
            </select>
            <button
                type="button"
                disabled={!selectedPlaylistId}
                onClick={() => props.addToPlaylist(props.trackId, selectedPlaylistId)}
            >
                Add
            </button>
        </td>
    );
};

export default AddToPlaylist;
