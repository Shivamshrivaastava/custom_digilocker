/* eslint-disable no-unused-vars */
import { useEffect, useState } from "react";
import { api } from "../api/axios";
import { useAuth } from "../context/AuthContext";
import { Upload, Trash2, Download } from "lucide-react";
import { motion } from "framer-motion";

export default function Dashboard() {
  const { user } = useAuth();
  const [files, setFiles] = useState([]);

  const refresh = async () => {
    const { data } = await api.get("/locker/files");
    setFiles(data);
  };

  useEffect(() => {
    refresh();
  }, []);

  const upload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const fd = new FormData();
    fd.append("file", file);
    await api.post("/locker/upload", fd, {
      headers: { "Content-Type": "multipart/form-data" },
    });
    await refresh();
  };

  const download = (id) => {
    window.location = `${import.meta.env.VITE_API_URL}/locker/files/${id}/download`;
  };

  const remove = async (id) => {
    await api.delete(`/locker/files/${id}`);
    await refresh();
  };

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-4xl mx-auto bg-white rounded-xl shadow-lg p-8"
      >
        <h2 className="text-2xl font-semibold text-gray-800 mb-2">
          Welcome, {user?.firstName || user?.email}
        </h2>
        <p className="text-gray-500 mb-6">
          Your secure DigiLocker for personal document storage
        </p>

        <div className="flex items-center justify-between mb-6">
          <label className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-md cursor-pointer hover:bg-blue-700 transition">
            <Upload className="w-4 h-4" />
            Upload File
            <input type="file" onChange={upload} className="hidden" />
          </label>
          <p className="text-sm text-gray-500">
            Total Files: {files.length}
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border border-gray-200 rounded-lg">
            <thead className="bg-gray-100 text-gray-700">
              <tr>
                <th className="p-3">File Name</th>
                <th className="p-3 text-right">Size (KB)</th>
                <th className="p-3 text-center">Actions</th>
              </tr>
            </thead>
            <tbody>
              {files.map((f) => (
                <tr
                  key={f._id}
                  className="border-t hover:bg-gray-50 transition-colors"
                >
                  <td className="p-3">{f.originalName}</td>
                  <td className="p-3 text-right">{Math.round(f.size / 1024)}</td>
                  <td className="p-3 text-center flex justify-center gap-3">
                    <button
                      onClick={() => download(f._id)}
                      className="text-blue-600 hover:text-blue-800 transition"
                    >
                      <Download className="w-5 h-5" />
                    </button>
                    <button
                      onClick={() => remove(f._id)}
                      className="text-red-600 hover:text-red-800 transition"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </td>
                </tr>
              ))}
              {files.length === 0 && (
                <tr>
                  <td
                    colSpan="3"
                    className="text-center text-gray-500 py-6 italic"
                  >
                    No files uploaded yet.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </motion.div>
    </div>
  );
}
