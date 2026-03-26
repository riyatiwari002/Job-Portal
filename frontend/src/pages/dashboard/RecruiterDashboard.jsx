import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Plus, Briefcase, Users, FileText } from "lucide-react";
import toast from "react-hot-toast";
import { getJobs } from "../../services/jobService";
import { getApplications, updateStatus } from "../../services/applicationService";
import { formatDate, formatSalary } from "../../utils/helpers";
import { STATUS_COLORS } from "../../utils/constants";
import Button from "../../components/Button";

export default function RecruiterDashboard() {
  const [jobs, setJobs] = useState([]);
  const [applications, setApplications] = useState([]);
  const [tab, setTab] = useState("jobs");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([getJobs(), getApplications()])
      .then(([j, a]) => {
        setJobs(j.data);
        setApplications(a.data);
      })
      .catch(() => toast.error("Failed to load data"))
      .finally(() => setLoading(false));
  }, []);

  const handleStatusChange = async (id, status) => {
    try {
      await updateStatus(id, { status });
      setApplications((prev) => prev.map((a) => a._id === id ? { ...a, status } : a));
      toast.success(`Status updated to ${status}`);
    } catch {
      toast.error("Failed to update status");
    }
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Recruiter Dashboard</h1>
          <p className="text-gray-500 text-sm mt-1">Manage your job postings and applications</p>
        </div>
        <Link to="/jobs/create">
          <Button>
            <span className="flex items-center gap-2"><Plus size={16} /> Post Job</span>
          </Button>
        </Link>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 flex items-center gap-3">
          <div className="w-10 h-10 bg-indigo-100 rounded-xl flex items-center justify-center">
            <Briefcase size={18} className="text-indigo-600" />
          </div>
          <div>
            <p className="text-xl font-bold text-gray-900">{jobs.length}</p>
            <p className="text-xs text-gray-500">Jobs Posted</p>
          </div>
        </div>
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 flex items-center gap-3">
          <div className="w-10 h-10 bg-emerald-100 rounded-xl flex items-center justify-center">
            <FileText size={18} className="text-emerald-600" />
          </div>
          <div>
            <p className="text-xl font-bold text-gray-900">{applications.length}</p>
            <p className="text-xs text-gray-500">Applications</p>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 bg-gray-100 p-1 rounded-xl w-fit mb-5">
        {["jobs", "applications"].map((t) => (
          <button key={t} onClick={() => setTab(t)}
            className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-all capitalize ${tab === t ? "bg-white shadow text-gray-900" : "text-gray-500 hover:text-gray-700"}`}>
            {t}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="space-y-3">{[...Array(4)].map((_, i) => <div key={i} className="h-16 bg-white rounded-2xl animate-pulse" />)}</div>
      ) : tab === "jobs" ? (
        <div className="space-y-3">
          {jobs.length === 0 ? (
            <div className="text-center py-12 text-gray-400">
              <Briefcase size={36} className="mx-auto mb-2 opacity-30" />
              <p>No jobs posted yet</p>
              <Link to="/jobs/create" className="text-indigo-600 text-sm hover:underline mt-1 inline-block">Post your first job</Link>
            </div>
          ) : jobs.map((job) => (
            <div key={job._id} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 flex items-center justify-between">
              <div>
                <h3 className="font-semibold text-gray-900">{job.title}</h3>
                <p className="text-sm text-gray-500">{job.location} • {formatSalary(job.salary)} • {formatDate(job.createdAt)}</p>
              </div>
              <span className={`text-xs px-2.5 py-1 rounded-full font-medium capitalize ${
                job.jobType === "full-time" ? "bg-emerald-100 text-emerald-700" :
                job.jobType === "part-time" ? "bg-amber-100 text-amber-700" : "bg-purple-100 text-purple-700"
              }`}>{job.jobType}</span>
            </div>
          ))}
        </div>
      ) : (
        <div className="space-y-3">
          {applications.length === 0 ? (
            <div className="text-center py-12 text-gray-400">
              <Users size={36} className="mx-auto mb-2 opacity-30" />
              <p>No applications yet</p>
            </div>
          ) : applications.map((app) => (
            <div key={app._id} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 flex items-center justify-between gap-4">
              <div className="flex-1">
                <p className="font-semibold text-gray-900">{app.user?.name || "Applicant"}</p>
                <p className="text-sm text-gray-500">{app.job?.title || "Job"} • {formatDate(app.createdAt)}</p>
              </div>
              <select
                value={app.status}
                onChange={(e) => handleStatusChange(app._id, e.target.value)}
                className={`text-xs px-3 py-1.5 rounded-lg border font-medium cursor-pointer focus:outline-none ${STATUS_COLORS[app.status]}`}
              >
                <option value="applied">Applied</option>
                <option value="shortlisted">Shortlisted</option>
                <option value="rejected">Rejected</option>
              </select>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
