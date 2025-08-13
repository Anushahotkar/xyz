// src/components/SummaryPanel.jsx
import React, { useEffect, useState } from 'react';
import api from '../api';

export default function SummaryPanel({ start, end }) {
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetch = async () => {
      setLoading(true);
      try {
        const params = {};
        if (start) params.start = start;
        if (end) params.end = end;
        const res = await api.get('/budgets/summary', { params });
        // Expected: [{ _id: "2025-08", totalSpent, totalAmount }]
        const totals = res.data.reduce((acc, cur) => {
          acc.totalAmount = (acc.totalAmount || 0) + (cur.totalAmount || 0);
          acc.totalSpent = (acc.totalSpent || 0) + (cur.totalSpent || 0);
          return acc;
        }, {});
        setSummary(totals);
      } catch (err) {
        setSummary(null);
      } finally {
        setLoading(false);
      }
    };
    fetch();
  }, [start, end]);

  if (loading) return <div>Loading summary...</div>;
  if (!summary) return null;

  const percent = summary.totalAmount ? (summary.totalSpent / summary.totalAmount) * 100 : 0;

  return (
    <div className="p-4 border rounded">
      <h4 className="font-semibold">Summary</h4>
      <div className="mt-2 text-2xl font-bold">
        {new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(summary.totalSpent)}{' '}
        <span className="text-sm font-medium text-gray-500">/ {new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(summary.totalAmount)}</span>
      </div>
      <div className="mt-2">
        <div className="bg-gray-200 rounded-full h-3 overflow-hidden">
          <div style={{ width: `${Math.min(100, percent)}%` }} className={`h-3 ${percent < 50 ? 'bg-green-500' : percent < 80 ? 'bg-yellow-500' : 'bg-red-500'}`}></div>
        </div>
        <div className="text-xs mt-1">{percent.toFixed(1)}% Spent</div>
      </div>
    </div>
  );
}
