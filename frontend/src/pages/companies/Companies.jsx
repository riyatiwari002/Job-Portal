import { useEffect, useState } from "react";
import { Building2, Globe, Plus } from "lucide-react";
import toast from "react-hot-toast";
import { getCompanies, createCompany } from "../../services/companyService";
import Button from "../../components/Button";
import Input from "../../components/Input";
import { getUser } from "../../utils/helpers";
import { ROLES } from "../../utils/constants";

export default function Companies() {
  const [companies, setCompanies] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ name: "", description: "", website: "" });
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const user = getUser();

  useEffect(() => {
    getCompanies()
      .then((res) => setCompanies(res.data))
      .catch(() => toast.error("Failed to load companies"))
      .finally(() => setLoading(false));
  }, []);

  const handleCreate = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const res = await createCompany(form);
      setCompanies((prev) => [...prev, res.data]);
      setForm({ name: "", description: "", website: "" });
      setShowForm(false);
      toast.success("Company created!");
    } catch {
      toast.error("Failed to create company");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Companies</h1>
          <p className="text-gray-500 text-sm mt-1">{companies.length} companies on HireHub</p>
        </div>
        {user?.role === ROLES.RECRUITER && (
          <Button onClick={() => setShowForm(!showForm)}>
            <span className="flex items-center gap-2"><Plus size={16} /> Add Company</span>
          </Button>
        )}
      </div>

      {/* Create Form */}
      {showForm && (
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 mb-6">
          <h2 className="font-semibold text-gray-900 mb-4">Add New Company</h2>
          <form onSubmit={handleCreate}>
            <Input label="Company Name" placeholder="e.g. Acme Corp" icon={Building2}
              value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
              <textarea placeholder="What does your company do?" value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })} rows={3}
                className="w-full px-4 py-2.5 border border-gray-200 rounded-xl bg-gray-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-400 text-sm resize-none" />
            </div>
            <Input label="Website" placeholder="https://example.com" icon={Globe}
              value={form.website} onChange={(e) => setForm({ ...form, website: e.target.value })} />
            <div className="flex gap-3">
              <Button type="button" variant="secondary" onClick={() => setShowForm(false)} className="flex-1">Cancel</Button>
              <Button type="submit" disabled={submitting} className="flex-1">{submitting ? "Creating..." : "Create"}</Button>
            </div>
          </form>
        </div>
      )}

      {/* Companies Grid */}
      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {[...Array(6)].map((_, i) => <div key={i} className="h-32 bg-white rounded-2xl animate-pulse" />)}
        </div>
      ) : companies.length === 0 ? (
        <div className="text-center py-16 text-gray-400">
          <Building2 size={40} className="mx-auto mb-3 opacity-30" />
          <p>No companies yet</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {companies.map((c) => (
            <div key={c._id} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 hover:shadow-md transition-all">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 bg-gradient-to-br from-violet-100 to-indigo-100 rounded-xl flex items-center justify-center">
                  <Building2 size={18} className="text-indigo-600" />
                </div>
                <h3 className="font-semibold text-gray-900">{c.name}</h3>
              </div>
              {c.description && <p className="text-sm text-gray-500 line-clamp-2 mb-3">{c.description}</p>}
              {c.website && (
                <a href={c.website} target="_blank" rel="noreferrer"
                  className="flex items-center gap-1 text-xs text-indigo-600 hover:underline">
                  <Globe size={12} /> {c.website}
                </a>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
