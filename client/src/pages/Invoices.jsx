import React, { useState, useEffect } from 'react';
import api from '../api/axios';
import { PlusIcon, ArrowDownTrayIcon, TrashIcon, PencilIcon } from '@heroicons/react/24/outline';
import dayjs from 'dayjs';

const Invoices = () => {
  const [invoices, setInvoices] = useState([]);
  const [loading, setLoading] = useState(true);

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    clientName: '',
    clientEmail: '',
    dueDate: dayjs().add(14, 'day').format('YYYY-MM-DD'),
    status: 'pending',
    items: [{ description: '', qty: 1, price: 0 }]
  });

  const fetchInvoices = async () => {
    try {
      const res = await api.get('/invoices');
      setInvoices(res.data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchInvoices();
  }, []);

  const handleOpenModal = () => {
    setFormData({
      clientName: '',
      clientEmail: '',
      dueDate: dayjs().add(14, 'day').format('YYYY-MM-DD'),
      status: 'pending',
      items: [{ description: '', qty: 1, price: 0 }]
    });
    setIsModalOpen(true);
  };

  const handleItemChange = (index, field, value) => {
    const newItems = [...formData.items];
    newItems[index][field] = value;
    setFormData({ ...formData, items: newItems });
  };

  const addItem = () => {
    setFormData({
      ...formData,
      items: [...formData.items, { description: '', qty: 1, price: 0 }]
    });
  };

  const removeItem = (index) => {
    const newItems = formData.items.filter((_, i) => i !== index);
    setFormData({ ...formData, items: newItems });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post('/invoices', formData);
      setIsModalOpen(false);
      fetchInvoices();
    } catch (error) {
      console.error(error);
      alert('Error saving invoice');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this invoice?')) {
      try {
        await api.delete(`/invoices/${id}`);
        fetchInvoices();
      } catch (error) {
        console.error(error);
      }
    }
  };

  const handleDownloadPDF = async (id) => {
    try {
      // Create a blob from the PDF stream
      const response = await api.get(`/invoices/${id}/download`, {
        responseType: 'blob'
      });
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `invoice-${id}.pdf`);
      document.body.appendChild(link);
      link.click();
      link.remove();
    } catch (error) {
      console.error('Error downloading PDF', error);
      alert('Could not download PDF');
    }
  };

  const handleStatusChange = async (id, newStatus) => {
    try {
      await api.put(`/invoices/${id}`, { status: newStatus });
      fetchInvoices();
    } catch(err) {
      console.error(err);
    }
  }

  if (loading) return <div className="p-8 dark:text-white">Loading invoices...</div>;

  return (
    <div className="space-y-6">
      <div className="sm:flex sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold dark:text-white">Invoices</h1>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Manage billing and generate PDF invoices seamlessly.</p>
        </div>
        <div className="mt-4 sm:ml-16 sm:mt-0 sm:flex-none">
          <button
            onClick={handleOpenModal}
            className="inline-flex items-center justify-center rounded-md bg-primary-600 px-3 py-2 text-sm font-semibold text-white shadow-sm hover:bg-primary-500 gap-x-2"
          >
            <PlusIcon className="h-5 w-5" />
            New Invoice
          </button>
        </div>
      </div>

      <div className="overflow-hidden rounded-lg bg-white shadow ring-1 ring-black ring-opacity-5 dark:bg-gray-800 dark:ring-white/10">
        <table className="min-w-full divide-y divide-gray-300 dark:divide-gray-700">
          <thead className="bg-gray-50 dark:bg-gray-900/50">
            <tr>
              <th className="py-3.5 pl-4 pr-3 text-left text-sm font-semibold text-gray-900 dark:text-white sm:pl-6">Client</th>
              <th className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900 dark:text-white">Amount</th>
              <th className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900 dark:text-white">Due Date</th>
              <th className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900 dark:text-white">Status</th>
              <th className="relative py-3.5 pl-3 pr-4 sm:pr-6"><span className="sr-only">Actions</span></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200 dark:divide-gray-700 bg-white dark:bg-gray-800">
            {invoices.map((inv) => (
              <tr key={inv._id}>
                <td className="whitespace-nowrap py-4 pl-4 pr-3 text-sm sm:pl-6">
                  <div className="font-medium text-gray-900 dark:text-white">{inv.clientName}</div>
                  <div className="text-gray-500 dark:text-gray-400">{inv.clientEmail}</div>
                </td>
                <td className="whitespace-nowrap px-3 py-4 text-sm font-semibold text-gray-900 dark:text-white">
                  ${inv.totalAmount.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                </td>
                <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500 dark:text-gray-400">
                  {dayjs(inv.dueDate).format('MMM DD, YYYY')}
                </td>
                <td className="whitespace-nowrap px-3 py-4 text-sm">
                  <select 
                    value={inv.status}
                    onChange={(e) => handleStatusChange(inv._id, e.target.value)}
                    className={`rounded-md px-2 py-1 text-xs font-semibold ring-1 ring-inset ${
                      inv.status === 'paid' ? 'bg-green-50 text-green-700 ring-green-600/20' : 
                      inv.status === 'overdue' ? 'bg-red-50 text-red-700 ring-red-600/20' : 
                      'bg-yellow-50 text-yellow-800 ring-yellow-600/20'
                    }`}
                  >
                    <option value="pending">PENDING</option>
                    <option value="paid">PAID</option>
                    <option value="overdue">OVERDUE</option>
                  </select>
                </td>
                <td className="relative whitespace-nowrap py-4 pl-3 pr-4 text-right text-sm font-medium sm:pr-6">
                  <button onClick={() => handleDownloadPDF(inv._id)} className="text-primary-600 hover:text-primary-900 dark:text-primary-400 mr-4" title="Download PDF">
                    <ArrowDownTrayIcon className="h-5 w-5" />
                  </button>
                  <button onClick={() => handleDelete(inv._id)} className="text-red-600 hover:text-red-900 dark:text-red-400" title="Delete">
                    <TrashIcon className="h-5 w-5" />
                  </button>
                </td>
              </tr>
            ))}
            {invoices.length === 0 && (
              <tr>
                <td colSpan="5" className="py-8 text-center text-sm text-gray-500 dark:text-gray-400">No invoices found. Create one to get started.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Draft Invoice Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-10 overflow-y-auto">
          <div className="flex min-h-full items-end justify-center p-4 text-center sm:items-center sm:p-0">
            <div className="fixed inset-0 bg-gray-500 bg-opacity-75 transition-opacity" onClick={() => setIsModalOpen(false)}></div>

            <div className="relative transform overflow-hidden rounded-lg bg-white dark:bg-gray-800 px-4 pb-4 pt-5 text-left shadow-xl transition-all sm:my-8 sm:w-full sm:max-w-2xl sm:p-6">
              <div>
                <h3 className="text-lg font-semibold leading-6 text-gray-900 dark:text-white">Draft New Invoice</h3>
                <form onSubmit={handleSubmit} className="mt-5 space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                       <label className="block text-sm font-medium leading-6 text-gray-900 dark:text-white">Client Name</label>
                       <input type="text" required value={formData.clientName} onChange={(e) => setFormData({...formData, clientName: e.target.value})} className="mt-2 text-sm block w-full rounded-md border-0 py-1.5 px-3 text-gray-900 ring-1 ring-inset ring-gray-300 dark:bg-gray-700 dark:text-white dark:ring-gray-600" />
                    </div>
                    <div>
                       <label className="block text-sm font-medium leading-6 text-gray-900 dark:text-white">Client Email</label>
                       <input type="email" required value={formData.clientEmail} onChange={(e) => setFormData({...formData, clientEmail: e.target.value})} className="mt-2 text-sm block w-full rounded-md border-0 py-1.5 px-3 text-gray-900 ring-1 ring-inset ring-gray-300 dark:bg-gray-700 dark:text-white dark:ring-gray-600" />
                    </div>
                    <div>
                       <label className="block text-sm font-medium leading-6 text-gray-900 dark:text-white">Due Date</label>
                       <input type="date" required value={formData.dueDate} onChange={(e) => setFormData({...formData, dueDate: e.target.value})} className="mt-2 text-sm block w-full rounded-md border-0 py-1.5 px-3 text-gray-900 ring-1 ring-inset ring-gray-300 dark:bg-gray-700 dark:text-white dark:ring-gray-600" />
                    </div>
                    <div>
                       <label className="block text-sm font-medium leading-6 text-gray-900 dark:text-white">Status</label>
                       <select value={formData.status} onChange={(e) => setFormData({...formData, status: e.target.value})} className="mt-2 text-sm block w-full rounded-md border-0 py-1.5 px-3 text-gray-900 ring-1 ring-inset ring-gray-300 dark:bg-gray-700 dark:text-white dark:ring-gray-600">
                         <option value="pending">Pending</option>
                         <option value="paid">Paid</option>
                       </select>
                    </div>
                  </div>

                  {/* Line Items */}
                  <div className="mt-6">
                    <h4 className="text-sm font-medium text-gray-900 dark:text-white mb-2">Line Items</h4>
                    {formData.items.map((item, index) => (
                      <div key={index} className="flex gap-2 mb-2 items-center">
                        <input type="text" placeholder="Description" required value={item.description} onChange={(e) => handleItemChange(index, 'description', e.target.value)} className="flex-1 text-sm rounded-md border-0 py-1.5 px-3 ring-1 ring-inset ring-gray-300 dark:bg-gray-700 dark:text-white dark:ring-gray-600" />
                        <input type="number" placeholder="Qty" required min="1" value={item.qty} onChange={(e) => handleItemChange(index, 'qty', parseInt(e.target.value))} className="w-20 text-sm rounded-md border-0 py-1.5 px-3 ring-1 ring-inset ring-gray-300 dark:bg-gray-700 dark:text-white dark:ring-gray-600" />
                        <input type="number" placeholder="Price" required min="0" step="0.01" value={item.price} onChange={(e) => handleItemChange(index, 'price', parseFloat(e.target.value))} className="w-24 text-sm rounded-md border-0 py-1.5 px-3 ring-1 ring-inset ring-gray-300 dark:bg-gray-700 dark:text-white dark:ring-gray-600" />
                        {formData.items.length > 1 && (
                           <button type="button" onClick={() => removeItem(index)} className="text-red-500 hover:text-red-700 p-1"><TrashIcon className="h-5 w-5"/></button>
                        )}
                      </div>
                    ))}
                    <button type="button" onClick={addItem} className="mt-2 text-sm text-primary-600 hover:text-primary-500 font-medium">+ Add another item</button>
                  </div>

                  <div className="mt-5 sm:mt-6 sm:grid sm:grid-flow-row-dense sm:grid-cols-2 sm:gap-3">
                    <button type="submit" className="inline-flex w-full justify-center rounded-md bg-primary-600 px-3 py-2 text-sm font-semibold text-white shadow-sm hover:bg-primary-500 sm:col-start-2">
                      Create Invoice
                    </button>
                    <button type="button" onClick={() => setIsModalOpen(false)} className="mt-3 inline-flex w-full justify-center rounded-md bg-white px-3 py-2 text-sm font-semibold text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 hover:bg-gray-50 sm:col-start-1 sm:mt-0 dark:bg-gray-700 dark:text-white dark:ring-gray-600">
                      Cancel
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Invoices;
