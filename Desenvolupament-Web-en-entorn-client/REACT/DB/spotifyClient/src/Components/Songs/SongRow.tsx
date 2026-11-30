import type { Track } from "../../Model/Track";
import type { SongRowProps } from "./Types/SongRowProps";

const SongRow = (props: SongRowProps) => {

    function editar() {
        const song:Track = {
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
            {props.play && <td><button type="button" onClick={props.play}>Play</button></td>}
            {props.edit && <td><button onClick={editar}>Edit</button></td>}
        </tr>
    )
}

export default SongRow;