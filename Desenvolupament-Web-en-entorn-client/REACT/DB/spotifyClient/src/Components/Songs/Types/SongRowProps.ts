import type { Track } from "../../../Model/Track";
import type { GetPlayList } from "../../../ApiManagments/PlayLists/interface/PlayList";

export interface SongRowProps {
    id: string;
    title: string;
    artist: string;
    artist_id: string;
    duration: number;
    play?: () => void;
    hiddenPlayTrackId?: string | null;
    playlists?: GetPlayList[];
    addToPlaylist?: (trackId: string, playlistId: string) => void;
    edit?: (t:Track) => void;
    deleteTrack?: () => void;
}