import type { Track } from "../../Model/Track";
import type { SongRowProps } from "./Types/SongRowProps";
import AddToPlaylist from "./AddToPlaylist";

const SongRow = (props: SongRowProps) => {

    function editar() {
        const song: Track = {
            id: props.id,
            title: props.title,
            artist_id: props.artist_id,
            artist: props.artist,
            duration: props.duration
        }
        props.edit?.(song)
    }
    return (
        <tr>

            <td>{props.title}</td>
            <td>{props.artist}</td>
            <td>{props.duration}</td>
            {props.play && 
                <td>
                    {props.id != props.hiddenPlayTrackId && <button type="button" onClick={props.play}>Play</button>}
                </td>
            }
            {props.addToPlaylist && (
                <AddToPlaylist
                    trackId={props.id}
                    trackTitle={props.title}
                    playlists={props.playlists ?? []}
                    addToPlaylist={props.addToPlaylist}
                />
            )}
            {props.edit && <td><button onClick={editar}>Edit</button></td>}
            {props.deleteTrack && (
                <td>
                    <button type="button" onClick={props.deleteTrack}>Delete</button>
                </td>
            )}
        </tr>
    )
}

export default SongRow;