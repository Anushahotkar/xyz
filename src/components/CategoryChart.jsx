// src/components/CategoryChart.jsx
import React, { useEffect, useState } from 'react';
import {
  PieChart, Pie, Cell, Tooltip, ResponsiveContainer,
  LineChart, Line, XAxis, YAxis, CartesianGrid, Legend
} from 'recharts';
import api from '../api';

const COLORS = ['#4ade80', '#60a5fa', '#fca5a5', '#f59e0b', '#a78bfa', '#f472b6', '#34d399'];

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white p-2 rounded shadow border text-sm">
        <p className="font-semibold">{label}</p>
        <p className="text-gray-600">
          💰 {payload[0].value.toLocaleString(undefined, { style: 'currency', currency: 'USD' })}
        </p>
      </div>
    );
  }
  return null;
};

export function CategoryPie({ start, end }) {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        setLoading(true);
        const params = { start, end, groupBy: 'category' };
        const res = await api.get('/budgets/summary', { params });
        const formatted = res.data.map(d => ({
          name: d._id || 'Uncategorized',
          value: d.totalSpent || d.totalAmount || 0
        }));
        setData(formatted);
      } catch {
        setData([]);
      } finally {
        setLoading(false);
      }
    })();
  }, [start, end]);

  if (loading) return <div className="text-center py-8">Loading chart...</div>;
  if (!data.length) return <div className="text-center py-8 text-gray-500">No data available for this range.</div>;

  return (
    <ResponsiveContainer width="100%" height={280}>
      <PieChart>
        <Pie
          data={data}
          dataKey="value"
          nameKey="name"
          cx="50%"
          cy="50%"
          outerRadius="70%"
          label={({ name, value }) => `${name} (${Math.round(value)})`}
          animationDuration={800}
        >
          {data.map((entry, idx) => (
            <Cell key={entry.name} fill={COLORS[idx % COLORS.length]} />
          ))}
        </Pie>
        <Tooltip content={<CustomTooltip />} />
        <Legend layout="horizontal" verticalAlign="bottom" align="center" />
      </PieChart>
    </ResponsiveContainer>
  );
}

export function TimeSeries({ start, end }) {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        setLoading(true);
        const params = { start, end, groupBy: 'month' };
        const res = await api.get('/budgets/summary', { params });
        const formatted = res.data.map(d => ({
          month: d._id,
          value: d.totalSpent
        }));
        setData(formatted);
      } catch {
        setData([]);
      } finally {
        setLoading(false);
      }
    })();
  }, [start, end]);

  if (loading) return <div className="text-center py-8">Loading chart...</div>;
  if (!data.length) return <div className="text-center py-8 text-gray-500">No trend data available.</div>;

  return (
    <ResponsiveContainer width="100%" height={280}>
      <LineChart data={data}>
        <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
        <XAxis dataKey="month" tick={{ fontSize: 12 }} />
        <YAxis tick={{ fontSize: 12 }} />
        <Tooltip content={<CustomTooltip />} />
        <Legend />
        <Line
          type="monotone"
          dataKey="value"
          stroke="#6366f1"
          strokeWidth={2}
          dot={{ r: 4 }}
          activeDot={{ r: 6 }}
          animationDuration={700}
        />
      </LineChart>
    </ResponsiveContainer>
  );
}
