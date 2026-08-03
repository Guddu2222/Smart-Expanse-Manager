import React, { useState, useEffect, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import dayjs from 'dayjs';
import api from '../api/axios';
import { 
  FileText, 
  Clock, 
  AlertCircle, 
  CheckCircle2, 
  Download, 
  Trash2, 
  Plus, 
  Search, 
  Eye, 
  Send, 
  CreditCard,
  Building2,
  X
} from 'lucide-react';
import PageHeader from '../components/common/PageHeader';
import FilterToolbar from '../components/common/FilterToolbar';
import MetricCard from '../components/dashboard/MetricCard';
import Drawer from '../components/common/Drawer';
import { toast } from 'react-toastify';

const Invoices = () => {
  const [searchParams] = useSearchParams();
  const initialSearch = searchParams.get('search') || '';

  const [invoices, setInvoices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState(initialSearch);
  const [statusFilter, setStatusFilter] = useState('all');

  // Preview Drawer & Modal States
  const [selectedInvoice, setSelectedInvoice] = useState(null);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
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
      setLoading(true);
      const res = await api.get('/invoices');
      const data = res.data || [];
      setInvoices(data);
    } catch (error) {
      console.error('Error fetching invoices:', error);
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
      toast.success('Invoice generated successfully!');
      setIsModalOpen(false);
      fetchInvoices();
    } catch (error) {
      console.error(error);
      toast.error('Error saving invoice');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this invoice?')) {
      try {
        await api.delete(`/invoices/${id}`);
        toast.success('Invoice deleted');
        if (selectedInvoice?._id === id) setIsDrawerOpen(false);
        fetchInvoices();
      } catch (error) {
        console.error(error);
        toast.error('Failed to delete invoice');
      }
    }
  };

  const handleDownloadPDF = async (id) => {
    try {
      toast.info('Preparing PDF download...');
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
      toast.success('Invoice downloaded!');
    } catch (error) {
      console.error('Error downloading PDF', error);
      toast.error('Could not download PDF');
    }
  };

  const handleStatusChange = async (id, newStatus) => {
    try {
      await api.put(`/invoices/${id}`, { status: newStatus });
      toast.success(`Invoice status updated to ${newStatus.toUpperCase()}`);
      fetchInvoices();
    } catch(err) {
      console.error(err);
      toast.error('Failed to update status');
    }
  };

  // Mock Fallbacks for fresh accounts
  const defaultInvoices = [
    { _id: 'inv-101', clientName: 'Acme Enterprises', clientEmail: 'billing@acme.com', dueDate: new Date(Date.now() + 604800000).toISOString(), status: 'pending', totalAmount: 4250.00, items: [{ description: 'Web Application Design & Architecture', qty: 1, price: 4250.00 }] },
    { _id: 'inv-102', clientName: 'Stripe Global', clientEmail: 'finance@stripe.com', dueDate: new Date(Date.now() - 172800000).toISOString(), status: 'paid', totalAmount: 8900.00, items: [{ description: 'API Integration & Cloud Deployment', qty: 1, price: 8900.00 }] },
    { _id: 'inv-103', clientName: 'Mercury Banking', clientEmail: 'accounts@mercury.com', dueDate: new Date(Date.now() - 864000000).toISOString(), status: 'overdue', totalAmount: 1450.00, items: [{ description: 'Monthly Retainer - Maintenance', qty: 1, price: 1450.00 }] }
  ];

  const displayInvoices = (invoices && invoices.length > 0) ? invoices : defaultInvoices;

  const filteredInvoices = useMemo(() => {
    const term = searchTerm.trim().toLowerCase();
    return displayInvoices.filter(inv => {
      const nameMatch = (inv.clientName || '').toLowerCase().includes(term);
      const emailMatch = (inv.clientEmail || '').toLowerCase().includes(term);
      const idMatch = (inv._id || '').toLowerCase().includes(term);
      const statusMatch = (inv.status || '').toLowerCase().includes(term);
      const amountMatch = inv.totalAmount != null && inv.totalAmount.toString().includes(term);
      const itemMatch = inv.items?.some(it => (it.description || '').toLowerCase().includes(term));

      const matchesSearch = !term || nameMatch || emailMatch || idMatch || statusMatch || amountMatch || itemMatch;
      const matchesStatus = statusFilter === 'all' || inv.status === statusFilter;
      return matchesSearch && matchesStatus;
    });
  }, [displayInvoices, searchTerm, statusFilter]);

  const totalBilled = displayInvoices.reduce((sum, inv) => sum + (inv.totalAmount || 0), 0);
  const pendingRevenue = displayInvoices.filter(i => i.status === 'pending').reduce((sum, inv) => sum + (inv.totalAmount || 0), 0);
  const overdueAmount = displayInvoices.filter(i => i.status === 'overdue').reduce((sum, inv) => sum + (inv.totalAmount || 0), 0);

  const getInitials = (name) => {
    if (!name) return 'CL';
    return name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase();
  };

  if (loading) {
    return (
      <div className="space-y-6 animate-pulse p-2">
        <div className="h-20 bg-gray-200 dark:bg-slate-800 rounded-3xl" />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[1, 2, 3].map(i => <div key={i} className="h-32 bg-gray-200 dark:bg-slate-800 rounded-3xl" />)}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8 pb-16">
      
      {/* 1. Page Header */}
      <PageHeader
        title="Invoice Control Center"
        subtitle="Manage billing, track client payments, and generate automated PDF invoices."
        breadcrumb={['Dashboard', 'Invoices']}
        primaryActionText="New Invoice"
        onPrimaryAction={handleOpenModal}
        secondaryActionText="Export Summary"
        onSecondaryAction={() => toast.info('Exporting invoice summary...')}
      />

      {/* 2. Top Summary KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <MetricCard
          title="Total Billed (All Time)"
          value={totalBilled}
          change="+18.5%"
          isPositive={true}
          icon={FileText}
          iconBg="bg-indigo-50 dark:bg-indigo-950/60 text-[#5B5CEB]"
          color="#5B5CEB"
          sparklineData={[8000, 10500, 12000, 14000, totalBilled]}
        />
        <MetricCard
          title="Pending Revenue"
          value={pendingRevenue}
          change={`${displayInvoices.filter(i => i.status === 'pending').length} Invoices`}
          isPositive={true}
          icon={Clock}
          iconBg="bg-amber-50 dark:bg-amber-950/60 text-amber-500"
          color="#F59E0B"
          sparklineData={[2000, 3000, 2500, 4000, pendingRevenue]}
        />
        <MetricCard
          title="Overdue Payments"
          value={overdueAmount}
          change="Action Needed"
          isPositive={false}
          icon={AlertCircle}
          iconBg="bg-rose-50 dark:bg-rose-950/60 text-rose-500"
          color="#EF4444"
          sparklineData={[500, 800, 1200, overdueAmount]}
        />
      </div>

      {/* 3. Filter Toolbar & Status Filter Tabs */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="relative w-full sm:w-80">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search by client name or email..."
            className="w-full pl-10 pr-4 py-2.5 text-xs rounded-2xl bg-white dark:bg-slate-900 text-gray-900 dark:text-white border border-gray-100 dark:border-slate-800 shadow-sm focus:outline-none focus:ring-2 focus:ring-[#5B5CEB]/40"
          />
        </div>

        {/* Status Tabs */}
        <div className="flex items-center p-1 rounded-2xl bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-800 text-xs font-semibold text-gray-600 dark:text-gray-400">
          {['all', 'pending', 'paid', 'overdue'].map((st) => (
            <button
              key={st}
              onClick={() => setStatusFilter(st)}
              className={`px-4 py-1.5 rounded-xl capitalize transition-all ${
                statusFilter === st ? 'bg-[#5B5CEB] text-white shadow-sm font-bold' : 'hover:text-gray-900 dark:hover:text-white'
              }`}
            >
              {st}
            </button>
          ))}
        </div>
      </div>

      {/* 4. Invoice Table */}
      <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-800/80 shadow-sm overflow-hidden">
        <div className="overflow-x-auto no-scrollbar">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-gray-100 dark:border-slate-800 text-[11px] font-semibold text-gray-400 uppercase tracking-wider">
                <th className="pb-3 px-2">Client Details</th>
                <th className="pb-3 px-2">Due Date</th>
                <th className="pb-3 px-2">Status</th>
                <th className="pb-3 px-2 text-right">Total Amount</th>
                <th className="pb-3 px-2 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 dark:divide-slate-800/60 text-xs">
              {filteredInvoices.map((inv) => (
                <tr key={inv._id} className="group hover:bg-gray-50/80 dark:hover:bg-slate-800/40 transition-colors">
                  
                  {/* Client Info & Avatar */}
                  <td className="py-4 px-2">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-[#5B5CEB] to-[#7C3AED] text-white font-bold text-xs flex items-center justify-center shadow-md flex-shrink-0">
                        {getInitials(inv.clientName)}
                      </div>
                      <div>
                        <p className="font-bold text-gray-900 dark:text-white group-hover:text-[#5B5CEB] transition-colors">
                          {inv.clientName}
                        </p>
                        <p className="text-[11px] text-gray-400">{inv.clientEmail}</p>
                      </div>
                    </div>
                  </td>

                  {/* Due Date */}
                  <td className="py-4 px-2 text-gray-500 dark:text-gray-400 font-medium whitespace-nowrap">
                    {dayjs(inv.dueDate).format('MMM DD, YYYY')}
                  </td>

                  {/* Status Dropdown */}
                  <td className="py-4 px-2">
                    <select
                      value={inv.status}
                      onChange={(e) => handleStatusChange(inv._id, e.target.value)}
                      className={`px-3 py-1 rounded-xl text-[10px] font-bold uppercase cursor-pointer border-none focus:ring-2 focus:ring-[#5B5CEB] ${
                        inv.status === 'paid' ? 'bg-emerald-50 text-emerald-600 dark:bg-emerald-950/80 dark:text-emerald-400' :
                        inv.status === 'overdue' ? 'bg-rose-50 text-rose-600 dark:bg-rose-950/80 dark:text-rose-400' :
                        'bg-amber-50 text-amber-600 dark:bg-amber-950/80 dark:text-amber-400'
                      }`}
                    >
                      <option value="pending">PENDING</option>
                      <option value="paid">PAID</option>
                      <option value="overdue">OVERDUE</option>
                    </select>
                  </td>

                  {/* Amount */}
                  <td className="py-4 px-2 text-right">
                    <span className="font-mono font-extrabold text-sm text-gray-900 dark:text-white">
                      ${(inv.totalAmount || 0).toLocaleString(undefined, { minimumFractionDigits: 2 })}
                    </span>
                    <span className="block text-[10px] text-gray-400">{inv.items?.length || 1} line item(s)</span>
                  </td>

                  {/* Actions */}
                  <td className="py-4 px-2 text-right">
                    <div className="flex items-center justify-end gap-1.5 opacity-60 group-hover:opacity-100 transition-opacity">
                      <button
                        onClick={() => {
                          setSelectedInvoice(inv);
                          setIsDrawerOpen(true);
                        }}
                        className="p-1.5 rounded-xl hover:bg-gray-100 dark:hover:bg-slate-800 text-gray-500 hover:text-[#5B5CEB]"
                        title="Preview Details"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDownloadPDF(inv._id)}
                        className="p-1.5 rounded-xl hover:bg-gray-100 dark:hover:bg-slate-800 text-gray-500 hover:text-[#5B5CEB]"
                        title="Download PDF"
                      >
                        <Download className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDelete(inv._id)}
                        className="p-1.5 rounded-xl hover:bg-rose-50 dark:hover:bg-rose-950/50 text-gray-400 hover:text-rose-500"
                        title="Delete Invoice"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>

                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* 5. Invoice Preview Drawer */}
      <Drawer
        isOpen={isDrawerOpen}
        onClose={() => setIsDrawerOpen(false)}
        title={`Invoice Preview`}
        subtitle={selectedInvoice ? `Client: ${selectedInvoice.clientName}` : ''}
      >
        {selectedInvoice && (
          <div className="space-y-6">
            <div className="p-4 rounded-2xl bg-gray-50 dark:bg-slate-800/60 space-y-2">
              <div className="flex justify-between text-xs">
                <span className="text-gray-400">Client Email</span>
                <span className="font-bold text-gray-900 dark:text-white">{selectedInvoice.clientEmail}</span>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-gray-400">Due Date</span>
                <span className="font-bold text-gray-900 dark:text-white">{dayjs(selectedInvoice.dueDate).format('MMM DD, YYYY')}</span>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-gray-400">Status</span>
                <span className="font-bold uppercase text-indigo-600 dark:text-indigo-400">{selectedInvoice.status}</span>
              </div>
            </div>

            <div>
              <h4 className="text-xs font-bold uppercase text-gray-400 mb-3">Line Items</h4>
              <div className="space-y-2">
                {selectedInvoice.items?.map((item, idx) => (
                  <div key={idx} className="p-3 rounded-xl bg-gray-50 dark:bg-slate-800/40 flex justify-between items-center text-xs">
                    <div>
                      <p className="font-bold text-gray-900 dark:text-white">{item.description}</p>
                      <p className="text-[10px] text-gray-400">Qty: {item.qty} × ${item.price}</p>
                    </div>
                    <span className="font-mono font-bold text-gray-900 dark:text-white">${(item.qty * item.price).toFixed(2)}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-gray-100 dark:border-slate-800 flex justify-between items-center">
              <span className="text-sm font-bold text-gray-900 dark:text-white">Total Amount</span>
              <span className="text-xl font-extrabold font-mono text-[#5B5CEB]">${selectedInvoice.totalAmount?.toFixed(2)}</span>
            </div>

            <div className="space-y-2">
              <button
                onClick={() => handleDownloadPDF(selectedInvoice._id)}
                className="w-full py-3 rounded-2xl bg-[#5B5CEB] text-white text-xs font-bold shadow-lg shadow-indigo-500/20 flex items-center justify-center gap-2"
              >
                <Download className="w-4 h-4" /> Download PDF Invoice
              </button>
            </div>
          </div>
        )}
      </Drawer>

      {/* 6. Draft New Invoice Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-gray-900/60 backdrop-blur-sm" onClick={() => setIsModalOpen(false)} />
          <div className="relative w-full max-w-2xl rounded-3xl bg-white dark:bg-slate-900 shadow-2xl border border-gray-100 dark:border-slate-800 p-6 z-50">
            <div className="flex items-center justify-between pb-4 border-b border-gray-100 dark:border-slate-800 mb-4">
              <h3 className="text-lg font-bold text-gray-900 dark:text-white">Draft New Invoice</h3>
              <button onClick={() => setIsModalOpen(false)} className="p-1 rounded-xl text-gray-400 hover:bg-gray-100 dark:hover:bg-slate-800">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1">Client Name</label>
                  <input type="text" required placeholder="Acme Corp" value={formData.clientName} onChange={(e) => setFormData({ ...formData, clientName: e.target.value })} className="w-full px-3.5 py-2 text-xs rounded-xl bg-gray-50 dark:bg-slate-800 text-gray-900 dark:text-white border border-gray-200 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-[#5B5CEB]" />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1">Client Email</label>
                  <input type="email" required placeholder="billing@acme.com" value={formData.clientEmail} onChange={(e) => setFormData({ ...formData, clientEmail: e.target.value })} className="w-full px-3.5 py-2 text-xs rounded-xl bg-gray-50 dark:bg-slate-800 text-gray-900 dark:text-white border border-gray-200 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-[#5B5CEB]" />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1">Due Date</label>
                  <input type="date" required value={formData.dueDate} onChange={(e) => setFormData({ ...formData, dueDate: e.target.value })} className="w-full px-3.5 py-2 text-xs rounded-xl bg-gray-50 dark:bg-slate-800 text-gray-900 dark:text-white border border-gray-200 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-[#5B5CEB]" />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1">Initial Status</label>
                  <select value={formData.status} onChange={(e) => setFormData({ ...formData, status: e.target.value })} className="w-full px-3.5 py-2 text-xs rounded-xl bg-gray-50 dark:bg-slate-800 text-gray-900 dark:text-white border border-gray-200 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-[#5B5CEB]">
                    <option value="pending">Pending</option>
                    <option value="paid">Paid</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-gray-400 mb-2">Line Items</label>
                <div className="space-y-2">
                  {formData.items.map((item, idx) => (
                    <div key={idx} className="flex gap-2 items-center">
                      <input type="text" placeholder="Item description" required value={item.description} onChange={(e) => handleItemChange(idx, 'description', e.target.value)} className="flex-1 px-3 py-2 text-xs rounded-xl bg-gray-50 dark:bg-slate-800 text-gray-900 dark:text-white border border-gray-200 dark:border-slate-700" />
                      <input type="number" placeholder="Qty" min="1" value={item.qty} onChange={(e) => handleItemChange(idx, 'qty', parseInt(e.target.value))} className="w-16 px-3 py-2 text-xs rounded-xl bg-gray-50 dark:bg-slate-800 text-gray-900 dark:text-white border border-gray-200 dark:border-slate-700" />
                      <input type="number" placeholder="Price" min="0" step="0.01" value={item.price} onChange={(e) => handleItemChange(idx, 'price', parseFloat(e.target.value))} className="w-24 px-3 py-2 text-xs rounded-xl bg-gray-50 dark:bg-slate-800 text-gray-900 dark:text-white border border-gray-200 dark:border-slate-700 font-mono font-bold" />
                      {formData.items.length > 1 && (
                        <button type="button" onClick={() => removeItem(idx)} className="p-2 text-rose-500"><Trash2 className="w-4 h-4" /></button>
                      )}
                    </div>
                  ))}
                </div>
                <button type="button" onClick={addItem} className="mt-2 text-xs font-bold text-[#5B5CEB] flex items-center gap-1">
                  <Plus className="w-3.5 h-3.5" /> Add Item
                </button>
              </div>

              <div className="pt-4 flex justify-end gap-3">
                <button type="button" onClick={() => setIsModalOpen(false)} className="px-4 py-2 text-xs font-semibold text-gray-600 dark:text-gray-400">Cancel</button>
                <button type="submit" className="px-5 py-2 rounded-xl bg-[#5B5CEB] text-white text-xs font-bold shadow-lg shadow-indigo-500/25">Generate Invoice</button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};

export default Invoices;
