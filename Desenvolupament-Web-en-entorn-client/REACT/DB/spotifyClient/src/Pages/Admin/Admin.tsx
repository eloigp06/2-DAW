import { Link } from "react-router";

const Admin = () => {
    return (
        <main>
            <header className="app-header">
                <h1>Admin</h1>
                <button type="button">
                    <Link to="/TrackManagment">Tracks</Link>
                </button>
            </header>
        </main>
    );
};

export default Admin;
