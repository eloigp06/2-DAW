import { Link } from "react-router";

const Admin = () => {
    return (
        <main>
            <header className="app-header">
                <h1>Admin</h1>
                <button type="button">
                    <Link to="/TrackManagment">Tracks</Link>
                </button>
                <button type="button">
                    <Link to="/PlayListManagment">PlayList</Link>
                </button>
                <button type="button">
                    <Link to="/ArtistManagment">Artist</Link>
                </button>
                <button type="button">
                    <Link to="/UserManagment">Users</Link>
                </button>
            </header>
        </main>
    );
};

export default Admin;
