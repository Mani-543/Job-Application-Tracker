import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../services/api";

function Login() {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({ email: "", password: "" });
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError("");

        try {
            const res = await API.post("/auth/login", formData);
            localStorage.setItem("token", res.data.token);
            localStorage.setItem("user", JSON.stringify(res.data.user));
            navigate("/dashboard");
        } catch (err) {
            setError(err.response?.data?.message || "Login failed");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-linear-to-br from-slate-950 via-indigo-950 to-slate-900 px-4 py-16 text-slate-100">
            <div className="mx-auto flex max-w-6xl flex-col overflow-hidden rounded-3xl border border-white/10 bg-white/10 shadow-2xl backdrop-blur xl:flex-row">
                <div className="flex-1 bg-slate-950/60 p-8 sm:p-12">
<p className="text-3xl sm:text-4xl md:text-5xl font-semibold text-indigo-300 mb-6"> Job Tracker</p><br/>     
               <h1 className="mt-4  font-semibold sm:text-2xl">Track every application with confidence.</h1><br/>
                    <p className="mt-4 max-w-xl text-lg text-slate-300">
                        Organize interviews, monitor status changes, and keep your job search moving forward in one place.
                    </p>
                </div>
                <div className="flex-1 p-8 sm:p-12">
                    <form className="space-y-4 rounded-2xl border border-white/10 bg-slate-900/70 p-6 shadow-xl" onSubmit={handleSubmit}>
                        <div>
                            <h2 className="text-2xl font-semibold">Welcome back</h2>
                            <p className="mt-1 text-sm text-slate-400">Sign in to continue your search.</p>
                        </div>
                        <input className="w-full rounded-xl border border-slate-700 bg-slate-800 px-4 py-3 outline-none ring-0 transition focus:border-indigo-500" type="email" name="email" placeholder="Email" value={formData.email} onChange={handleChange} required />
                        <input className="w-full rounded-xl border border-slate-700 bg-slate-800 px-4 py-3 outline-none ring-0 transition focus:border-indigo-500" type="password" name="password" placeholder="Password" value={formData.password} onChange={handleChange} required />
                        {error && <p className="text-sm text-rose-400">{error}</p>}
                        <button className="w-full rounded-xl bg-indigo-600 px-4 py-3 font-semibold transition hover:bg-indigo-500 disabled:cursor-not-allowed disabled:opacity-70" type="submit" disabled={loading}>{loading ? "Signing in..." : "Login"}</button>
                        <p className="text-center text-sm text-slate-400">
                            New here? <Link className="font-semibold text-indigo-300 hover:text-indigo-200" to="/register">Create an account</Link>
                        </p>
                    </form>
                </div>
            </div>
        </div>
    );
}

export default Login;