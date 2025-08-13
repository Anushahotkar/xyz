import React, { useEffect, useState, useCallback } from "react";
import {
  FiPlus,
  FiDownload,
  FiUpload,
  FiEdit2,
  FiTrash2,
  FiAlertCircle,
  FiChevronLeft,
  FiChevronRight,
} from "react-icons/fi";
import api from "../api";
import BudgetFormModal from "./BudgetFormModal";
import { exportToCSV, parseCSV } from "../utils/csv";

const BudgetRow = React.memo(({ item, onEdit, onDelete }) => (
  <tr className="border-t hover:bg-gray-50 transition-colors duration-200">
    <td
      className="p-2 max-w-[180px] truncate"
      title={item.title}
      tabIndex={0}
      aria-label={`Title: ${item.title}`}
    >
      {item.title}
    </td>
    <td className="p-2 text-center">{item.category}</td>
    <td className="p-2 text-right tabular-nums">
      {new Intl.NumberFormat("en-IN", {
        style: "currency",
        currency: "INR",
        maximumFractionDigits: 0,
      }).format(item.amount)}
    </td>
    <td className="p-2 text-center">
      {new Date(item.date).toLocaleDateString()}
    </td>
    <td className="p-2 flex justify-center gap-3">
      <button
        onClick={() => onEdit(item)}
        className="text-blue-600 hover:text-blue-800 focus:outline-none focus:ring-2 focus:ring-blue-400 rounded p-1"
        aria-label="Edit budget"
        title="Edit"
      >
        <FiEdit2 size={18} />
      </button>
      <button
        onClick={() => onDelete(item._id)}
        className="text-red-600 hover:text-red-800 focus:outline-none focus:ring-2 focus:ring-red-400 rounded p-1"
        aria-label="Delete budget"
        title="Delete"
      >
        <FiTrash2 size={18} />
      </button>
    </td>
  </tr>
));

export default function BudgetList() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(1);
  const limit = 10;
  const [sortBy, setSortBy] = useState("date");
  const [order, setOrder] = useState("desc");
  const [filters, setFilters] = useState({ category: "", start: "", end: "" });
  const [editing, setEditing] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [error, setError] = useState(null);
  const [confirmDelete, setConfirmDelete] = useState(null);

  const fetchData = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const params = {
        page,
        limit,
        category: filters.category || undefined,
        start: filters.start || undefined,
        end: filters.end || undefined,
        sortBy,
        order,
      };
      const token = localStorage.getItem("token"); 
      const res = await api.get("budgets", { params ,  headers: {
    Authorization: `Bearer ${token}`,
  },},
      
      );
      setItems(res.data || []);
    } catch (err) {
      setError(err?.response?.data?.message || err.message);
    } finally {
      setLoading(false);
    }
  }, [page, filters, sortBy, order, limit]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const openFormForEdit = useCallback((item) => {
    setEditing(item);
    setShowForm(true);
  }, []);

const handleSave = useCallback(
  async (payload) => {
    setShowForm(false);
    if (editing) {
      const oldItems = [...items];
      setItems((prev) =>
        prev.map((it) => (it._id === editing._id ? { ...it, ...payload } : it))
      );

      try {
        const token = localStorage.getItem("token");

        // Remove _id, createdBy, updatedBy, deleted, __v from payload before sending
       const { _id, createdBy, createdAt, updatedAt, __v, deleted, ...payloadForUpdate } = payload;
await api.put(`/budgets/${editing._id}`, payloadForUpdate, { headers: { Authorization: `Bearer ${token}` } });


        
        setEditing(null);
      } catch (err) {
        setItems(oldItems);
        setError("Update failed");
      }
    } else {
      // Creating a new budget, send full payload except _id
      const tempId = `tmp-${Date.now()}`;
      const tempItem = { ...payload, _id: tempId, createdAt: new Date().toISOString() };
      setItems((prev) => [tempItem, ...prev]);
      try {
        const token = localStorage.getItem("token");
        const res = await api.post("/budgets", payload, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setItems((prev) =>
          prev.map((it) => (it._id === tempId ? res.data : it))
        );
      } catch (err) {
        setItems((prev) => prev.filter((it) => it._id !== tempId));
        setError("Create failed");
      }
    }
  },
  [editing, items]
);




  const onDelete = useCallback(
    async (id) => {
      setConfirmDelete(null);
      const oldItems = [...items];
      setItems((prev) => prev.filter((i) => i._id !== id));
      try {
        const token = localStorage.getItem("token");
        await api.delete(`/budgets/${id}`, {
  headers: { Authorization: `Bearer ${token}` },
});
      } catch {
        setItems(oldItems);
        setError("Delete failed");
      }
    },
    [items]
  );

  const exportCsv = () => exportToCSV(items, "budgets.csv");

  const importCsv = async (file) => {
    try {
      const arr = await parseCSV(file);
      for (const row of arr) {
        await api.post("/budgets", row);
      }
      fetchData();
    } catch {
      setError("CSV import failed");
    }
  };

  return (
    <div className="space-y-6 max-w-full px-4 md:px-8 lg:px-12">
      {/* Top actions */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 md:gap-0">
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => {
              setEditing(null);
              setShowForm(true);
            }}
            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 focus:ring-4 focus:ring-blue-300 text-white px-4 py-2 rounded shadow transition active:scale-95"
          >
            <FiPlus size={18} /> New
          </button>
          <button
            onClick={exportCsv}
            className="flex items-center gap-2 bg-green-600 hover:bg-green-700 focus:ring-4 focus:ring-green-300 text-white px-4 py-2 rounded shadow transition active:scale-95"
          >
            <FiDownload size={18} /> Export
          </button>
          <label className="flex items-center gap-2 bg-yellow-500 hover:bg-yellow-600 focus:ring-4 focus:ring-yellow-300 text-white px-4 py-2 rounded shadow cursor-pointer transition active:scale-95">
            <FiUpload size={18} /> Import
            <input
              type="file"
              accept=".csv"
              onChange={(e) => importCsv(e.target.files[0])}
              className="hidden"
            />
          </label>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-3 max-w-full md:max-w-lg">
          <input
            placeholder="Category"
            value={filters.category}
            onChange={(e) =>
              setFilters((f) => ({ ...f, category: e.target.value }))
            }
            className="flex-grow min-w-[120px] border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
            aria-label="Filter by category"
          />
          <input
            type="date"
            value={filters.start}
            onChange={(e) => setFilters((f) => ({ ...f, start: e.target.value }))}
            className="border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
            aria-label="Filter start date"
          />
          <input
            type="date"
            value={filters.end}
            onChange={(e) => setFilters((f) => ({ ...f, end: e.target.value }))}
            className="border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
            aria-label="Filter end date"
          />
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
            aria-label="Sort by"
          >
            <option value="date">Date</option>
            <option value="amount">Amount</option>
            <option value="category">Category</option>
          </select>
          <select
            value={order}
            onChange={(e) => setOrder(e.target.value)}
            className="border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
            aria-label="Sort order"
          >
            <option value="desc">Desc</option>
            <option value="asc">Asc</option>
          </select>
        </div>
      </div>

      {/* Error Message */}
      {error && (
        <div
          className="flex items-center gap-2 bg-red-100 text-red-800 px-4 py-2 rounded shadow"
          role="alert"
        >
          <FiAlertCircle size={20} />
          <span>{error}</span>
        </div>
      )}

      {/* Table container: responsive with horizontal scroll on smaller screens */}
      <div className="overflow-x-auto border border-gray-200 rounded shadow-sm">
        <table className="min-w-[600px] w-full border-collapse">
          <thead className="bg-gray-50 sticky top-0 shadow-sm z-10">
            <tr>
              <th
                className="p-3 text-left text-sm font-semibold text-gray-700 select-none"
                scope="col"
              >
                Title
              </th>
              <th
                className="p-3 text-center text-sm font-semibold text-gray-700 select-none"
                scope="col"
              >
                Category
              </th>
              <th
                className="p-3 text-right text-sm font-semibold text-gray-700 select-none"
                scope="col"
              >
                Amount
              </th>
              <th
                className="p-3 text-center text-sm font-semibold text-gray-700 select-none"
                scope="col"
              >
                Date
              </th>
              <th
                className="p-3 text-center text-sm font-semibold text-gray-700 select-none"
                scope="col"
              >
                Actions
              </th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              [...Array(5)].map((_, i) => (
                <tr key={i} className="animate-pulse">
                  {[...Array(5)].map((__, j) => (
                    <td
                      key={j}
                      className={`p-3 bg-gray-200 rounded ${
                        j === 2 ? "w-24" : j === 4 ? "w-32" : "w-20"
                      }`}
                    >
                      &nbsp;
                    </td>
                  ))}
                </tr>
              ))
            ) : items.length === 0 ? (
              <tr>
                <td colSpan={5} className="p-6 text-center text-gray-500">
                  No budget items found
                </td>
              </tr>
            ) : (
              items.map((it) => (
                <BudgetRow
                  key={it._id}
                  item={it}
                  onEdit={openFormForEdit}
                  onDelete={setConfirmDelete}
                />
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="flex flex-col sm:flex-row justify-between items-center gap-3 text-sm select-none">
        <div>Showing {items.length} items</div>
        <div className="flex gap-2">
          <button
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            disabled={page === 1}
            className={`flex items-center gap-1 px-4 py-2 border rounded hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-400 transition active:scale-95 ${
              page === 1 ? "opacity-50 cursor-not-allowed" : ""
            }`}
            aria-label="Previous page"
          >
            <FiChevronLeft />
            Prev
          </button>
          <span className="flex items-center px-2" aria-live="polite" aria-atomic="true">
            Page {page}
          </span>
          <button
            onClick={() => setPage((p) => p + 1)}
            disabled={items.length < limit}
            className={`flex items-center gap-1 px-4 py-2 border rounded hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-400 transition active:scale-95 ${
              items.length < limit ? "opacity-50 cursor-not-allowed" : ""
            }`}
            aria-label="Next page"
          >
            Next
            <FiChevronRight />
          </button>
        </div>
      </div>

      {/* Modals */}
      {showForm && (
        <BudgetFormModal
          open={showForm}
          onClose={() => setShowForm(false)}
          onSave={handleSave}
          initialData={editing}
        />
      )}

      {confirmDelete && (
        <div
          className="fixed inset-0 z-40 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="deleteDialogTitle"
        >
          <div
            className="absolute inset-0 bg-black/40"
            onClick={() => setConfirmDelete(null)}
          ></div>
          <div className="bg-white p-6 rounded z-50 shadow-lg max-w-sm w-full">
            <h2 id="deleteDialogTitle" className="text-lg font-semibold mb-4">
              Confirm Deletion
            </h2>
            <p className="mb-4">Are you sure you want to delete this item?</p>
            <div className="flex gap-2 justify-end">
              <button
                onClick={() => setConfirmDelete(null)}
                className="px-3 py-1 border rounded hover:bg-gray-100 transition"
              >
                Cancel
              </button>
              <button
                onClick={() => onDelete(confirmDelete)}
                className="px-3 py-1 bg-red-600 text-white rounded hover:bg-red-700 transition"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
