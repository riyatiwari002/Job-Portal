import { MapPin, DollarSign, Briefcase, Clock } from "lucide-react";
import { formatSalary, formatDate } from "../utils/helpers";
import Button from "./Button";

export default function JobCard({ job, onApply, applied = false }) {
  const typeColors = {
    "full-time": "bg-emerald-100 text-emerald-700",
    "part-time": "bg-amber-100 text-amber-700",
    internship: "bg-purple-100 text-purple-700",
  };

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-all duration-200 p-5 flex flex-col gap-3">
      <div className="flex items-start justify-between">
        <div>
          <h3 className="font-semibold text-gray-900 text-base">{job.title}</h3>
          <p className="text-sm text-gray-500 mt-0.5">
            {job.company?.name || "Company"}
          </p>
        </div>
        {job.jobType && (
          <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${typeColors[job.jobType] || "bg-gray-100 text-gray-600"}`}>
            {job.jobType}
          </span>
        )}
      </div>

      <p className="text-sm text-gray-600 line-clamp-2">{job.description}</p>

      <div className="flex flex-wrap gap-3 text-xs text-gray-500">
        {job.location && (
          <span className="flex items-center gap-1">
            <MapPin size={12} /> {job.location}
          </span>
        )}
        {job.salary && (
          <span className="flex items-center gap-1">
            <DollarSign size={12} /> {formatSalary(job.salary)}
          </span>
        )}
        {job.experience !== undefined && (
          <span className="flex items-center gap-1">
            <Briefcase size={12} /> {job.experience}+ yrs
          </span>
        )}
        {job.createdAt && (
          <span className="flex items-center gap-1">
            <Clock size={12} /> {formatDate(job.createdAt)}
          </span>
        )}
      </div>

      {job.skills?.length > 0 && (
        <div className="flex flex-wrap gap-1.5">
          {job.skills.slice(0, 4).map((s) => (
            <span key={s} className="bg-indigo-50 text-indigo-600 text-xs px-2 py-0.5 rounded-full">
              {s}
            </span>
          ))}
          {job.skills.length > 4 && (
            <span className="text-xs text-gray-400">+{job.skills.length - 4} more</span>
          )}
        </div>
      )}

      {onApply && (
        <Button
          onClick={() => onApply(job._id)}
          disabled={applied}
          variant={applied ? "secondary" : "primary"}
          className="w-full mt-1"
        >
          {applied ? "✓ Applied" : "Apply Now"}
        </Button>
      )}
    </div>
  );
}
