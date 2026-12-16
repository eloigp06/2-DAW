import { PlayListTracks } from "../interfaces/PlayListTracks/playListTracks";

export function isValidPlayListTrack(relation: any): relation is PlayListTracks {
  if (!relation || typeof relation !== "object") {
    return false;
  }

  const { playList, track } = relation;

  if (typeof playList !== "string" || playList.trim() === "") {
    return false;
  }

  if (typeof track !== "string" || track.trim() === "") {
    return false;
  }

  return true;
}