import { useEffect, useState } from "react";
import { Search, MapPin, Filter } from "lucide-react";
import toast from "react-hot-toast";
import { getJobs } from "../../services/jobService";
import { applyJob } from "../../services/applicationService";
import { getApplications } from "../../services/applicationService";
import JobCard from "../../components/JobCard";
import { getUser } from "../../utils/helpers";
import { JOB_TYPES } from "../../utils/constants";

export default function JobList() {
  const [jobs, setJobs] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [appliedIds, setAppliedIds] = useState([]);
  const [search, setSearch] = useState("");
  const [locationFilter, setLocationFilter] = useState("");
  const [typeFilter, setTypeFilter] = useState("");
  const [loading, setLoading] = useState(true);
  const user = getUser();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [jobsRes, appsRes] = await Promise.all([
          getJobs(),
          user ? getApplications() : Promise.resolve({ data: [] }),
        ]);
        setJobs(jobsRes.data);
        setFiltered(jobsRes.data);
        const ids = appsRes.data.map((a) => a.job?._id || a.job);
        setAppliedIds(ids);
      } catch {
        toast.error("Failed to load jobs");
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  useEffect(() => {
    let result = jobs;
    if (search) result = result.filter((j) => j.title?.toLowerCase().includes(search.toLowerCase()) || j.description?.toLowerCase().includes(search.toLowerCase()));
    if (locationFilter) result = result.filter((j) => j.location?.toLowerCase().includes(locationFilter.toLowerCase()));
    if (typeFilter) result = result.filter((j) => j.jobType === typeFilter);
    setFiltered(result);
  }, [search, locationFilter, typeFilter, jobs]);

  const handleApply = async (jobId) => {
    if (!user) return toast.error("Please login to apply");
    try {
      await applyJob({ jobId });
      setAppliedIds((prev) => [...prev, jobId]);
      toast.success("Application submitted!");
    } catch (err) {
      toast.error(err.response?.data?.message || "Already applied or error");
    }
  };

  return (
    <div>
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Find Your Dream Job</h1>
        <p className="text-gray-500 text-sm mt-1">{filtered.length} opportunities available</p>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 mb-6 flex flex-wrap gap-3">
        <div className="flex-1 min-w-48 relative">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            placeholder="Search jobs, skills..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2 text-sm border border-gray-200 rounded-xl bg-gray-50 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:bg-white transition-all"
          />
        </div>
        <div className="relative min-w-40">
          <MapPin size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            placeholder="Location"
            value={locationFilter}
            onChange={(e) => setLocationFilter(e.target.value)}
            className="w-full pl-9 pr-4 py-2 text-sm border border-gray-200 rounded-xl bg-gray-50 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:bg-white transition-all"
          />
        </div>
        <div className="relative min-w-40">
          <Filter size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <select
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
            className="w-full pl-9 pr-4 py-2 text-sm border border-gray-200 rounded-xl bg-gray-50 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:bg-white transition-all appearance-none"
          >
            <option value="">All Types</option>
            {JOB_TYPES.map((t) => (
              <option key={t} value={t} className="capitalize">{t}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Job Grid */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="bg-white rounded-2xl border border-gray-100 p-5 animate-pulse">
              <div className="h-4 bg-gray-200 rounded w-3/4 mb-3" />
              <div className="h-3 bg-gray-100 rounded w-1/2 mb-4" />
              <div className="h-3 bg-gray-100 rounded w-full mb-2" />
              <div className="h-3 bg-gray-100 rounded w-5/6" />
            </div>
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <div className="text-center py-16 text-gray-400">
          <Search size={40} className="mx-auto mb-3 opacity-30" />
          <p className="font-medium">No jobs found</p>
          <p className="text-sm">Try adjusting your filters</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((job) => (
            <JobCard
              key={job._id}
              job={job}
              onApply={user?.role === "seeker" ? handleApply : null}
              applied={appliedIds.includes(job._id)}
            />
          ))}
        </div>
      )}
    </div>
  );
}
