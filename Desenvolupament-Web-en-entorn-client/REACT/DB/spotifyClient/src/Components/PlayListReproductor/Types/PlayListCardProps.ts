import type { GetPlayList } from "../../../ApiManagments/PlayLists/interface/PlayList";
import type { GetPlayListsTracks } from "../../../ApiManagments/PlayListsTrack/interface/PlayListsTracks";
import type { GetTrack } from "../../../ApiManagments/Tracks/Interfaces/Track";

export interface PlayListCardProps{
    playList: GetPlayList[];
    playListTracks: GetPlayListsTracks[];
    tracks: GetTrack[];
    onPlay: (track: GetTrack) => void;
    hiddenPlayTrackId: string | null;
    onAddTrack: (trackId: string, playlistId: string) => Promise<void>;
    onDelete: (playlistId: string) => Promise<void>;
    onEdit: (playlist: GetPlayList) => void;
    onDeleteTrack: (playlistId: string, trackId: string) => Promise<void>;
}