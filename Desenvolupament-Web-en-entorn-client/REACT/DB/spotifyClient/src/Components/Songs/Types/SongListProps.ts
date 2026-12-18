import type { GetTrack } from "../../../ApiManagments/Tracks/Interfaces/Track";
import type { GetPlayList } from "../../../ApiManagments/PlayLists/interface/PlayList";
import type { Track } from "../../../Model/Track";

export interface SongListProps {
    tracks: GetTrack[]
    play?: (track: GetTrack) => void;
    hiddenPlayTrackId?: string | null;
    playlists?: GetPlayList[];
    addToPlaylist?: (trackId: string, playlistId: string) => void;
    edit?: (t: Track) => void;
    deleteTrack?: (trackId: string) => void;

}