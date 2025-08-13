




// src/pages/BudgetTrackerPage.jsx
import React, { useState, useEffect } from 'react';
import PageTitle from '../components/PageTitle';
import Card from '../components/Card';
import BudgetList from '../components/BudgetList';
import SummaryPanel from '../components/SummaryPanel';
import { CategoryPie, TimeSeries } from '../components/CategoryChart';
import BudgetFormModal from '../components/BudgetFormModal';
// import { Button } from '@/components/ui/button';
import { PlusCircle } from 'lucide-react';
import api from '../api';

export default function BudgetTrackerPage() {
  const [budgets, setBudgets] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Fetch budgets from MongoDB (dummy seeded data initially)
  useEffect(() => {
    fetchBudgets();
  }, []);

  const fetchBudgets = async () => {
    try {
      const res = await api.get('/budgets');
      setBudgets(res.data);
    } catch (err) {
      console.error('Error fetching budgets', err);
    }
  };

  const handleAddBudget = async (budgetData) => {
    try {
      await api.post('/budgets', budgetData);
      fetchBudgets();
      setIsModalOpen(false);
    } catch (err) {
      console.error('Error adding budget', err);
    }
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <PageTitle 
          title="Budget Tracker" 
          subtitle="Real-time overview of campaign budget allocations and spending." 
        />
       <button
  onClick={() => setIsModalOpen(true)}
  className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded"
>
  <PlusCircle size={18} />
  Add Budget
</button>

      </div>

      {/* Top Summary */}
      <Card className="p-4">
        <SummaryPanel />
      </Card>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="p-4">
          <h4 className="font-semibold mb-2">Category Breakdown</h4>
          <CategoryPie />
        </Card>
        <Card className="p-4">
          <h4 className="font-semibold mb-2">Spending Over Time</h4>
          <TimeSeries />
        </Card>
      </div>

      {/* Budget List */}
      <Card className="p-4">
        <BudgetList budgets={budgets} refreshBudgets={fetchBudgets} />
      </Card>

      {/* Add/Edit Modal */}
      {isModalOpen && (
        <BudgetFormModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          onSubmit={handleAddBudget}
        />
      )}
    </div>
  );
}

