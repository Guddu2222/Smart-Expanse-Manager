const express = require('express');
const router = express.Router();
const {
  getInvoices,
  createInvoice,
  updateInvoice,
  deleteInvoice,
  downloadInvoice
} = require('../controllers/invoiceController');

const { protect } = require('../middleware/authMiddleware');

router.route('/')
  .get(protect, getInvoices)
  .post(protect, createInvoice);

router.route('/:id')
  .put(protect, updateInvoice)
  .delete(protect, deleteInvoice);

router.route('/:id/download')
  .get(protect, downloadInvoice);

module.exports = router;
