import { useEffect, useState } from 'react';
import api from '../services/api';

export default function LeaveApproval() {
  const [leaves, setLeaves] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [selectedLeave, setSelectedLeave] = useState(null);
  const [remark, setRemark] = useState('');

  useEffect(() => {
    fetchLeaves();
  }, []);

  const fetchLeaves = async () => {
    try {
      const res = await api.get('/leaves/team-leaves');
      setLeaves(res.data.leaveRequests);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch leave requests');
    } finally {
      setLoading(false);
    }
  };

  const handleApproveReject = (leave, status) => {
    setSelectedLeave({ ...leave, actionStatus: status });
    setRemark('');
    setShowModal(true);
  };

  const confirmAction = async () => {
    try {
      await api.patch(`/leaves/${selectedLeave.id}/approve-reject`, {
        status: selectedLeave.actionStatus,
        managerRemark: remark,
      });
      setShowModal(false);
      setSelectedLeave(null);
      setRemark('');
      fetchLeaves();
    } catch (err) {
      setError(err.response?.data?.message || 'Action failed');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 p-6">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold text-slate-800 mb-6">Leave Approval</h1>

        {error && <div className="bg-red-50 text-red-600 p-4 rounded-lg mb-4">{error}</div>}

        <div className="bg-white shadow-lg rounded-2xl overflow-hidden">
          <table className="w-full">
            <thead className="bg-slate-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                  Employee
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                  Leave Type
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                  Dates
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                  Reason
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {leaves.length === 0 ? (
                <tr>
                  <td colSpan="6" className="px-6 py-4 text-center text-slate-500">
                    No leave requests found
                  </td>
                </tr>
              ) : (
                leaves.map((leave) => (
                  <tr key={leave.id}>
                    <td className="px-6 py-4 whitespace-nowrap text-slate-700">
                      {leave.user?.name}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-slate-700">
                      {leave.leaveType?.name}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-slate-700">
                      {leave.startDate} to {leave.endDate}
                    </td>
                    <td className="px-6 py-4 text-slate-700 max-w-xs truncate">{leave.reason || '-'}</td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span
                        className={`px-2 py-1 rounded-full text-xs font-medium ${
                          leave.status === 'APPROVED'
                            ? 'bg-green-100 text-green-800'
                            : leave.status === 'REJECTED'
                            ? 'bg-red-100 text-red-800'
                            : 'bg-yellow-100 text-yellow-800'
                        }`}
                      >
                        {leave.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      {leave.status === 'PENDING' && (
                        <div className="flex gap-2">
                          <button
                            onClick={() => handleApproveReject(leave, 'APPROVED')}
                            className="bg-green-600 text-white px-3 py-1 rounded text-sm hover:bg-green-700"
                          >
                            Approve
                          </button>
                          <button
                            onClick={() => handleApproveReject(leave, 'REJECTED')}
                            className="bg-red-600 text-white px-3 py-1 rounded text-sm hover:bg-red-700"
                          >
                            Reject
                          </button>
                        </div>
                      )}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {showModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
            <div className="bg-white rounded-2xl p-6 max-w-md w-full">
              <h2 className="text-2xl font-bold text-slate-800 mb-4">
                {selectedLeave?.actionStatus === 'APPROVED' ? 'Approve' : 'Reject'} Leave
              </h2>
              <div className="mb-4">
                <p className="text-slate-600 mb-2">
                  <strong>Employee:</strong> {selectedLeave?.user?.name}
                </p>
                <p className="text-slate-600 mb-2">
                  <strong>Dates:</strong> {selectedLeave?.startDate} to {selectedLeave?.endDate}
                </p>
                <p className="text-slate-600">
                  <strong>Reason:</strong> {selectedLeave?.reason || '-'}
                </p>
              </div>
              <div className="mb-4">
                <label className="block text-sm font-medium text-slate-700 mb-1">Remark</label>
                <textarea
                  value={remark}
                  onChange={(e) => setRemark(e.target.value)}
                  rows="3"
                  className="w-full px-4 py-2 border border-slate-300 rounded-lg"
                  placeholder="Enter your remark..."
                />
              </div>
              <div className="flex gap-2">
                <button
                  onClick={confirmAction}
                  className="flex-1 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700"
                >
                  Confirm
                </button>
                <button
                  onClick={() => {
                    setShowModal(false);
                    setSelectedLeave(null);
                    setRemark('');
                  }}
                  className="flex-1 bg-slate-300 text-slate-700 py-2 rounded-lg hover:bg-slate-400"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
