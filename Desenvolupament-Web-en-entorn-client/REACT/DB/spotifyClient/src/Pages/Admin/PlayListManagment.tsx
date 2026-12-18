import { useEffect, useState } from "react";
import type { GetPlayList } from "../../ApiManagments/PlayLists/interface/PlayList";
import { DeletePlayList } from "../../ApiManagments/PlayLists/DeletePlayList";
import { ENV } from "../../Config/env";

interface GetUser {
    id: string;
    email: string;
}

interface UserResponse {
    data: GetUser;
}

const PlayListManagment = () => {
    const [playLists, setPlayLists] = useState<GetPlayList[]>([]);
    const [users, setUsers] = useState<GetUser[]>([]);

    async function carregarDadesPlayList() {
        const resposta: Response = await fetch(`${ENV.API_BASE_URL}/playLists`);
        const listPlayList: GetPlayList[] = await resposta.json() as GetPlayList[];
        const userIds = [...new Set(listPlayList.map((playList) => playList.user_id))];
        const listUsers = await Promise.all(userIds.map(async (userId) => {
            const respostaUsuari = await fetch(`${ENV.API_BASE_URL}/users/${userId}`);
            const resultatUsuari: UserResponse = await respostaUsuari.json() as UserResponse;
            return resultatUsuari.data;
        }));
        setPlayLists(listPlayList);
        setUsers(listUsers);
    }

    useEffect(() => {
        carregarDadesPlayList();
    }, []);

    async function deletePlayList(playListId: string) {
        const deletes = await DeletePlayList(playListId);
        if(deletes){
            setPlayLists((current) => current.filter((playList) => playList.id != playListId));
        }
    }
    
    return (
        <>
            <h1>PlayLists</h1>
            <table>
                <thead>
                    <tr>
                        <th>Nom</th>
                        <th>Usuari</th>
                    </tr>
                </thead>
                <tbody>
                    {playLists.map((playList) => (
                        <tr key={playList.id}>
                            <td>{playList.title}</td>
                            <td>{users.find((user) => user.id === playList.user_id)?.email}</td>
                            <td><button type="button" onClick={() => deletePlayList(playList.id)}>Delete</button></td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </>
    );
};

export default PlayListManagment;