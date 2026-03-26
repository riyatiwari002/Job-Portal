import { Outlet } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import Navbar from "../components/Navbar";
import { useSocket } from "../hooks/useSocket";

export default function MainLayout() {
  const { lastMsg } = useSocket();

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar lastMsg={lastMsg} />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <Outlet />
      </main>
      <Toaster position="top-right" toastOptions={{ className: "text-sm font-medium" }} />
    </div>
  );
}
