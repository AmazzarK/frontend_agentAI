import React from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

const data = [
  { name: 'Course 1', progress: 80 },
  { name: 'Course 2', progress: 60 },
  { name: 'Course 3', progress: 95 },
];

const StudentStats: React.FC = () => (
  <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 mb-4">
    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Progress Overview</h3>
    <ResponsiveContainer width="100%" height={200}>
      <BarChart data={data}>
        <XAxis dataKey="name" stroke="#8884d8" />
        <YAxis />
        <Tooltip />
        <Bar dataKey="progress" fill="#6366f1" radius={[8, 8, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  </div>
);

export default StudentStats;
