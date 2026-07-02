import { useEffect, useState } from "react";
import API from "../services/api";
import Navbar from "../components/Navbar";
import JobCard from "../components/JobCard";

function Dashboard() {
    const [jobs, setJobs] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchJobs();
    }, []);

    const fetchJobs = async () => {
        try {
            const res = await API.get("/jobs");
            setJobs(res.data);
        } catch (error) {
            console.log(error);
        } finally {
            setLoading(false);
        }
    };

    const deleteJob = async (id) => {
        try {
            await API.delete(`/jobs/${id}`);
            fetchJobs();
        } catch (error) {
            console.log(error);
        }
    };

    const stats = {
        total: jobs.length,
        applied: jobs.filter((job) => job.status === "Applied").length,
        interviews: jobs.filter((job) => job.status === "Interview").length,
        offers: jobs.filter((job) => job.status === "Offer").length,
    };

    return (
        <div className="min-h-screen bg-slate-300 text-slate-900">
            <Navbar />
            <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
                <div className="rounded-3xl border border-slate-300 bg-white p-6 shadow-sm sm:p-8">
                    <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
                        <div>
                            <p className="sm:text-3xl font-semibold text-indigo-500">Your board</p>
                            <h1 className="mt-2 font-semibold sm:text-2xl">My Applications</h1>
                            <p className="mt-2 max-w-2xl text-slate-600">A clear view of every opportunity you have touched so far.</p>
                        </div>
                        <a className="inline-flex items-center justify-center rounded-xl bg-indigo-600 px-4 py-3 font-semibold text-white transition hover:bg-indigo-500" href="/add-job">+ Add New Job</a>
                    </div>

                    <div className="mt-8 grid gap-4 md:grid-cols-4">
                        <div className="rounded-2xl bg-slate-50 p-4">
                            <p className="text-sm text-slate-500">Total</p>
                            <p className="mt-2 text-2xl font-semibold">{stats.total}</p>
                        </div>
                        <div className="rounded-2xl bg-slate-50 p-4">
                            <p className="text-sm text-slate-500">Applied</p>
                            <p className="mt-2 text-2xl font-semibold">{stats.applied}</p>
                        </div>
                        <div className="rounded-2xl bg-slate-50 p-4">
                            <p className="text-sm text-slate-500">Interviews</p>
                            <p className="mt-2 text-2xl font-semibold">{stats.interviews}</p>
                        </div>
                        <div className="rounded-2xl bg-slate-50 p-4">
                            <p className="text-sm text-slate-500">Offers</p>
                            <p className="mt-2 text-2xl font-semibold">{stats.offers}</p>
                        </div>
                    </div>

                    <div className="mt-8">
                        {loading ? (
                            <p className="text-slate-500">Loading your applications...</p>
                        ) : jobs.length === 0 ? (
                            <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-8 text-center text-slate-600">
                                <p className="text-lg font-medium">No jobs added yet.</p>
                                <p className="mt-2">Start by adding your first application.</p>
                            </div>
                        ) : (
                            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                                {jobs.map((job) => (
                                    <JobCard key={job._id} job={job} onDelete={deleteJob} />
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Dashboard;