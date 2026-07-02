import { Link } from "react-router-dom";

const statusStyles = {
    Applied: "bg-sky-500/10 text-sky-700",
    Interview: "bg-amber-500/10 text-amber-700",
    Offer: "bg-emerald-500/10 text-emerald-700",
    Rejected: "bg-rose-500/10 text-rose-700",
};

function JobCard({ job, onDelete }) {
    return (
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
            <div className="flex items-start justify-between gap-3">
                <div>
                    <h3 className="text-lg font-semibold text-slate-900">{job.company}</h3>
                    <p className="mt-1 text-sm text-slate-500">{job.role}</p>
                </div>
                <span className={`rounded-full px-3 py-1 text-sm font-medium ${statusStyles[job.status] || "bg-slate-100 text-slate-700"}`}>
                    {job.status}
                </span>
            </div>

            <div className="mt-4 space-y-2 text-sm text-slate-600">
                <p><span className="font-medium text-slate-900">Applied:</span> {new Date(job.applicationDate).toLocaleDateString()}</p>
                <p><span className="font-medium text-slate-900">Interview:</span> {job.interviewDate ? new Date(job.interviewDate).toLocaleDateString() : "—"}</p>
                {job.notes && <p className="rounded-xl bg-slate-50 p-3 text-slate-600">{job.notes}</p>}
            </div>

            <div className="mt-6 flex gap-3">
                <Link className="flex-1 rounded-xl border border-slate-200 px-3 py-2 text-center text-sm font-semibold text-slate-700 transition hover:border-indigo-500 hover:text-indigo-600" to={`/edit-job/${job._id}`}>
                    Edit
                </Link>
                <button className="flex-1 rounded-xl bg-rose-500 px-3 py-2 text-sm font-semibold text-white transition hover:bg-rose-600" onClick={() => onDelete(job._id)}>
                    Delete
                </button>
            </div>
        </div>
    );
}

export default JobCard;