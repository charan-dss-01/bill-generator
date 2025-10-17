import React, { useState } from "react";
import jsPDF from "jspdf";

const itemsList = [
  "thread reel",
  "needle pack",
  "lace roll",
  "zipper",
  "button pack",
  "saree fall",
  "lining cloth",
  "pico thread",
  "elastic roll",
  "velcro strip",
  "hook and eye set",
  "measuring tape",
  "fabric glue",
  "scissors",
  "tape",
  "tassel",
  "trimming lace",
  "border lace",
  "patch design",
  "mirror work piece",
  "embroidery thread",
  "piping roll",
  "inner wear",
  "bra",
  "saree cover",
  "petticoat cloth",
  "bindi pack",
  "safety pin pack",
  "hair clip",
  "ribbon roll",
  "keychain",
  "handkerchief",
  "toy car",
  "torch",
  "table fan",
  "thermometer",
  "charger",
  "mobile cover",
  "earphones",
  "usb cable"
];

const Invoice = ({ customer, items, onClose }) => {
  const total = items.reduce((sum, item) => sum + (item.quantity || 0) * (item.price || 0), 0);
  
  const downloadPDF = () => {
    const doc = new jsPDF();
    const pageWidth = doc.internal.pageSize.width;
    
    // Header Background
    doc.setFillColor(37, 99, 235);
    doc.rect(0, 0, pageWidth, 45, 'F');
    
    // Business Name
    doc.setFontSize(24);
    doc.setTextColor(255, 255, 255);
    doc.setFont(undefined, 'bold');
    doc.text("KAVITHA SAREE CENTER", pageWidth / 2, 20, { align: "center" });
    
    // Invoice Title
    doc.setFontSize(14);
    doc.setFont(undefined, 'normal');
    doc.text("INVOICE", pageWidth / 2, 30, { align: "center" });
    
    // Date
    const currentDate = new Date().toLocaleDateString('en-IN', { 
      day: '2-digit', 
      month: 'short', 
      year: 'numeric' 
    });
    doc.setFontSize(9);
    doc.text(`Date: ${currentDate}`, pageWidth / 2, 37, { align: "center" });
    
    // Customer Details Box
    doc.setFillColor(245, 247, 250);
    doc.roundedRect(15, 55, 180, 28, 3, 3, 'F');
    
    doc.setFontSize(11);
    doc.setTextColor(55, 65, 81);
    doc.setFont(undefined, 'bold');
    doc.text("BILL TO:", 20, 63);
    
    doc.setFontSize(10);
    doc.setFont(undefined, 'normal');
    doc.setTextColor(31, 41, 55);
    doc.text(`${customer.name || "N/A"}`, 20, 71);
    doc.setTextColor(107, 114, 128);
    doc.text(`Phone: ${customer.phone || "N/A"}`, 20, 78);
    
    // Table Header Background
    doc.setFillColor(37, 99, 235);
    doc.rect(15, 95, 180, 10, 'F');
    
    // Table Headers
    doc.setFontSize(10);
    doc.setTextColor(255, 255, 255);
    doc.setFont(undefined, 'bold');
    doc.text("ITEM", 20, 101);
    doc.text("QTY", 115, 101, { align: "center" });
    doc.text("PRICE", 145, 101, { align: "right" });
    doc.text("TOTAL", 185, 101, { align: "right" });
    
    // Items
    let yPos = 113;
    doc.setFont(undefined, 'normal');
    doc.setTextColor(31, 41, 55);
    
    items.forEach((item, index) => {
      const itemTotal = (item.quantity || 0) * (item.price || 0);
      
      // Alternating row background
      if (index % 2 === 0) {
        doc.setFillColor(249, 250, 251);
        doc.rect(15, yPos - 6, 180, 9, 'F');
      }
      
      doc.text(item.name || "Item", 20, yPos);
      doc.text(String(item.quantity || 0), 115, yPos, { align: "center" });
      doc.text(`Rs.${(item.price || 0).toFixed(2)}`, 145, yPos, { align: "right" });
      doc.text(`Rs.${itemTotal.toFixed(2)}`, 185, yPos, { align: "right" });
      yPos += 10;
    });
    
    // Total Section Background
    yPos += 5;
    doc.setFillColor(37, 99, 235);
    doc.rect(115, yPos - 3, 80, 12, 'F');
    
    // Total
    doc.setFontSize(13);
    doc.setFont(undefined, 'bold');
    doc.setTextColor(255, 255, 255);
    doc.text("TOTAL:", 145, yPos + 4, { align: "right" });
    doc.setFontSize(14);
    doc.text(`Rs.${total.toFixed(2)}`, 185, yPos + 4, { align: "right" });
    
    // Decorative Line
    yPos += 25;
    doc.setDrawColor(37, 99, 235);
    doc.setLineWidth(0.5);
    doc.line(15, yPos, 195, yPos);
    
    // Footer
    yPos += 10;
    doc.setFontSize(10);
    doc.setTextColor(107, 114, 128);
    doc.setFont(undefined, 'italic');
    doc.text("Thank you for your business!", pageWidth / 2, yPos, { align: "center" });
    
    doc.setFontSize(8);
    doc.setFont(undefined, 'normal');
    doc.text("For any queries, please contact us.", pageWidth / 2, yPos + 6, { align: "center" });
    
    // Bottom border decoration
    doc.setFillColor(37, 99, 235);
    doc.rect(0, 287, pageWidth, 10, 'F');
    
    // Download
    doc.save(`Kavitha_Saree_Center_${customer.name || "customer"}_${Date.now()}.pdf`);
  };
  
  const sendToWhatsApp = () => {
    // First download the PDF
    downloadPDF();
    
    // Then open WhatsApp
    const phone = customer.phone?.replace(/\D/g, ''); // Remove non-digits
    const message = encodeURIComponent(
      `Hello ${customer.name || 'Customer'}! 🙏\n\n` +
      `Your bill from Kavitha Saree Center is ready!\n` +
      `Total Amount: Rs.${total.toFixed(2)}\n\n` +
      `Thank you for shopping with us!`
    );
    
    // Open WhatsApp (works on both mobile and desktop)
    const whatsappUrl = phone 
      ? `https://wa.me/91${phone}?text=${message}`
      : `https://wa.me/?text=${message}`;
    
    window.open(whatsappUrl, '_blank');
  };
  
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-2xl p-6 max-w-md w-full max-h-[90vh] overflow-y-auto">
        <div className="text-center mb-6">
          <h2 className="text-2xl font-bold text-gray-800">Invoice</h2>
          <div className="h-1 w-16 bg-blue-600 mx-auto mt-2 rounded-full"></div>
        </div>
        
        <div className="mb-6 p-4 bg-gray-50 rounded-xl">
          <p className="text-sm text-gray-600">Customer</p>
          <p className="font-semibold text-gray-800">{customer.name || "N/A"}</p>
          <p className="text-sm text-gray-600 mt-1">{customer.phone || "N/A"}</p>
        </div>
        
        <div className="space-y-3 mb-6">
          {items.map((item, i) => (
            <div key={i} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
              <div className="flex-1">
                <p className="font-medium text-gray-800">{item.name || "Item"}</p>
                <p className="text-sm text-gray-600">{item.quantity} × ₹{item.price}</p>
              </div>
              <p className="font-semibold text-gray-800">₹{(item.quantity || 0) * (item.price || 0)}</p>
            </div>
          ))}
        </div>
        
        <div className="border-t-2 border-gray-200 pt-4 mb-6">
          <div className="flex justify-between items-center">
            <p className="text-lg font-bold text-gray-800">Total</p>
            <p className="text-2xl font-bold text-blue-600">₹{total}</p>
          </div>
        </div>
        
        <div className="flex gap-3">
          <button
            onClick={sendToWhatsApp}
            className="flex-1 bg-green-600 text-white py-3 rounded-xl font-semibold hover:bg-green-700 transition flex items-center justify-center gap-2"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
            </svg>
            Send via WhatsApp
          </button>
          <button
            onClick={downloadPDF}
            className="flex-1 bg-blue-600 text-white py-3 rounded-xl font-semibold hover:bg-blue-700 transition flex items-center justify-center gap-2"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            Download
          </button>
        </div>
        <button
          onClick={onClose}
          className="w-full mt-3 bg-gray-600 text-white py-3 rounded-xl font-semibold hover:bg-gray-700 transition"
        >
          Close
        </button>
      </div>
    </div>
  );
};

const BillForm = () => {
  const [customer, setCustomer] = useState({ name: "", phone: "" });
  const [items, setItems] = useState([{ name: "", quantity: 1, price: "" }]);
  const [showInvoice, setShowInvoice] = useState(false);

  const handleItemChange = (index, field, value) => {
    setItems((prev) => {
      const copy = [...prev];
      copy[index] = {
        ...copy[index],
        [field]: value,
        ...(field === "name" ? { showSuggestions: true } : {})
      };
      return copy;
    });
  };

  const selectSuggestion = (index, suggestion) => {
    setItems((prev) => {
      const copy = [...prev];
      copy[index] = { ...copy[index], name: suggestion, showSuggestions: false };
      return copy;
    });
  };

  const addItem = () =>
    setItems((prev) => [...prev, { name: "", quantity: 1, price: "" }]);

  const removeItem = (index) => setItems((prev) => prev.filter((_, i) => i !== index));

  const handleGenerate = () => setShowInvoice(true);

  const getSuggestions = (query) => {
    if (!query || query.trim() === "") return [];
    const q = query.toLowerCase();
    return itemsList.filter((it) => it.toLowerCase().startsWith(q));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-50 p-4 pb-24">
      {/* Header */}
      <div className="max-w-md mx-auto mb-6 text-center pt-4">
        <div className="inline-block p-3 bg-blue-600 rounded-2xl mb-3">
          <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
        </div>
        <h1 className="text-2xl font-bold text-gray-800 mb-1">Smart Billing</h1>
        <p className="text-sm text-gray-600">Create invoices quickly</p>
      </div>

      <div className="max-w-md mx-auto space-y-4">
        {/* Customer Info Card */}
        <div className="bg-white rounded-2xl p-5 shadow-sm">
          <h2 className="text-sm font-semibold text-gray-600 mb-3 uppercase tracking-wide">Customer Details</h2>
          <div className="space-y-3">
            <input
              type="text"
              placeholder="Customer Name"
              value={customer.name}
              onChange={(e) => setCustomer({ ...customer, name: e.target.value })}
              className="w-full border border-gray-200 rounded-xl p-3 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
            />
            <input
              type="text"
              placeholder="Phone Number"
              value={customer.phone}
              onChange={(e) => setCustomer({ ...customer, phone: e.target.value })}
              className="w-full border border-gray-200 rounded-xl p-3 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
            />
          </div>
        </div>

        {/* Items Section */}
        <div className="bg-white rounded-2xl p-5 shadow-sm">
          <h2 className="text-sm font-semibold text-gray-600 mb-4 uppercase tracking-wide">Items</h2>
          
          <div className="space-y-4">
            {items.map((item, i) => {
              const suggestions = getSuggestions(item.name);
              return (
                <div
                  key={i}
                  className="relative bg-gradient-to-br from-gray-50 to-white p-4 rounded-xl border-2 border-gray-100"
                >
                  {/* Remove Button */}
                  {i > 0 && (
                    <button
                      onClick={() => removeItem(i)}
                      className="absolute -top-2 -right-2 bg-red-500 text-white w-7 h-7 rounded-full hover:bg-red-600 shadow-md transition z-10 flex items-center justify-center"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    </button>
                  )}

                  {/* Item Name with Autocomplete */}
                  <div className="relative mb-3">
                    <label className="block text-xs font-semibold text-gray-600 mb-2 uppercase tracking-wide">
                      Item Name
                    </label>
                    <input
                      type="text"
                      placeholder="Search item..."
                      value={item.name}
                      onChange={(e) => handleItemChange(i, "name", e.target.value)}
                      onFocus={() =>
                        setItems((prev) => {
                          const copy = [...prev];
                          copy[i] = { ...copy[i], showSuggestions: true };
                          return copy;
                        })
                      }
                      onBlur={() =>
                        setTimeout(() => {
                          setItems((prev) => {
                            const copy = [...prev];
                            copy[i] = { ...copy[i], showSuggestions: false };
                            return copy;
                          });
                        }, 150)
                      }
                      className="w-full border border-gray-200 rounded-xl p-3 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
                    />
                    {item.showSuggestions && suggestions.length > 0 && (
                      <ul className="absolute left-0 right-0 bg-white border-2 border-blue-200 rounded-xl mt-2 shadow-xl max-h-48 overflow-y-auto z-20">
                        {suggestions.map((s, idx) => (
                          <li
                            key={idx}
                            onMouseDown={(e) => {
                              e.preventDefault();
                              selectSuggestion(i, s);
                            }}
                            className="p-3 hover:bg-blue-50 cursor-pointer text-gray-700 border-b border-gray-100 last:border-0 transition"
                          >
                            {s}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>

                  {/* Quantity and Price */}
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-semibold text-gray-600 mb-2 uppercase tracking-wide">
                        Quantity
                      </label>
                      <input
                        type="number"
                        placeholder="0"
                        value={item.quantity || ""}
                        onChange={(e) => handleItemChange(i, "quantity", Number(e.target.value))}
                        className="w-full border border-gray-200 rounded-xl p-3 text-center focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
                        min="1"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-gray-600 mb-2 uppercase tracking-wide">
                        Price (₹)
                      </label>
                      <input
                        type="number"
                        placeholder="0"
                        value={item.price || ""}
                        onChange={(e) => handleItemChange(i, "price", Number(e.target.value))}
                        className="w-full border border-gray-200 rounded-xl p-3 text-center focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
                        min="0"
                      />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Add Item Button */}
          <button
            onClick={addItem}
            className="w-full mt-4 bg-gradient-to-r from-green-500 to-green-600 text-white py-3 rounded-xl font-semibold hover:from-green-600 hover:to-green-700 transition shadow-sm flex items-center justify-center gap-2"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            Add Item
          </button>
        </div>
      </div>

      {/* Fixed Bottom Generate Button */}
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-white via-white to-transparent">
        <div className="max-w-md mx-auto">
          <button
            onClick={handleGenerate}
            className="w-full bg-gradient-to-r from-blue-600 to-blue-700 text-white py-4 rounded-2xl font-bold text-lg hover:from-blue-700 hover:to-blue-800 transition shadow-lg"
          >
            Generate Bill
          </button>
        </div>
      </div>

      {showInvoice && <Invoice customer={customer} items={items} onClose={() => setShowInvoice(false)} />}
    </div>
  );
};

export default BillForm;