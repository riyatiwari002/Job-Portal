import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Briefcase, MapPin, DollarSign, Clock, Star, Plus, X } from "lucide-react";
import toast from "react-hot-toast";
import { createJob } from "../../services/jobService";
import Input from "../../components/Input";
import Button from "../../components/Button";
import { JOB_TYPES } from "../../utils/constants";

export default function CreateJob() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    title: "", description: "", location: "", salary: "",
    jobType: "full-time", experience: "", skills: [],
  });
  const [skillInput, setSkillInput] = useState("");
  const [loading, setLoading] = useState(false);

  const addSkill = () => {
    const s = skillInput.trim();
    if (s && !form.skills.includes(s)) {
      setForm({ ...form, skills: [...form.skills, s] });
      setSkillInput("");
    }
  };

  const removeSkill = (s) => setForm({ ...form, skills: form.skills.filter((x) => x !== s) });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await createJob({ ...form, salary: Number(form.salary), experience: Number(form.experience) });
      toast.success("Job posted successfully!");
      navigate("/recruiter");
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to create job");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Post a New Job</h1>
        <p className="text-gray-500 text-sm mt-1">Fill in the details to attract the right candidates</p>
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
        <form onSubmit={handleSubmit}>
          <Input label="Job Title" placeholder="e.g. Senior React Developer" icon={Briefcase}
            value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} required />
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
            <textarea
              placeholder="Describe the role, responsibilities, and requirements..."
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              rows={4}
              required
              className="w-full px-4 py-2.5 border border-gray-200 rounded-xl bg-gray-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-transparent transition-all text-sm resize-none"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <Input label="Location" placeholder="e.g. Mumbai, Remote" icon={MapPin}
              value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} required />
            <Input label="Salary (₹/year)" type="number" placeholder="e.g. 800000" icon={DollarSign}
              value={form.salary} onChange={(e) => setForm({ ...form, salary: e.target.value })} required />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-1">Job Type</label>
              <select value={form.jobType} onChange={(e) => setForm({ ...form, jobType: e.target.value })}
                className="w-full px-4 py-2.5 border border-gray-200 rounded-xl bg-gray-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-400 text-sm">
                {JOB_TYPES.map((t) => <option key={t} value={t} className="capitalize">{t}</option>)}
              </select>
            </div>
            <Input label="Experience (years)" type="number" placeholder="e.g. 2" icon={Star}
              value={form.experience} onChange={(e) => setForm({ ...form, experience: e.target.value })} required />
          </div>

          {/* Skills */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-1">Required Skills</label>
            <div className="flex gap-2 mb-2">
              <input
                placeholder="Add a skill (e.g. React)"
                value={skillInput}
                onChange={(e) => setSkillInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), addSkill())}
                className="flex-1 px-4 py-2 border border-gray-200 rounded-xl bg-gray-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-400 text-sm"
              />
              <Button type="button" onClick={addSkill} variant="secondary">
                <Plus size={16} />
              </Button>
            </div>
            <div className="flex flex-wrap gap-2">
              {form.skills.map((s) => (
                <span key={s} className="flex items-center gap-1 bg-indigo-50 text-indigo-600 text-xs px-3 py-1 rounded-full">
                  {s}
                  <button type="button" onClick={() => removeSkill(s)}><X size={12} /></button>
                </span>
              ))}
            </div>
          </div>

          <div className="flex gap-3">
            <Button type="button" variant="secondary" onClick={() => navigate(-1)} className="flex-1">Cancel</Button>
            <Button type="submit" disabled={loading} className="flex-1">
              {loading ? "Posting..." : "Post Job"}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
