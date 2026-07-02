import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import API from "../services/api";
import Navbar from "../components/Navbar";
import JobForm from "../components/JobForm";

function EditJob() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [job, setJob] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchJob();
    }, [id]);

    const fetchJob = async () => {
        try {
            const res = await API.get(`/jobs/${id}`);
            setJob(res.data);
        } catch (error) {
            console.log(error);
            alert("Failed to fetch job");
        } finally {
            setLoading(false);
        }
    };

    const handleSubmit = async (data) => {
        try {
            await API.put(`/jobs/${id}`, data);
            navigate("/dashboard");
        } catch (error) {
            console.log(error);
            alert("Failed to update job");
        }
    };

    return (
        <div className="min-h-screen bg-slate-50 text-slate-900">
            <Navbar />
            <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
                <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
                    <p className="text-sm font-semibold uppercase tracking-[0.3em] text-indigo-500">Update application</p>
                    <h2 className="mt-2 text-3xl font-semibold">Edit job details</h2>
                    <p className="mt-2 max-w-2xl text-slate-600">Fine-tune the progress of this opportunity as it evolves.</p>
                    <div className="mt-6">
                        {loading ? <p className="text-slate-500">Loading...</p> : job ? <JobForm onSubmit={handleSubmit} initialData={job} /> : <p className="text-rose-500">Job not found.</p>}
                    </div>
                </div>
            </div>
        </div>
    );
}

export default EditJob;