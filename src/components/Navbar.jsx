import { Link, useNavigate, useLocation } from "react-router-dom";

function Navbar() {
    const navigate = useNavigate();
    const location = useLocation();

    const logout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        navigate("/login");
    };

    const navLinkClass = (path) =>
        `rounded-full px-4 py-2 text-sm font-medium transition ${location.pathname === path ? "bg-indigo-600 text-white" : "text-slate-300 hover:bg-white/10 hover:text-white"}`;

    return (
        <nav className="border-b border-white/10 bg-slate-950/90 px-4 py-4 text-white shadow-sm backdrop-blur sm:px-6 lg:px-8">
            <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4">
                <div>
                    <p className="sm:text-4xl font-semibold text-indigo-300">Job Tracker</p>
                    <h2 className="text-2xl font-semibold">Your applications, organized.</h2>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                    <Link className={navLinkClass("/dashboard")} to="/dashboard">Dashboard</Link>
                    <Link className={navLinkClass("/add-job")} to="/add-job">Add Job</Link>
                    <button className="rounded-full bg-white/10 px-4 py-2 text-sm font-medium text-slate-200 transition hover:bg-white/20" onClick={logout}>Logout</button>
                </div>
            </div>
        </nav>
    );
}

export default Navbar;