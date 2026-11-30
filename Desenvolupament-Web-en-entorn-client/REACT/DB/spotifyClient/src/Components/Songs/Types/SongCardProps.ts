import type { TrackView } from "./TrackView";

export interface SongCardProps {
    trackInfo: TrackView;
    like: () => void;
    reset: () => void;
}