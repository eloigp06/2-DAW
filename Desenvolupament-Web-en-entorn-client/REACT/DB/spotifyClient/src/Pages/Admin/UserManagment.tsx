import { useEffect, useState } from "react";
import { ENV } from "../../Config/env";
import { DeleteUser } from "../../ApiManagments/Users/DeleteUser";

interface GetUser {
    id: string;
    email: string;
}

const UserManagment = () => {
    const [users, setUsers] = useState<GetUser[]>([]);

    async function carregarDadesUser() {
        const resposta: Response = await fetch(`${ENV.API_BASE_URL}/users`);
        const listUsers: GetUser[] = await resposta.json() as GetUser[];
        setUsers(listUsers);
    }

    useEffect(() => {
        carregarDadesUser();
    }, []);

    async function deleteUser(userId: string) {
        const deleted = await DeleteUser(userId);
        if (deleted) {
            setUsers((current) => current.filter((user) => user.id !== userId));
        }
    }

    return (
        <>
            <h1>Users</h1>
            <table>
                <thead>
                    <tr>
                        <th>Email</th>
                        <th></th>
                    </tr>
                </thead>
                <tbody>
                    {users.map((user) => (
                        <tr key={user.id}>
                            <td>{user.email}</td>
                            <td>
                                <button type="button" onClick={() => deleteUser(user.id)}>
                                    Delete
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </>
    );
};

export default UserManagment;
