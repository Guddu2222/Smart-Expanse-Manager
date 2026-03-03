const PDFDocument = require('pdfkit');

const generateInvoicePDF = (invoice, user, res) => {
  const doc = new PDFDocument({ margin: 50 });

  res.setHeader('Content-Type', 'application/pdf');
  res.setHeader(
    'Content-Disposition',
    `attachment; filename=invoice-${invoice._id}.pdf`
  );

  doc.pipe(res);

  // Header
  doc
    .fillColor('#444444')
    .fontSize(20)
    .text('INVOICE', 50, 50)
    .fontSize(10)
    .text(`Invoice Number: ${invoice._id}`, 50, 80)
    .text(`Date: ${new Date(invoice.createdAt).toLocaleDateString()}`, 50, 95)
    .text(`Due Date: ${new Date(invoice.dueDate).toLocaleDateString()}`, 50, 110)
    .text(`Status: ${invoice.status.toUpperCase()}`, 50, 125);

  // Sender / Biller info
  doc
    .text(`Biller: ${user.name}`, 300, 80)
    .text(`Email: ${user.email}`, 300, 95);

  // Client info
  doc
    .text(`Billed To: ${invoice.clientName}`, 50, 160)
    .text(`Client Email: ${invoice.clientEmail}`, 50, 175);

  doc.moveDown(3);

  // Table Setup
  const invoiceTableTop = 230;
  
  doc
    .fontSize(10)
    .text('Description', 50, invoiceTableTop)
    .text('Quantity', 280, invoiceTableTop)
    .text('Price', 350, invoiceTableTop)
    .text('Line Total', 450, invoiceTableTop);

  doc
    .moveTo(50, invoiceTableTop + 15)
    .lineTo(550, invoiceTableTop + 15)
    .stroke();

  let position = invoiceTableTop + 30;

  invoice.items.forEach((item, i) => {
    const lineTotal = item.qty * item.price;
    
    doc
      .fontSize(10)
      .text(item.description, 50, position)
      .text(item.qty, 280, position)
      .text(`$${item.price.toFixed(2)}`, 350, position)
      .text(`$${lineTotal.toFixed(2)}`, 450, position);
      
    position += 20;
  });

  doc
    .moveTo(50, position)
    .lineTo(550, position)
    .stroke();

  position += 15;

  doc
    .fontSize(12)
    .font('Helvetica-Bold')
    .text('Total Amount:', 350, position)
    .text(`$${invoice.totalAmount.toFixed(2)}`, 450, position);

  doc.end();
};

module.exports = { generateInvoicePDF };
