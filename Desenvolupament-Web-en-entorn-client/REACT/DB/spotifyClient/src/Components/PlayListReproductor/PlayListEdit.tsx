import type { SubmitEvent } from "react";
import type { GetPlayList } from "../../ApiManagments/PlayLists/interface/PlayList";

interface PlayListEditFromProps {
    playList: GetPlayList;
    submit: (title: string) => void;
}

const PlayListEdit = (props: PlayListEditFromProps) => {
    function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
        event.preventDefault();
        const dades = new FormData(event.currentTarget);
        const title = String(dades.get("title") ?? "").trim();
        props.submit(title);
    }

    return (
        <>
            <h1>Edita la llista de reproduccio</h1>
            <form onSubmit={handleSubmit}>
                <p>
                    <label>
                        Títol:
                        <input
                            type="text"
                            name="title"
                            defaultValue={props.playList.title}
                            required
                        />
                    </label>
                </p>
                <button type="submit">Edit</button>
            </form>
        </>
    );
};

export default PlayListEdit;
