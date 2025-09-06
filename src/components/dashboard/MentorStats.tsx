import React from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

const data = [
  { name: 'Course 1', engagement: 120 },
  { name: 'Course 2', engagement: 90 },
  { name: 'Course 3', engagement: 150 },
];

const MentorStats: React.FC = () => (
  <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 mb-4">
    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Course Engagement</h3>
    <ResponsiveContainer width="100%" height={200}>
      <BarChart data={data}>
        <XAxis dataKey="name" stroke="#8884d8" />
        <YAxis />
        <Tooltip />
        <Bar dataKey="engagement" fill="#f59e42" radius={[8, 8, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  </div>
);

export default MentorStats;
