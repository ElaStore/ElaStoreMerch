import jsPDF from 'jspdf'

export const generateInvoicePDF = (cartItems, totalPrice) => {
  const doc = new jsPDF()
  
  // Configuración de colores - Basados en Ela Store (#F0D8BE)
  const primaryColor = [240, 216, 190] // #F0D8BE (beige pastel)
  const darkColor = [0, 0, 0] // Negro para mejor contraste
  
  // Encabezado
  doc.setFillColor(...primaryColor)
  doc.rect(0, 0, 210, 40, 'F')
  
  // Nombre "Ela Store" en color negro y negrita
  doc.setTextColor(0, 0, 0)
  doc.setFontSize(24)
  doc.setFont('helvetica', 'bold')
  doc.text('Ela Store', 105, 20, { align: 'center' })
  
  // "Factura de Compra" también en negro y negrita para buena visibilidad
  doc.setFontSize(12)
  doc.setFont('helvetica', 'bold')
  doc.setTextColor(0, 0, 0)
  doc.text('Factura de Compra', 105, 30, { align: 'center' })
  
  // Información de la factura - en negrita para mejor contraste
  doc.setTextColor(...darkColor)
  doc.setFontSize(10)
  doc.setFont('helvetica', 'bold')
  let yPos = 50
  
  const invoiceDate = new Date().toLocaleDateString('es-ES', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  })
  
  doc.text(`Fecha: ${invoiceDate}`, 20, yPos)
  doc.text(`Número de Factura: ${Date.now()}`, 20, yPos + 10)
  
  // Línea separadora
  doc.setDrawColor(...primaryColor)
  doc.setLineWidth(0.5)
  doc.line(20, yPos + 15, 190, yPos + 15)
  
  // Tabla de productos - en negrita
  yPos = yPos + 25
  doc.setFontSize(12)
  doc.setFont('helvetica', 'bold')
  doc.setTextColor(0, 0, 0)
  doc.text('Productos', 20, yPos)
  
  yPos = yPos + 10
  
  // Encabezados de la tabla
  doc.setFillColor(240, 240, 240)
  doc.rect(20, yPos - 5, 170, 8, 'F')
  
  doc.setFontSize(10)
  doc.setFont('helvetica', 'bold')
  doc.text('Producto', 25, yPos)
  doc.text('Cantidad', 110, yPos)
  doc.text('Precio Unit.', 140, yPos)
  doc.text('Total', 175, yPos)
  
  yPos = yPos + 8
  
  // Productos - en negrita para mejor contraste
  doc.setFont('helvetica', 'bold')
  doc.setTextColor(0, 0, 0)
  cartItems.forEach((item) => {
    if (yPos > 250) {
      doc.addPage()
      yPos = 20
    }
    
    const itemTotal = item.price * item.quantity
    const productName = item.name.length > 30 
      ? item.name.substring(0, 27) + '...' 
      : item.name
    
    doc.text(productName, 25, yPos)
    doc.text(item.quantity.toString(), 110, yPos)
    doc.text(`$${item.price.toFixed(2)}`, 140, yPos)
    doc.text(`$${itemTotal.toFixed(2)}`, 175, yPos)
    
    yPos = yPos + 8
  })
  
  // Línea separadora antes del total
  yPos = yPos + 5
  doc.setDrawColor(200, 200, 200)
  doc.line(20, yPos, 190, yPos)
  
  // Total - en negrita con fondo beige y texto negro
  yPos = yPos + 10
  doc.setFontSize(14)
  doc.setFont('helvetica', 'bold')
  doc.setFillColor(...primaryColor)
  doc.setTextColor(0, 0, 0)
  doc.rect(120, yPos - 6, 70, 10, 'F')
  doc.text('TOTAL:', 125, yPos)
  doc.text(`$${totalPrice.toFixed(2)}`, 185, yPos, { align: 'right' })
  
  // Pie de página - en negrita
  yPos = 280
  doc.setTextColor(0, 0, 0)
  doc.setFontSize(8)
  doc.setFont('helvetica', 'bold')
  doc.text('Gracias por su compra', 105, yPos, { align: 'center' })
  doc.text('www.elastore.com', 105, yPos + 5, { align: 'center' })
  
  // Descargar el PDF
  const fileName = `factura_ela_store_${Date.now()}.pdf`
  doc.save(fileName)
}

