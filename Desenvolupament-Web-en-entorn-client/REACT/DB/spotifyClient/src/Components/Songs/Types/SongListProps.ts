import type { GetTrack } from "../../../ApiManagments/Tracks/Interfaces/Track";
import type { Track } from "../../../Model/Track";

export interface SongListProps {
    tracks: GetTrack[]
    play?: (track: GetTrack) => void;
    edit?: (t: Track) => void;

}