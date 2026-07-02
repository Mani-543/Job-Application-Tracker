import { useState, useEffect } from "react";

function JobForm({ onSubmit, initialData = {} }) {
    const [formData, setFormData] = useState({
        company: "",
        role: "",
        status: "Applied",
        applicationDate: "",
        interviewDate: "",
        notes: "",
    });

    useEffect(() => {
        if (Object.keys(initialData).length > 0) {
            setFormData({
                company: initialData.company || "",
                role: initialData.role || "",
                status: initialData.status || "Applied",
                applicationDate: initialData.applicationDate ? initialData.applicationDate.substring(0, 10) : "",
                interviewDate: initialData.interviewDate ? initialData.interviewDate.substring(0, 10) : "",
                notes: initialData.notes || "",
            });
        }
    }, [initialData]);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const submitHandler = (e) => {
        e.preventDefault();
        onSubmit(formData);
    };

    return (
        <form className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm" onSubmit={submitHandler}>
            <div className="grid gap-4 md:grid-cols-2">
                <input className="rounded-xl border border-slate-200 px-4 py-3 outline-none transition focus:border-indigo-500" type="text" name="company" placeholder="Company Name" value={formData.company} onChange={handleChange} required />
                <input className="rounded-xl border border-slate-200 px-4 py-3 outline-none transition focus:border-indigo-500" type="text" name="role" placeholder="Job Role" value={formData.role} onChange={handleChange} required />
                <select className="rounded-xl border border-slate-200 px-4 py-3 outline-none transition focus:border-indigo-500" name="status" value={formData.status} onChange={handleChange}>
                    <option>Applied</option>
                    <option>Interview</option>
                    <option>Offer</option>
                    <option>Rejected</option>
                </select>
                <input className="rounded-xl border border-slate-200 px-4 py-3 outline-none transition focus:border-indigo-500" type="date" name="applicationDate" value={formData.applicationDate} onChange={handleChange} />
                <input className="rounded-xl border border-slate-200 px-4 py-3 outline-none transition focus:border-indigo-500" type="date" name="interviewDate" value={formData.interviewDate} onChange={handleChange} />
            </div>
            <textarea className="min-h-32 w-full rounded-xl border border-slate-200 px-4 py-3 outline-none transition focus:border-indigo-500" name="notes" rows="4" placeholder="Notes" value={formData.notes} onChange={handleChange} />
            <button className="rounded-xl bg-indigo-600 px-4 py-3 font-semibold text-white transition hover:bg-indigo-500" type="submit">Save Job</button>
        </form>
    );
}

export default JobForm;