import React, { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import api from "../api/axios";

const statusOptions = ["Pending", "Approved", "Rejected"];

const AdminDashboard = () => {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [feedback, setFeedback] = useState("");
  const [updatingId, setUpdatingId] = useState(null);

  const fetchRequests = async () => {
    setLoading(true);
    setFeedback("");
    try {
      const res = await api.get("/sessions");
      setRequests(res.data);
    } catch (err) {
      console.error("Error fetching sessions:", err);
      setFeedback(err.response?.data?.error || "Failed to load session requests.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRequests();
  }, []);

  const handleUpdate = async (id, status, counselor, meetingLink) => {
    setUpdatingId(id);
    setFeedback("");
    try {
      const updateData = { status };
      if (counselor) updateData.counselor = counselor;
      if (meetingLink) updateData.meetingLink = meetingLink;
      
      await api.patch(`/sessions/${id}`, updateData);
      setFeedback("Session updated successfully!");
      
      // Refresh the list
      await fetchRequests();
    } catch (err) {
      console.error("Error updating session:", err);
      setFeedback(err.response?.data?.error || "Failed to update session. Please try again.");
    } finally {
      setUpdatingId(null);
    }
  };

  return (
    <div className="min-h-screen bg-[#f6fafb] text-[#373747]">
      <Navbar />
      <div className="max-w-5xl mx-auto px-4 py-10">
        <h1 className="text-3xl font-bold mb-6">Admin Dashboard</h1>
        {feedback && <div className="mb-4 text-[#7a88a8]">{feedback}</div>}
        <div className="bg-white rounded-xl shadow-md p-6">
          {loading ? (
            <div>Loading...</div>
          ) : requests.length === 0 ? (
            <div className="text-[#7a88a8]">No session requests found.</div>
          ) : (
            <div className="overflow-x-auto">
              <table className="min-w-full text-sm">
                <thead>
                  <tr className="bg-[#c2d9d8] text-[#373747]">
                    <th className="p-2 text-left">User</th>
                    <th className="p-2 text-left">Date</th>
                    <th className="p-2 text-left">Time Slot</th>
                    <th className="p-2 text-left">Description</th>
                    <th className="p-2 text-left">Status</th>
                    <th className="p-2 text-left">Counselor</th>
                    <th className="p-2 text-left">Meeting Link</th>
                    <th className="p-2 text-left">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {requests.map((req) => (
                    <tr key={req._id} className="border-b last:border-0">
                      <td className="p-2">{req.userId?.name || req.userId?.email || "-"}</td>
                      <td className="p-2">{new Date(req.date).toLocaleDateString()}</td>
                      <td className="p-2">{req.timeSlot}</td>
                      <td className="p-2 max-w-xs truncate">{req.description || <span className="text-[#7a88a8]">-</span>}</td>
                      <td className="p-2">
                        <select
                          className="border rounded px-2 py-1"
                          value={req.status}
                          onChange={e => handleUpdate(req._id, e.target.value, req.counselor, req.meetingLink)}
                          disabled={updatingId === req._id}
                        >
                          {statusOptions.map(opt => <option key={opt} value={opt}>{opt}</option>)}
                        </select>
                      </td>
                      <td className="p-2">
                        <input
                          className="border rounded px-2 py-1 w-32"
                          value={req.counselor || ""}
                          onChange={e => handleUpdate(req._id, req.status, e.target.value, req.meetingLink)}
                          placeholder="Assign counselor"
                          disabled={updatingId === req._id}
                        />
                      </td>
                      <td className="p-2">
                        <input
                          className="border rounded px-2 py-1 w-40"
                          value={req.meetingLink || ""}
                          onChange={e => handleUpdate(req._id, req.status, req.counselor, e.target.value)}
                          placeholder="Meeting link"
                          disabled={updatingId === req._id}
                        />
                        {req.meetingLink && (
                          <a href={req.meetingLink} className="ml-2 text-blue-600 underline" target="_blank" rel="noopener noreferrer">Join</a>
                        )}
                      </td>
                      <td className="p-2">
                        <button
                          className="bg-[#373747] text-white px-3 py-1 rounded hover:bg-[#7a88a8] text-xs"
                          onClick={() => handleUpdate(req._id, req.status, req.counselor, req.meetingLink)}
                          disabled={updatingId === req._id}
                        >
                          {updatingId === req._id ? "Saving..." : "Save"}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard; 