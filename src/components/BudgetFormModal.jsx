import React, { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { motion, AnimatePresence } from 'framer-motion';

const schema = yup.object({
  title: yup.string().trim().required('Title is required'),
  category: yup.string().trim().required('Category is required'),
  amount: yup
    .number()
    .typeError('Amount must be a number')
    .positive('Amount must be > 0')
    .required('Amount is required'),
  date: yup.date().required('Date is required'),
  description: yup.string().nullable(),
});

export default function BudgetFormModal({ open, onClose, onSave, initialData }) {
  const isEdit = Boolean(initialData);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: yupResolver(schema),
    defaultValues: initialData || {
      title: '',
      category: '',
      amount: '',
      date: '',
      description: '',
    },
  });

  useEffect(() => {
    reset(initialData || { title: '', category: '', amount: '', date: '', description: '' });
  }, [initialData, reset]);

  const submit = async (values) => {
    await onSave(values);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          aria-modal="true"
          role="dialog"
          aria-labelledby="budget-form-title"
        >
          {/* Backdrop */}
          <motion.div
            className="absolute inset-0 bg-black/50"
            onClick={onClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            aria-hidden="true"
          />

          {/* Modal */}
          <motion.form
            onSubmit={handleSubmit(submit)}
            className="relative bg-white dark:bg-gray-900 rounded-xl z-10 p-6 w-full max-w-md max-h-[90vh] overflow-y-auto shadow-lg flex flex-col gap-5
                       sm:p-8"
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.95, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 250, damping: 25 }}
          >
            <h3
              id="budget-form-title"
              className="text-2xl font-semibold text-gray-900 dark:text-gray-100 mb-1 select-none"
            >
              {isEdit ? 'Edit Budget Item' : 'Create Budget Item'}
            </h3>

            {/* Title */}
            <div className="flex flex-col">
              <label htmlFor="title" className="mb-1 font-medium text-gray-700 dark:text-gray-300">
                Title
              </label>
              <input
                id="title"
                {...register('title')}
                className={`w-full rounded-md border px-3 py-2
                  focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:bg-gray-800 dark:text-gray-100
                  ${
                    errors.title
                      ? 'border-red-500 focus:ring-red-500'
                      : 'border-gray-300 dark:border-gray-700'
                  }`}
                placeholder="Enter budget title"
                autoComplete="off"
              />
              {errors.title && (
                <p className="mt-1 text-xs text-red-600">{errors.title.message}</p>
              )}
            </div>

            {/* Category */}
            <div className="flex flex-col">
              <label htmlFor="category" className="mb-1 font-medium text-gray-700 dark:text-gray-300">
                Category
              </label>
              <input
                id="category"
                {...register('category')}
                className={`w-full rounded-md border px-3 py-2
                  focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:bg-gray-800 dark:text-gray-100
                  ${
                    errors.category
                      ? 'border-red-500 focus:ring-red-500'
                      : 'border-gray-300 dark:border-gray-700'
                  }`}
                placeholder="E.g. Marketing, Travel"
                autoComplete="off"
              />
              {errors.category && (
                <p className="mt-1 text-xs text-red-600">{errors.category.message}</p>
              )}
            </div>

            {/* Amount & Date */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="flex flex-col">
                <label htmlFor="amount" className="mb-1 font-medium text-gray-700 dark:text-gray-300">
                  Amount
                </label>
                <input
                  id="amount"
                  type="number"
                  step="0.01"
                  {...register('amount')}
                  className={`w-full rounded-md border px-3 py-2
                    focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:bg-gray-800 dark:text-gray-100
                    ${
                      errors.amount
                        ? 'border-red-500 focus:ring-red-500'
                        : 'border-gray-300 dark:border-gray-700'
                    }`}
                  placeholder="Enter amount"
                  autoComplete="off"
                />
                {errors.amount && (
                  <p className="mt-1 text-xs text-red-600">{errors.amount.message}</p>
                )}
              </div>

              <div className="flex flex-col">
                <label htmlFor="date" className="mb-1 font-medium text-gray-700 dark:text-gray-300">
                  Date
                </label>
                <input
                  id="date"
                  type="date"
                  {...register('date')}
                  className={`w-full rounded-md border px-3 py-2
                    focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:bg-gray-800 dark:text-gray-100
                    ${
                      errors.date
                        ? 'border-red-500 focus:ring-red-500'
                        : 'border-gray-300 dark:border-gray-700'
                    }`}
                />
                {errors.date && (
                  <p className="mt-1 text-xs text-red-600">{errors.date.message}</p>
                )}
              </div>
            </div>

            {/* Description */}
            <div className="flex flex-col">
              <label
                htmlFor="description"
                className="mb-1 font-medium text-gray-700 dark:text-gray-300"
              >
                Description
              </label>
              <textarea
                id="description"
                {...register('description')}
                className="w-full rounded-md border px-3 py-2 resize-y
                  focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:bg-gray-800 dark:text-gray-100
                  border-gray-300 dark:border-gray-700"
                rows={3}
                placeholder="Optional notes..."
              />
            </div>

            {/* Actions */}
            <div className="flex flex-col-reverse sm:flex-row justify-end gap-3 mt-2">
              <button
                type="button"
                onClick={onClose}
                className="rounded-md border border-gray-300 px-5 py-2 text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800 transition focus:outline-none focus:ring-2 focus:ring-indigo-500"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isSubmitting}
                className="rounded-md bg-indigo-600 px-5 py-2 text-black hover:bg-indigo-700 transition disabled:opacity-50 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              >
                {isEdit ? 'Save Changes' : 'Create'}
              </button>
            </div>
          </motion.form>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
