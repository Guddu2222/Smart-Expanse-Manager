const Invoice = require('../models/Invoice');
const { generateInvoicePDF } = require('../utils/pdfGenerator');

// @desc    Get all invoices
// @route   GET /api/invoices
// @access  Private
const getInvoices = async (req, res) => {
  try {
    const invoices = await Invoice.find({ userId: req.user.id }).sort({ createdAt: -1 });
    res.status(200).json(invoices);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Create a new invoice
// @route   POST /api/invoices
// @access  Private
const createInvoice = async (req, res) => {
  try {
    const { clientName, clientEmail, items, status, dueDate } = req.body;

    const totalAmount = items.reduce((acc, item) => acc + (item.qty * item.price), 0);

    const invoice = await Invoice.create({
      userId: req.user.id,
      clientName,
      clientEmail,
      items,
      totalAmount,
      status: status || 'pending',
      dueDate
    });

    res.status(201).json(invoice);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update invoice status
// @route   PUT /api/invoices/:id
// @access  Private
const updateInvoice = async (req, res) => {
  try {
    const { status } = req.body;
    let invoice = await Invoice.findById(req.params.id);

    if (!invoice) return res.status(404).json({ message: 'Invoice not found' });
    
    if (invoice.userId.toString() !== req.user.id && req.user.role !== 'owner') {
      return res.status(401).json({ message: 'User not authorized' });
    }

    invoice.status = status;
    await invoice.save();

    res.status(200).json(invoice);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Delete invoice
// @route   DELETE /api/invoices/:id
// @access  Private
const deleteInvoice = async (req, res) => {
  try {
    const invoice = await Invoice.findById(req.params.id);

    if (!invoice) return res.status(404).json({ message: 'Invoice not found' });

    if (invoice.userId.toString() !== req.user.id && req.user.role !== 'owner') {
      return res.status(401).json({ message: 'User not authorized' });
    }

    await Invoice.findByIdAndDelete(req.params.id);
    res.status(200).json({ id: req.params.id });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Download invoice as PDF
// @route   GET /api/invoices/:id/download
// @access  Private
const downloadInvoice = async (req, res) => {
  try {
    const invoice = await Invoice.findById(req.params.id);

    if (!invoice) return res.status(404).json({ message: 'Invoice not found' });

    if (invoice.userId.toString() !== req.user.id && req.user.role !== 'owner') {
      return res.status(401).json({ message: 'User not authorized' });
    }

    generateInvoicePDF(invoice, req.user, res);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getInvoices,
  createInvoice,
  updateInvoice,
  deleteInvoice,
  downloadInvoice
};
