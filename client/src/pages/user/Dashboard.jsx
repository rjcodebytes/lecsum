import React from "react";

const Dashboard = () => {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold text-gray-800">
        Dashboard
      </h1>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="rounded-xl bg-white p-5 shadow">
          <h3 className="text-sm text-gray-500">Total Lectures</h3>
          <p className="text-2xl font-bold mt-2">12</p>
        </div>

        <div className="rounded-xl bg-white p-5 shadow">
          <h3 className="text-sm text-gray-500">Summaries Generated</h3>
          <p className="text-2xl font-bold mt-2">8</p>
        </div>

        <div className="rounded-xl bg-white p-5 shadow">
          <h3 className="text-sm text-gray-500">Quizzes Taken</h3>
          <p className="text-2xl font-bold mt-2">5</p>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="rounded-xl bg-white p-5 shadow">
        <h2 className="text-lg font-semibold mb-4">Recent Lectures</h2>
        <ul className="space-y-3 text-sm text-gray-600">
          <li>📘 Operating Systems – Process Scheduling</li>
          <li>📗 DBMS – Normalization</li>
          <li>📙 AI – Introduction to NLP</li>
        </ul>
      </div>
    </div>
  );
};

export default Dashboard;
