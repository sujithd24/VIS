// CSV template for product import
export const productCSVTemplate = `name,sku,category,price,stock,description
Premium Memory Foam Mattress,MAT-001,Mattresses,899.99,45,High-quality memory foam mattress
Orthopedic Pillow,PIL-001,Pillows,49.99,120,Ergonomic orthopedic pillow
Hybrid Mattress,MAT-002,Mattresses,1099.99,30,Hybrid memory foam and spring mattress
Latex Pillow,PIL-002,Pillows,59.99,80,Natural latex pillow`;

export const downloadCSVTemplate = () => {
  const blob = new Blob([productCSVTemplate], { type: 'text/csv' });
  const url = window.URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'product_import_template.csv';
  a.click();
  window.URL.revokeObjectURL(url);
};

