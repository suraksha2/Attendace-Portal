import { useEffect, useState } from 'react';
import api from '../services/api';

export default function Home() {
  const [health, setHealth] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    api
      .get('/health')
      .then((res) => setHealth(res.data))
      .catch((err) => setError(err.message));
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6">
      <div className="bg-white shadow-lg rounded-2xl p-8 max-w-lg w-full">
        <h1 className="text-3xl font-bold text-slate-800 mb-2">
          Employee Attendance Portal
        </h1>
        <p className="text-slate-500 mb-6">Frontend connected to backend.</p>

        <h2 className="text-lg font-semibold text-slate-700 mb-2">
          API Health
        </h2>
        {error && <p className="text-red-600">Error: {error}</p>}
        {health ? (
          <pre className="bg-slate-100 rounded-lg p-4 text-sm text-slate-800 overflow-x-auto">
            {JSON.stringify(health, null, 2)}
          </pre>
        ) : (
          !error && <p className="text-slate-500">Loading…</p>
        )}
      </div>
    </div>
  );
}
