import { useNavigate } from "react-router-dom";
import API from "../services/api";
import Navbar from "../components/Navbar";
import JobForm from "../components/JobForm";

function AddJob() {
    const navigate = useNavigate();

    const addJob = async (data) => {
        try {
            await API.post("/jobs", data);
            navigate("/dashboard");
        } catch (error) {
            alert(error.response?.data?.message || "Failed to add job");
        }
    };

    return (
        <div className="min-h-screen bg-slate-300 text-slate-900">
            <Navbar />
            <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
                <div className="rounded-3xl border border-slate-300 bg-white p-6 shadow-sm sm:p-8">
                    <p className="sm:text-3xl font-semibold text-indigo-500">New application</p>
                    <h2 className="mt-2 text-2xl font-semibold">Add a job opportunity</h2>
                    <p className="mt-2 max-w-2xl text-slate-600">Capture the details while the opportunity is still fresh.</p>
                    <div className="mt-6">
                        <JobForm onSubmit={addJob} />
                    </div>
                </div>
            </div>
        </div>
    );
}

export default AddJob;