import { useEffect, useState } from "react";
import { ENV } from "../../Config/env";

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

    return (
        <>
            <h1>Users</h1>
            <table>
                <thead>
                    <tr>
                        <th>Email</th>
                    </tr>
                </thead>
                <tbody>
                    {users.map((user) => (
                        <tr key={user.id}>
                            <td>{user.email}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </>
    );
};

export default UserManagment;
