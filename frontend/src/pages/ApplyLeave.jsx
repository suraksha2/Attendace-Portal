import { useState, useEffect } from 'react';
import api from '../services/api';

export default function ApplyLeave() {
  const [leaveTypes, setLeaveTypes] = useState([]);
  const [myLeaves, setMyLeaves] = useState([]);
  const [leaveTypeId, setLeaveTypeId] = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [reason, setReason] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);

  useEffect(() => {
    fetchLeaveTypes();
    fetchMyLeaves();
  }, []);

  const fetchLeaveTypes = async () => {
    try {
      const res = await api.get('/leave-types');
      setLeaveTypes(res.data.leaveTypes);
    } catch (err) {
      setError('Failed to fetch leave types');
    } finally {
      setFetching(false);
    }
  };

  const fetchMyLeaves = async () => {
    try {
      const res = await api.get('/leaves/my-leaves');
      setMyLeaves(res.data.leaveRequests);
    } catch (err) {
      console.error('Failed to fetch my leaves');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setMessage('');
    setLoading(true);

    try {
      const res = await api.post('/leaves/apply-leave', {
        leaveTypeId,
        startDate,
        endDate,
        reason,
      });
      setMessage('Leave request submitted successfully');
      setLeaveTypeId('');
      setStartDate('');
      setEndDate('');
      setReason('');
      fetchMyLeaves();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to submit leave request');
    } finally {
      setLoading(false);
    }
  };

  if (fetching) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 p-6">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-slate-800 mb-6">Leave Management</h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white shadow-lg rounded-2xl p-6">
            <h2 className="text-xl font-semibold text-slate-800 mb-4">Apply for Leave</h2>
            {message && (
              <div className="bg-green-50 text-green-600 p-4 rounded-lg mb-4">{message}</div>
            )}
            {error && (
              <div className="bg-red-50 text-red-600 p-4 rounded-lg mb-4">{error}</div>
            )}

            <form onSubmit={handleSubmit}>
              <div className="mb-4">
                <label htmlFor="leaveType" className="block text-sm font-medium text-slate-700 mb-1">
                  Leave Type
                </label>
                <select
                  id="leaveType"
                  value={leaveTypeId}
                  onChange={(e) => setLeaveTypeId(e.target.value)}
                  className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  required
                >
                  <option value="">Select leave type</option>
                  {leaveTypes.map((type) => (
                    <option key={type.id} value={type.id}>
                      {type.name} (Annual: {type.annualQuota})
                    </option>
                  ))}
                </select>
              </div>

              <div className="mb-4">
                <label htmlFor="startDate" className="block text-sm font-medium text-slate-700 mb-1">
                  Start Date
                </label>
                <input
                  type="date"
                  id="startDate"
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                  className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  required
                />
              </div>

              <div className="mb-4">
                <label htmlFor="endDate" className="block text-sm font-medium text-slate-700 mb-1">
                  End Date
                </label>
                <input
                  type="date"
                  id="endDate"
                  value={endDate}
                  onChange={(e) => setEndDate(e.target.value)}
                  className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  required
                />
              </div>

              <div className="mb-6">
                <label htmlFor="reason" className="block text-sm font-medium text-slate-700 mb-1">
                  Reason
                </label>
                <textarea
                  id="reason"
                  value={reason}
                  onChange={(e) => setReason(e.target.value)}
                  rows="3"
                  className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 disabled:bg-blue-300 transition-colors"
              >
                {loading ? 'Submitting...' : 'Submit Leave Request'}
              </button>
            </form>
          </div>

          <div className="bg-white shadow-lg rounded-2xl p-6">
            <h2 className="text-xl font-semibold text-slate-800 mb-4">My Leave History</h2>
            {myLeaves.length === 0 ? (
              <p className="text-slate-500">No leave requests found</p>
            ) : (
              <div className="space-y-3">
                {myLeaves.map((leave) => (
                  <div key={leave.id} className="border border-slate-200 rounded-lg p-4">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <p className="font-medium text-slate-800">{leave.leaveType?.name}</p>
                        <p className="text-sm text-slate-600">
                          {leave.startDate} to {leave.endDate}
                        </p>
                      </div>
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
                    </div>
                    {leave.reason && (
                      <p className="text-sm text-slate-600 mt-2">Reason: {leave.reason}</p>
                    )}
                    {leave.managerRemark && (
                      <p className="text-sm text-slate-600 mt-2">
                        Manager Remark: {leave.managerRemark}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
