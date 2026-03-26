import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Briefcase, Search, CheckCircle, XCircle, Clock } from "lucide-react";
import toast from "react-hot-toast";
import { getApplications } from "../../services/applicationService";
import { formatDate } from "../../utils/helpers";
import { STATUS_COLORS } from "../../utils/constants";
import { getUser } from "../../utils/helpers";

const statusIcons = {
  applied: <Clock size={14} className="text-blue-500" />,
  shortlisted: <CheckCircle size={14} className="text-green-500" />,
  rejected: <XCircle size={14} className="text-red-500" />,
};

export default function SeekerDashboard() {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const user = getUser();

  useEffect(() => {
    getApplications()
      .then((res) => {
        const mine = res.data.filter((a) => a.user?._id === user?._id || a.user === user?._id);
        setApplications(mine);
      })
      .catch(() => toast.error("Failed to load applications"))
      .finally(() => setLoading(false));
  }, []);

  const counts = {
    applied: applications.filter((a) => a.status === "applied").length,
    shortlisted: applications.filter((a) => a.status === "shortlisted").length,
    rejected: applications.filter((a) => a.status === "rejected").length,
  };

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">My Dashboard</h1>
        <p className="text-gray-500 text-sm mt-1">Track your job applications</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4 mb-8">
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 text-center">
          <p className="text-2xl font-bold text-blue-600">{counts.applied}</p>
          <p className="text-xs text-gray-500 mt-1">Applied</p>
        </div>
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 text-center">
          <p className="text-2xl font-bold text-green-600">{counts.shortlisted}</p>
          <p className="text-xs text-gray-500 mt-1">Shortlisted</p>
        </div>
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 text-center">
          <p className="text-2xl font-bold text-red-500">{counts.rejected}</p>
          <p className="text-xs text-gray-500 mt-1">Rejected</p>
        </div>
      </div>

      {/* Applications */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="px-5 py-4 border-b border-gray-100 flex items-center justify-between">
          <h2 className="font-semibold text-gray-900">My Applications</h2>
          <Link to="/jobs" className="text-sm text-indigo-600 hover:underline flex items-center gap-1">
            <Search size={14} /> Browse Jobs
          </Link>
        </div>

        {loading ? (
          <div className="p-5 space-y-3">
            {[...Array(4)].map((_, i) => <div key={i} className="h-14 bg-gray-100 rounded-xl animate-pulse" />)}
          </div>
        ) : applications.length === 0 ? (
          <div className="text-center py-14 text-gray-400">
            <Briefcase size={36} className="mx-auto mb-2 opacity-30" />
            <p className="font-medium">No applications yet</p>
            <Link to="/jobs" className="text-indigo-600 text-sm hover:underline mt-1 inline-block">Start applying</Link>
          </div>
        ) : (
          <div className="divide-y divide-gray-50">
            {applications.map((app) => (
              <div key={app._id} className="px-5 py-4 flex items-center justify-between hover:bg-gray-50 transition-colors">
                <div>
                  <p className="font-medium text-gray-900">{app.job?.title || "Job"}</p>
                  <p className="text-sm text-gray-500">{app.job?.company?.name || ""} • {formatDate(app.createdAt)}</p>
                </div>
                <span className={`flex items-center gap-1.5 text-xs px-3 py-1 rounded-full font-medium capitalize ${STATUS_COLORS[app.status]}`}>
                  {statusIcons[app.status]} {app.status}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
