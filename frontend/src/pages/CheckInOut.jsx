import { useState, useEffect } from 'react';
import api from '../services/api';

export default function CheckInOut() {
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [todayAttendance, setTodayAttendance] = useState(null);

  useEffect(() => {
    fetchTodayAttendance();
  }, []);

  const fetchTodayAttendance = async () => {
    try {
      const res = await api.get('/attendance/my-attendance');
      const today = new Date().toISOString().split('T')[0];
      const todayRecord = res.data.attendances.find((a) => a.date === today);
      setTodayAttendance(todayRecord || null);
    } catch (err) {
      console.error('Failed to fetch today attendance');
    }
  };

  const handleCheckIn = async () => {
    setError('');
    setMessage('');
    setLoading(true);
    try {
      const res = await api.post('/attendance/check-in');
      setMessage(`Checked in at ${res.data.attendance.checkIn}`);
      fetchTodayAttendance();
    } catch (err) {
      setError(err.response?.data?.message || 'Check-in failed');
    } finally {
      setLoading(false);
    }
  };

  const handleCheckOut = async () => {
    setError('');
    setMessage('');
    setLoading(true);
    try {
      const res = await api.post('/attendance/check-out');
      setMessage(`Checked out at ${res.data.attendance.checkOut}`);
      fetchTodayAttendance();
    } catch (err) {
      setError(err.response?.data?.message || 'Check-out failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 p-6">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-3xl font-bold text-slate-800 mb-6">Check-in / Check-out</h1>

        <div className="bg-white shadow-lg rounded-2xl p-6 mb-6">
          <h2 className="text-lg font-semibold text-slate-800 mb-4">Today's Status</h2>
          {todayAttendance ? (
            <div className="space-y-2">
              <p className="text-slate-600">
                <span className="font-medium">Check-in:</span> {todayAttendance.checkIn || 'Not checked in'}
              </p>
              <p className="text-slate-600">
                <span className="font-medium">Check-out:</span> {todayAttendance.checkOut || 'Not checked out'}
              </p>
            </div>
          ) : (
            <p className="text-slate-500">No attendance recorded for today</p>
          )}
        </div>

        <div className="bg-white shadow-lg rounded-2xl p-6">
          {message && (
            <div className="bg-green-50 text-green-600 p-4 rounded-lg mb-4">{message}</div>
          )}
          {error && (
            <div className="bg-red-50 text-red-600 p-4 rounded-lg mb-4">{error}</div>
          )}

          <div className="grid grid-cols-2 gap-4">
            <button
              onClick={handleCheckIn}
              disabled={loading || todayAttendance?.checkIn}
              className="bg-green-600 text-white py-4 rounded-lg hover:bg-green-700 disabled:bg-green-300 disabled:cursor-not-allowed transition-colors font-semibold"
            >
              {loading ? 'Processing...' : 'Check In'}
            </button>
            <button
              onClick={handleCheckOut}
              disabled={loading || !todayAttendance?.checkIn || todayAttendance?.checkOut}
              className="bg-red-600 text-white py-4 rounded-lg hover:bg-red-700 disabled:bg-red-300 disabled:cursor-not-allowed transition-colors font-semibold"
            >
              {loading ? 'Processing...' : 'Check Out'}
            </button>
          </div>

          <div className="mt-6 text-sm text-slate-500">
            <p>Click the button to record your attendance for today.</p>
            <p>You can only check in once per day.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
