import { ENV } from "../../Config/env";

export async function DeleteUser(userId: string): Promise<boolean> {
    const response: Response = await fetch(
        `${ENV.API_BASE_URL}/users/${userId}`,
        {
            method: "DELETE",
        }
    );
    return response.ok;
}
