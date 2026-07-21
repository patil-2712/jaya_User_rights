
// // // /app/admin/reports/order-full-report/page.js
// // 'use client';

// // import { useState, useEffect, useMemo } from 'react';

// // export default function OrderFullReport() {
// //   const [reportData, setReportData] = useState([]);
// //   const [loading, setLoading] = useState(true);
// //   const [error, setError] = useState(null);
// //   const [searchTerm, setSearchTerm] = useState("");
// //   const [podStatusFilter, setPodStatusFilter] = useState("all");
// //   const [orderStatusFilter, setOrderStatusFilter] = useState("all");
// //   const [dateFrom, setDateFrom] = useState("");
// //   const [dateTo, setDateTo] = useState("");
// //   const [currentPage, setCurrentPage] = useState(1);
// //   const itemsPerPage = 10;
// //   const [summary, setSummary] = useState(null);

// //   useEffect(() => {
// //     fetchReport();
// //   }, []);

// //   const fetchReport = async () => {
// //     setLoading(true);
// //     try {
// //       const token = localStorage.getItem('token');
// //       const res = await fetch('/api/reports/order-full-report', {
// //         headers: { Authorization: `Bearer ${token}` },
// //       });
// //       const data = await res.json();
      
// //       if (data.success && Array.isArray(data.data)) {
// //         setReportData(data.data);
// //         setSummary(data.summary);
// //       } else {
// //         setReportData([]);
// //         setError(data.message || 'No data found');
// //       }
// //     } catch (err) {
// //       console.error('Error fetching report:', err);
// //       setError('Failed to fetch report data');
// //     } finally {
// //       setLoading(false);
// //     }
// //   };

// //   // Filter report data
// //   const filteredData = useMemo(() => {
// //     return reportData.filter(item => {
// //       // Search filter
// //       const searchMatch = searchTerm === "" || 
// //         item.orderNo.toLowerCase().includes(searchTerm.toLowerCase()) ||
// //         item.partyName.toLowerCase().includes(searchTerm.toLowerCase()) ||
// //         item.vendorName.toLowerCase().includes(searchTerm.toLowerCase()) ||
// //         item.lrNo.toLowerCase().includes(searchTerm.toLowerCase()) ||
// //         item.locationTo.toLowerCase().includes(searchTerm.toLowerCase());

// //       // POD Status filter
// //       const podMatch = podStatusFilter === "all" || item.podStatus === podStatusFilter;

// //       // Order Status filter
// //       const orderMatch = orderStatusFilter === "all" || item.orderStatus === orderStatusFilter;

// //       // Date range filter
// //       let dateMatch = true;
// //       if (dateFrom || dateTo) {
// //         const orderDate = new Date(item.orderReceivedDate);
        
// //         if (dateFrom) {
// //           const fromDate = new Date(dateFrom);
// //           if (orderDate < fromDate) dateMatch = false;
// //         }
// //         if (dateTo) {
// //           const toDate = new Date(dateTo);
// //           toDate.setHours(23, 59, 59);
// //           if (orderDate > toDate) dateMatch = false;
// //         }
// //       }

// //       return searchMatch && podMatch && orderMatch && dateMatch;
// //     });
// //   }, [reportData, searchTerm, podStatusFilter, orderStatusFilter, dateFrom, dateTo]);

// //   // Pagination
// //   const totalPages = Math.ceil(filteredData.length / itemsPerPage);
// //   const paginatedData = useMemo(() => {
// //     const startIndex = (currentPage - 1) * itemsPerPage;
// //     return filteredData.slice(startIndex, startIndex + itemsPerPage);
// //   }, [filteredData, currentPage]);

// //   // Get status color
// //   const getStatusColor = (status) => {
// //     const colors = {
// //       'Pending': 'bg-yellow-100 text-yellow-800',
// //       'Partial': 'bg-orange-100 text-orange-800',
// //       'Completed': 'bg-green-100 text-green-800',
// //       'Cleared': 'bg-green-100 text-green-800',
// //       'Received': 'bg-blue-100 text-blue-800',
// //       'Rejected': 'bg-red-100 text-red-800',
// //       'Draft': 'bg-gray-100 text-gray-800',
// //       'Submitted': 'bg-purple-100 text-purple-800',
// //       'Approved': 'bg-emerald-100 text-emerald-800',
// //       'Open': 'bg-green-100 text-green-800',
// //       'Hold': 'bg-yellow-100 text-yellow-800',
// //       'Cancelled': 'bg-red-100 text-red-800'
// //     };
// //     return colors[status] || 'bg-gray-100 text-gray-800';
// //   };

// //   // Get age color
// //   const getAgeColor = (days) => {
// //     if (days > 30) return 'bg-red-100 text-red-800';
// //     if (days > 15) return 'bg-orange-100 text-orange-800';
// //     return 'bg-green-100 text-green-800';
// //   };

// //   // Export to CSV
// //   const exportToCSV = () => {
// //     const headers = [
// //       'Party Name', 'Company', 'Vendor Name', 'Order No', 'Order Received Date',
// //       'Order Placed', 'Order Age (days)', 'Location (To)', 'Weight (MT)',
// //       'Other Charges', 'Total Amount', 'LR No', 'Invoice No', 'Vehicle Placed Date',
// //       'Vehicle Left Warehouse', 'Adv Amount', 'Status (Ad amt)', 'Additional Charges',
// //       'Balance', 'Status (Balance)', 'POD Status', 'POD Remark', 'Order Status'
// //     ];
    
// //     const csvRows = [headers];
    
// //     filteredData.forEach(item => {
// //       csvRows.push([
// //         `"${item.partyName}"`,
// //         `"${item.company}"`,
// //         `"${item.vendorName}"`,
// //         `"${item.orderNo}"`,
// //         item.orderReceivedDate,
// //         item.orderPlaced,
// //         item.orderAgeDays,
// //         `"${item.locationTo}"`,
// //         item.weightMT,
// //         item.otherCharges,
// //         item.totalAmount,
// //         `"${item.lrNo}"`,
// //         `"${item.invoiceNo}"`,
// //         item.vehiclePlacedDate || '-',
// //         item.vehicleLeftWarehouse || '-',
// //         item.advAmount,
// //         `"${item.statusAdAmt}"`,
// //         item.additionalCharges,
// //         item.balance,
// //         `"${item.statusBalance}"`,
// //         `"${item.podStatus}"`,
// //         `"${item.podRemark}"`,
// //         `"${item.orderStatus}"`
// //       ]);
// //     });
    
// //     const csvContent = csvRows.map(row => row.join(',')).join('\n');
// //     const blob = new Blob([`\uFEFF${csvContent}`], { type: 'text/csv;charset=utf-8;' });
// //     const url = URL.createObjectURL(blob);
// //     const a = document.createElement('a');
// //     a.href = url;
// //     a.download = `order_full_report_${new Date().toISOString().split('T')[0]}.csv`;
// //     a.click();
// //     URL.revokeObjectURL(url);
// //   };

// //   return (
// //     <div className="min-h-screen bg-gradient-to-br from-slate-50 to-white p-4">
// //       {/* Header */}
// //       <div className="mb-6">
// //         <h1 className="text-2xl font-bold text-slate-900">Order Full Report</h1>
// //         <p className="text-sm text-slate-600 mt-1">Complete order lifecycle report with LR, POD, and payment status</p>
// //       </div>

// //       {/* Summary Stats Cards */}
// //       {summary && (
// //         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
// //           <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm">
// //             <div className="text-xs text-slate-600">Total Orders</div>
// //             <div className="text-2xl font-bold text-slate-900">{summary.totalOrders}</div>
// //           </div>
// //           <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm">
// //             <div className="text-xs text-slate-600">Total Weight (MT)</div>
// //             <div className="text-2xl font-bold text-slate-900">{summary.totalWeight?.toFixed(2) || 0}</div>
// //           </div>
// //           <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm">
// //             <div className="text-xs text-slate-600">Total Amount (₹)</div>
// //             <div className="text-2xl font-bold text-emerald-600">₹{summary.totalAmount?.toLocaleString('en-IN') || 0}</div>
// //           </div>
// //           <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm">
// //             <div className="text-xs text-slate-600">Total Balance (₹)</div>
// //             <div className="text-2xl font-bold text-orange-600">₹{summary.totalBalance?.toLocaleString('en-IN') || 0}</div>
// //           </div>
// //         </div>
// //       )}

// //       {/* Filters Section */}
// //       <div className="bg-white rounded-xl border border-slate-200 p-4 mb-6 shadow-sm">
// //         <div className="grid grid-cols-1 md:grid-cols-6 gap-4">
// //           <div className="md:col-span-2">
// //             <label className="block text-xs font-semibold text-slate-600 mb-1">Search</label>
// //             <input
// //               type="text"
// //               value={searchTerm}
// //               onChange={(e) => setSearchTerm(e.target.value)}
// //               placeholder="Order No, Party, LR No..."
// //               className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-sky-500"
// //             />
// //           </div>
          
// //           <div>
// //             <label className="block text-xs font-semibold text-slate-600 mb-1">POD Status</label>
// //             <select
// //               value={podStatusFilter}
// //               onChange={(e) => setPodStatusFilter(e.target.value)}
// //               className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-sky-500"
// //             >
// //               <option value="all">All Status</option>
// //               <option value="Pending">Pending</option>
// //               <option value="Received">Received</option>
// //               <option value="Partial">Partial</option>
// //               <option value="Rejected">Rejected</option>
// //               <option value="Clear & Ok">Clear & Ok</option>
// //               <option value="Deductions">Deductions</option>
// //             </select>
// //           </div>
          
// //           <div>
// //             <label className="block text-xs font-semibold text-slate-600 mb-1">Order Status</label>
// //             <select
// //               value={orderStatusFilter}
// //               onChange={(e) => setOrderStatusFilter(e.target.value)}
// //               className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-sky-500"
// //             >
// //               <option value="all">All Status</option>
// //               <option value="Draft">Draft</option>
// //               <option value="Submitted">Submitted</option>
// //               <option value="Approved">Approved</option>
// //               <option value="Completed">Completed</option>
// //               <option value="Cancelled">Cancelled</option>
// //             </select>
// //           </div>
          
// //           <div>
// //             <label className="block text-xs font-semibold text-slate-600 mb-1">Date From</label>
// //             <input
// //               type="date"
// //               value={dateFrom}
// //               onChange={(e) => setDateFrom(e.target.value)}
// //               className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-sky-500"
// //             />
// //           </div>
          
// //           <div>
// //             <label className="block text-xs font-semibold text-slate-600 mb-1">Date To</label>
// //             <input
// //               type="date"
// //               value={dateTo}
// //               onChange={(e) => setDateTo(e.target.value)}
// //               className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-sky-500"
// //             />
// //           </div>
// //         </div>
        
// //         <div className="flex justify-between items-center mt-4">
// //           <div className="text-sm text-slate-600">
// //             Showing {paginatedData.length} of {filteredData.length} entries
// //           </div>
// //           <div className="flex gap-2">
// //             <button
// //               onClick={exportToCSV}
// //               disabled={filteredData.length === 0}
// //               className={`px-4 py-2 text-sm font-semibold rounded-lg transition flex items-center gap-2 ${
// //                 filteredData.length === 0 
// //                   ? 'bg-gray-300 cursor-not-allowed text-gray-500' 
// //                   : 'bg-emerald-600 hover:bg-emerald-700 text-white'
// //               }`}
// //             >
// //               <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
// //                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
// //               </svg>
// //               Export CSV
// //             </button>
// //             <button
// //               onClick={fetchReport}
// //               className="px-4 py-2 bg-sky-600 text-white text-sm font-semibold rounded-lg hover:bg-sky-700 transition"
// //             >
// //               Refresh Data
// //             </button>
// //           </div>
// //         </div>
// //       </div>

// //       {/* Table Section */}
// //       <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm">
// //         {loading ? (
// //           <div className="p-8 text-center">
// //             <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-sky-600 mx-auto"></div>
// //             <p className="mt-2 text-sm text-slate-600">Loading report data...</p>
// //           </div>
// //         ) : error ? (
// //           <div className="p-8 text-center">
// //             <p className="text-red-600">{error}</p>
// //             <button
// //               onClick={fetchReport}
// //               className="mt-2 px-4 py-2 bg-sky-600 text-white rounded-lg text-sm"
// //             >
// //               Retry
// //             </button>
// //           </div>
// //         ) : paginatedData.length === 0 ? (
// //           <div className="p-8 text-center">
// //             <p className="text-slate-600">No data found</p>
// //           </div>
// //         ) : (
// //           <>
// //             <div className="overflow-x-auto">
// //               <table className="w-full text-sm">
// //                 <thead className="bg-slate-50 border-b border-slate-200">
// //                   <tr>
// //                     <th className="px-3 py-3 text-left text-xs font-semibold text-slate-600">Order No</th>
// //                     <th className="px-3 py-3 text-left text-xs font-semibold text-slate-600">Party Name</th>
// //                     <th className="px-3 py-3 text-left text-xs font-semibold text-slate-600">Company</th>
// //                     <th className="px-3 py-3 text-left text-xs font-semibold text-slate-600">Vendor Name</th>
// //                     <th className="px-3 py-3 text-left text-xs font-semibold text-slate-600">Order Date</th>
// //                     <th className="px-3 py-3 text-left text-xs font-semibold text-slate-600">Order Age</th>
// //                     <th className="px-3 py-3 text-left text-xs font-semibold text-slate-600">Location (To)</th>
// //                     <th className="px-3 py-3 text-left text-xs font-semibold text-slate-600">Weight (MT)</th>
// //                     <th className="px-3 py-3 text-left text-xs font-semibold text-slate-600">Total Amount</th>
// //                     <th className="px-3 py-3 text-left text-xs font-semibold text-slate-600">LR No</th>
// //                     <th className="px-3 py-3 text-left text-xs font-semibold text-slate-600">Invoice No</th>
// //                     <th className="px-3 py-3 text-left text-xs font-semibold text-slate-600">Adv Amount</th>
// //                     <th className="px-3 py-3 text-left text-xs font-semibold text-slate-600">Adv Status</th>
// //                     <th className="px-3 py-3 text-left text-xs font-semibold text-slate-600">Add. Charges</th>
// //                     <th className="px-3 py-3 text-left text-xs font-semibold text-slate-600">Balance</th>
// //                     <th className="px-3 py-3 text-left text-xs font-semibold text-slate-600">Balance Status</th>
// //                     <th className="px-3 py-3 text-left text-xs font-semibold text-slate-600">POD Status</th>
// //                     <th className="px-3 py-3 text-left text-xs font-semibold text-slate-600">POD Remark</th>
// //                     <th className="px-3 py-3 text-left text-xs font-semibold text-slate-600">Order Status</th>
// //                   </tr>
// //                 </thead>
// //                 <tbody className="divide-y divide-slate-100">
// //                   {paginatedData.map((row, idx) => (
// //                     <tr key={idx} className="hover:bg-slate-50 transition-colors">
// //                       <td className="px-3 py-2 font-mono text-xs font-bold text-sky-600">{row.orderNo}</td>
// //                       <td className="px-3 py-2 text-slate-700">{row.partyName}</td>
// //                       <td className="px-3 py-2 text-slate-700">{row.company}</td>
// //                       <td className="px-3 py-2 text-slate-700">{row.vendorName}</td>
// //                       <td className="px-3 py-2 text-slate-600">{row.orderReceivedDate}</td>
// //                       <td className="px-3 py-2">
// //                         <span className={`inline-flex px-2 py-1 rounded-full text-xs font-semibold ${getAgeColor(row.orderAgeDays)}`}>
// //                           {row.orderAgeDays} days
// //                         </span>
// //                       </td>
// //                       <td className="px-3 py-2 text-slate-600 max-w-[150px] truncate" title={row.locationTo}>{row.locationTo}</td>
// //                       <td className="px-3 py-2 text-right font-medium text-slate-900">{row.weightMT?.toFixed(2)}</td>
// //                       <td className="px-3 py-2 text-right font-semibold text-emerald-600">₹{row.totalAmount?.toLocaleString('en-IN')}</td>
// //                       <td className="px-3 py-2 font-mono text-xs text-slate-600">{row.lrNo}</td>
// //                       <td className="px-3 py-2 font-mono text-xs text-slate-600">{row.invoiceNo}</td>
// //                       <td className="px-3 py-2 text-right text-blue-600">₹{row.advAmount?.toLocaleString('en-IN')}</td>
// //                       <td className="px-3 py-2">
// //                         <span className={`inline-flex px-2 py-1 rounded-full text-xs font-semibold ${getStatusColor(row.statusAdAmt)}`}>
// //                           {row.statusAdAmt}
// //                         </span>
// //                       </td>
// //                       <td className="px-3 py-2 text-right text-orange-600">₹{row.additionalCharges?.toLocaleString('en-IN')}</td>
// //                       <td className="px-3 py-2 text-right font-semibold">₹{row.balance?.toLocaleString('en-IN')}</td>
// //                       <td className="px-3 py-2">
// //                         <span className={`inline-flex px-2 py-1 rounded-full text-xs font-semibold ${getStatusColor(row.statusBalance)}`}>
// //                           {row.statusBalance}
// //                         </span>
// //                       </td>
// //                       <td className="px-3 py-2">
// //                         <span className={`inline-flex px-2 py-1 rounded-full text-xs font-semibold ${getStatusColor(row.podStatus)}`}>
// //                           {row.podStatus}
// //                         </span>
// //                       </td>
// //                       <td className="px-3 py-2 text-slate-500 max-w-[200px] truncate" title={row.podRemark}>{row.podRemark || '-'}</td>
// //                       <td className="px-3 py-2">
// //                         <span className={`inline-flex px-2 py-1 rounded-full text-xs font-semibold ${getStatusColor(row.orderStatus)}`}>
// //                           {row.orderStatus}
// //                         </span>
// //                       </td>
// //                     </tr>
// //                   ))}
// //                 </tbody>
// //               </table>
// //             </div>

// //             {/* Pagination */}
// //             {totalPages > 1 && (
// //               <div className="px-4 py-3 border-t border-slate-200 flex justify-between items-center">
// //                 <div className="text-sm text-slate-600">
// //                   Page {currentPage} of {totalPages}
// //                 </div>
// //                 <div className="flex gap-2">
// //                   <button
// //                     onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
// //                     disabled={currentPage === 1}
// //                     className="px-3 py-1 border border-slate-300 rounded-lg text-sm disabled:opacity-50 disabled:cursor-not-allowed hover:bg-slate-50 transition"
// //                   >
// //                     Previous
// //                   </button>
// //                   <button
// //                     onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
// //                     disabled={currentPage === totalPages}
// //                     className="px-3 py-1 border border-slate-300 rounded-lg text-sm disabled:opacity-50 disabled:cursor-not-allowed hover:bg-slate-50 transition"
// //                   >
// //                     Next
// //                   </button>
// //                 </div>
// //               </div>
// //             )}
// //           </>
// //         )}
// //       </div>

// //       {/* Summary Stats Bottom */}
// //       {summary && (
// //         <div className="mt-4 grid grid-cols-1 md:grid-cols-4 gap-4">
// //           <div className="bg-white rounded-lg border border-slate-200 p-3">
// //             <div className="text-xs text-slate-600">Orders by Status</div>
// //             <div className="mt-1 space-y-1">
// //               <div className="flex justify-between text-xs">
// //                 <span>Draft:</span>
// //                 <span className="font-semibold">{summary.ordersByStatus?.Draft || 0}</span>
// //               </div>
// //               <div className="flex justify-between text-xs">
// //                 <span>Submitted:</span>
// //                 <span className="font-semibold">{summary.ordersByStatus?.Submitted || 0}</span>
// //               </div>
// //               <div className="flex justify-between text-xs">
// //                 <span>Approved:</span>
// //                 <span className="font-semibold">{summary.ordersByStatus?.Approved || 0}</span>
// //               </div>
// //               <div className="flex justify-between text-xs">
// //                 <span>Completed:</span>
// //                 <span className="font-semibold">{summary.ordersByStatus?.Completed || 0}</span>
// //               </div>
// //               <div className="flex justify-between text-xs">
// //                 <span>Cancelled:</span>
// //                 <span className="font-semibold">{summary.ordersByStatus?.Cancelled || 0}</span>
// //               </div>
// //             </div>
// //           </div>
          
// //           <div className="bg-white rounded-lg border border-slate-200 p-3">
// //             <div className="text-xs text-slate-600">POD Status Summary</div>
// //             <div className="mt-1 space-y-1">
// //               <div className="flex justify-between text-xs">
// //                 <span>Pending:</span>
// //                 <span className="font-semibold">{summary.podStatusSummary?.Pending || 0}</span>
// //               </div>
// //               <div className="flex justify-between text-xs">
// //                 <span>Received:</span>
// //                 <span className="font-semibold">{summary.podStatusSummary?.Received || 0}</span>
// //               </div>
// //               <div className="flex justify-between text-xs">
// //                 <span>Partial:</span>
// //                 <span className="font-semibold">{summary.podStatusSummary?.Partial || 0}</span>
// //               </div>
// //               <div className="flex justify-between text-xs">
// //                 <span>Clear & Ok:</span>
// //                 <span className="font-semibold">{summary.podStatusSummary?.['Clear & Ok'] || 0}</span>
// //               </div>
// //             </div>
// //           </div>
          
// //           <div className="bg-white rounded-lg border border-slate-200 p-3">
// //             <div className="text-xs text-slate-600">Advance Payment Status</div>
// //             <div className="mt-1 space-y-1">
// //               <div className="flex justify-between text-xs">
// //                 <span>Pending:</span>
// //                 <span className="font-semibold">{summary.paymentStatusSummary?.Pending || 0}</span>
// //               </div>
// //               <div className="flex justify-between text-xs">
// //                 <span>Partial:</span>
// //                 <span className="font-semibold">{summary.paymentStatusSummary?.Partial || 0}</span>
// //               </div>
// //               <div className="flex justify-between text-xs">
// //                 <span>Completed:</span>
// //                 <span className="font-semibold">{summary.paymentStatusSummary?.Completed || 0}</span>
// //               </div>
// //             </div>
// //           </div>
          
// //           <div className="bg-white rounded-lg border border-slate-200 p-3">
// //             <div className="text-xs text-slate-600">Balance Status</div>
// //             <div className="mt-1 space-y-1">
// //               <div className="flex justify-between text-xs">
// //                 <span>Pending:</span>
// //                 <span className="font-semibold">{summary.balanceStatusSummary?.Pending || 0}</span>
// //               </div>
// //               <div className="flex justify-between text-xs">
// //                 <span>Partial:</span>
// //                 <span className="font-semibold">{summary.balanceStatusSummary?.Partial || 0}</span>
// //               </div>
// //               <div className="flex justify-between text-xs">
// //                 <span>Cleared:</span>
// //                 <span className="font-semibold">{summary.balanceStatusSummary?.Cleared || 0}</span>
// //               </div>
// //             </div>
// //           </div>
// //         </div>
// //       )}
// //     </div>
// //   );
// // }

// // /app/admin/reports/order-full-report/page.js
// 'use client';

// import { useState, useEffect, useMemo } from 'react';

// import { usePermission } from '../hooks/usePermission';
// import Link from "next/link";

// export default function OrderFullReport() {
//   const { canView, loading: permissionLoading } = usePermission();
//   const [reportData, setReportData] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);
//   const [searchTerm, setSearchTerm] = useState("");
//   const [podStatusFilter, setPodStatusFilter] = useState("all");
//   const [orderStatusFilter, setOrderStatusFilter] = useState("all");
//   const [dateFrom, setDateFrom] = useState("");
//   const [dateTo, setDateTo] = useState("");
//   const [currentPage, setCurrentPage] = useState(1);
//   const itemsPerPage = 10;
//   const [summary, setSummary] = useState(null);

//   const MODULE_NAME = 'order-full-report';

//   useEffect(() => {
//     if (!permissionLoading && canView(MODULE_NAME)) {
//       fetchReport();
//     }
//   }, [permissionLoading, canView]);

//   const fetchReport = async () => {
//     setLoading(true);
//     try {
//       const token = localStorage.getItem('token');
//       const res = await fetch('/api/reports/order-full-report', {
//         headers: { Authorization: `Bearer ${token}` },
//       });
//       const data = await res.json();
      
//       if (data.success && Array.isArray(data.data)) {
//         setReportData(data.data);
//         setSummary(data.summary);
//       } else {
//         setReportData([]);
//         setError(data.message || 'No data found');
//       }
//     } catch (err) {
//       console.error('Error fetching report:', err);
//       setError('Failed to fetch report data');
//     } finally {
//       setLoading(false);
//     }
//   };

//   // Filter report data
//   const filteredData = useMemo(() => {
//     return reportData.filter(item => {
//       // Search filter
//       const searchMatch = searchTerm === "" || 
//         item.orderNo.toLowerCase().includes(searchTerm.toLowerCase()) ||
//         item.partyName.toLowerCase().includes(searchTerm.toLowerCase()) ||
//         item.vendorName.toLowerCase().includes(searchTerm.toLowerCase()) ||
//         item.lrNo.toLowerCase().includes(searchTerm.toLowerCase()) ||
//         item.locationTo.toLowerCase().includes(searchTerm.toLowerCase());

//       // POD Status filter
//       const podMatch = podStatusFilter === "all" || item.podStatus === podStatusFilter;

//       // Order Status filter
//       const orderMatch = orderStatusFilter === "all" || item.orderStatus === orderStatusFilter;

//       // Date range filter
//       let dateMatch = true;
//       if (dateFrom || dateTo) {
//         const orderDate = new Date(item.orderReceivedDate);
        
//         if (dateFrom) {
//           const fromDate = new Date(dateFrom);
//           if (orderDate < fromDate) dateMatch = false;
//         }
//         if (dateTo) {
//           const toDate = new Date(dateTo);
//           toDate.setHours(23, 59, 59);
//           if (orderDate > toDate) dateMatch = false;
//         }
//       }

//       return searchMatch && podMatch && orderMatch && dateMatch;
//     });
//   }, [reportData, searchTerm, podStatusFilter, orderStatusFilter, dateFrom, dateTo]);

//   // Pagination
//   const totalPages = Math.ceil(filteredData.length / itemsPerPage);
//   const paginatedData = useMemo(() => {
//     const startIndex = (currentPage - 1) * itemsPerPage;
//     return filteredData.slice(startIndex, startIndex + itemsPerPage);
//   }, [filteredData, currentPage]);

//   // Get status color
//   const getStatusColor = (status) => {
//     const colors = {
//       'Pending': 'bg-yellow-100 text-yellow-800',
//       'Partial': 'bg-orange-100 text-orange-800',
//       'Completed': 'bg-green-100 text-green-800',
//       'Cleared': 'bg-green-100 text-green-800',
//       'Received': 'bg-blue-100 text-blue-800',
//       'Rejected': 'bg-red-100 text-red-800',
//       'Draft': 'bg-gray-100 text-gray-800',
//       'Submitted': 'bg-purple-100 text-purple-800',
//       'Approved': 'bg-emerald-100 text-emerald-800',
//       'Open': 'bg-green-100 text-green-800',
//       'Hold': 'bg-yellow-100 text-yellow-800',
//       'Cancelled': 'bg-red-100 text-red-800'
//     };
//     return colors[status] || 'bg-gray-100 text-gray-800';
//   };

//   // Get age color
//   const getAgeColor = (days) => {
//     if (days > 30) return 'bg-red-100 text-red-800';
//     if (days > 15) return 'bg-orange-100 text-orange-800';
//     return 'bg-green-100 text-green-800';
//   };

//   // Export to CSV (view only - download data)
//   const exportToCSV = () => {
//     const headers = [
//       'Party Name', 'Company', 'Vendor Name', 'Order No', 'Order Received Date',
//       'Order Placed', 'Order Age (days)', 'Location (To)', 'Weight (MT)',
//       'Other Charges', 'Total Amount', 'LR No', 'Invoice No', 'Vehicle Placed Date',
//       'Vehicle Left Warehouse', 'Adv Amount', 'Status (Ad amt)', 'Additional Charges',
//       'Balance', 'Status (Balance)', 'POD Status', 'POD Remark', 'Order Status'
//     ];
    
//     const csvRows = [headers];
    
//     filteredData.forEach(item => {
//       csvRows.push([
//         `"${item.partyName}"`,
//         `"${item.company}"`,
//         `"${item.vendorName}"`,
//         `"${item.orderNo}"`,
//         item.orderReceivedDate,
//         item.orderPlaced,
//         item.orderAgeDays,
//         `"${item.locationTo}"`,
//         item.weightMT,
//         item.otherCharges,
//         item.totalAmount,
//         `"${item.lrNo}"`,
//         `"${item.invoiceNo}"`,
//         item.vehiclePlacedDate || '-',
//         item.vehicleLeftWarehouse || '-',
//         item.advAmount,
//         `"${item.statusAdAmt}"`,
//         item.additionalCharges,
//         item.balance,
//         `"${item.statusBalance}"`,
//         `"${item.podStatus}"`,
//         `"${item.podRemark}"`,
//         `"${item.orderStatus}"`
//       ]);
//     });
    
//     const csvContent = csvRows.map(row => row.join(',')).join('\n');
//     const blob = new Blob([`\uFEFF${csvContent}`], { type: 'text/csv;charset=utf-8;' });
//     const url = URL.createObjectURL(blob);
//     const a = document.createElement('a');
//     a.href = url;
//     a.download = `order_full_report_${new Date().toISOString().split('T')[0]}.csv`;
//     a.click();
//     URL.revokeObjectURL(url);
//   };

//   // Show loading while permissions are being loaded
//   if (permissionLoading) {
//     return (
//       <div className="min-h-screen flex items-center justify-center bg-gray-50">
//         <div className="text-center">
//           <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-sky-500 mx-auto"></div>
//           <p className="mt-4 text-slate-600">Loading permissions...</p>
//         </div>
//       </div>
//     );
//   }

//   // If user doesn't have view permission, show access denied
//   if (!canView(MODULE_NAME)) {
//     return (
//       <div className="min-h-screen flex items-center justify-center bg-gray-50">
//         <div className="text-center max-w-md p-8 bg-white rounded-xl shadow-lg">
//           <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
//             <svg className="w-10 h-10 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
//                 d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
//             </svg>
//           </div>
//           <h2 className="text-2xl font-bold text-gray-900 mb-2">Access Denied</h2>
//           <p className="text-gray-600 mb-6">
//             You don't have permission to access Order Full Report.
//             Please contact your administrator.
//           </p>
//           <Link
//             href="/admin"
//             className="inline-block px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition"
//           >
//             Return to Dashboard
//           </Link>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-slate-50 to-white p-4">
//       {/* Header */}
//       <div className="mb-6">
//         <h1 className="text-2xl font-bold text-slate-900">Order Full Report</h1>
//         <p className="text-sm text-slate-600 mt-1">Complete order lifecycle report with LR, POD, and payment status</p>
//       </div>

//       {/* Summary Stats Cards */}
//       {summary && (
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
//           <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm">
//             <div className="text-xs text-slate-600">Total Orders</div>
//             <div className="text-2xl font-bold text-slate-900">{summary.totalOrders}</div>
//           </div>
//           <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm">
//             <div className="text-xs text-slate-600">Total Weight (MT)</div>
//             <div className="text-2xl font-bold text-slate-900">{summary.totalWeight?.toFixed(2) || 0}</div>
//           </div>
//           <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm">
//             <div className="text-xs text-slate-600">Total Amount (₹)</div>
//             <div className="text-2xl font-bold text-emerald-600">₹{summary.totalAmount?.toLocaleString('en-IN') || 0}</div>
//           </div>
//           <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm">
//             <div className="text-xs text-slate-600">Total Balance (₹)</div>
//             <div className="text-2xl font-bold text-orange-600">₹{summary.totalBalance?.toLocaleString('en-IN') || 0}</div>
//           </div>
//         </div>
//       )}

//       {/* Filters Section */}
//       <div className="bg-white rounded-xl border border-slate-200 p-4 mb-6 shadow-sm">
//         <div className="grid grid-cols-1 md:grid-cols-6 gap-4">
//           <div className="md:col-span-2">
//             <label className="block text-xs font-semibold text-slate-600 mb-1">Search</label>
//             <input
//               type="text"
//               value={searchTerm}
//               onChange={(e) => setSearchTerm(e.target.value)}
//               placeholder="Order No, Party, LR No..."
//               className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-sky-500"
//             />
//           </div>
          
//           <div>
//             <label className="block text-xs font-semibold text-slate-600 mb-1">POD Status</label>
//             <select
//               value={podStatusFilter}
//               onChange={(e) => setPodStatusFilter(e.target.value)}
//               className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-sky-500"
//             >
//               <option value="all">All Status</option>
//               <option value="Pending">Pending</option>
//               <option value="Received">Received</option>
//               <option value="Partial">Partial</option>
//               <option value="Rejected">Rejected</option>
//               <option value="Clear & Ok">Clear & Ok</option>
//               <option value="Deductions">Deductions</option>
//             </select>
//           </div>
          
//           <div>
//             <label className="block text-xs font-semibold text-slate-600 mb-1">Order Status</label>
//             <select
//               value={orderStatusFilter}
//               onChange={(e) => setOrderStatusFilter(e.target.value)}
//               className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-sky-500"
//             >
//               <option value="all">All Status</option>
//               <option value="Draft">Draft</option>
//               <option value="Submitted">Submitted</option>
//               <option value="Approved">Approved</option>
//               <option value="Completed">Completed</option>
//               <option value="Cancelled">Cancelled</option>
//             </select>
//           </div>
          
//           <div>
//             <label className="block text-xs font-semibold text-slate-600 mb-1">Date From</label>
//             <input
//               type="date"
//               value={dateFrom}
//               onChange={(e) => setDateFrom(e.target.value)}
//               className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-sky-500"
//             />
//           </div>
          
//           <div>
//             <label className="block text-xs font-semibold text-slate-600 mb-1">Date To</label>
//             <input
//               type="date"
//               value={dateTo}
//               onChange={(e) => setDateTo(e.target.value)}
//               className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-sky-500"
//             />
//           </div>
//         </div>
        
//         <div className="flex justify-between items-center mt-4">
//           <div className="text-sm text-slate-600">
//             Showing {paginatedData.length} of {filteredData.length} entries
//           </div>
//           <div className="flex gap-2">
//             <button
//               onClick={exportToCSV}
//               disabled={filteredData.length === 0}
//               className={`px-4 py-2 text-sm font-semibold rounded-lg transition flex items-center gap-2 ${
//                 filteredData.length === 0 
//                   ? 'bg-gray-300 cursor-not-allowed text-gray-500' 
//                   : 'bg-emerald-600 hover:bg-emerald-700 text-white'
//               }`}
//             >
//               <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
//               </svg>
//               Export CSV
//             </button>
//             <button
//               onClick={fetchReport}
//               className="px-4 py-2 bg-sky-600 text-white text-sm font-semibold rounded-lg hover:bg-sky-700 transition"
//             >
//               Refresh Data
//             </button>
//           </div>
//         </div>
//       </div>

//       {/* Table Section */}
//       <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm">
//         {loading ? (
//           <div className="p-8 text-center">
//             <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-sky-600 mx-auto"></div>
//             <p className="mt-2 text-sm text-slate-600">Loading report data...</p>
//           </div>
//         ) : error ? (
//           <div className="p-8 text-center">
//             <p className="text-red-600">{error}</p>
//             <button
//               onClick={fetchReport}
//               className="mt-2 px-4 py-2 bg-sky-600 text-white rounded-lg text-sm"
//             >
//               Retry
//             </button>
//           </div>
//         ) : paginatedData.length === 0 ? (
//           <div className="p-8 text-center">
//             <p className="text-slate-600">No data found</p>
//           </div>
//         ) : (
//           <>
//             <div className="overflow-x-auto">
//               <table className="w-full text-sm">
//                 <thead className="bg-slate-50 border-b border-slate-200">
//                   <tr>
//                     <th className="px-3 py-3 text-left text-xs font-semibold text-slate-600">Order No</th>
//                     <th className="px-3 py-3 text-left text-xs font-semibold text-slate-600">Party Name</th>
//                     <th className="px-3 py-3 text-left text-xs font-semibold text-slate-600">Company</th>
//                     <th className="px-3 py-3 text-left text-xs font-semibold text-slate-600">Vendor Name</th>
//                     <th className="px-3 py-3 text-left text-xs font-semibold text-slate-600">Order Date</th>
//                     <th className="px-3 py-3 text-left text-xs font-semibold text-slate-600">Order Age</th>
//                     <th className="px-3 py-3 text-left text-xs font-semibold text-slate-600">Location (To)</th>
//                     <th className="px-3 py-3 text-left text-xs font-semibold text-slate-600">Weight (MT)</th>
//                     <th className="px-3 py-3 text-left text-xs font-semibold text-slate-600">Total Amount</th>
//                     <th className="px-3 py-3 text-left text-xs font-semibold text-slate-600">LR No</th>
//                     <th className="px-3 py-3 text-left text-xs font-semibold text-slate-600">Invoice No</th>
//                     <th className="px-3 py-3 text-left text-xs font-semibold text-slate-600">Adv Amount</th>
//                     <th className="px-3 py-3 text-left text-xs font-semibold text-slate-600">Adv Status</th>
//                     <th className="px-3 py-3 text-left text-xs font-semibold text-slate-600">Add. Charges</th>
//                     <th className="px-3 py-3 text-left text-xs font-semibold text-slate-600">Balance</th>
//                     <th className="px-3 py-3 text-left text-xs font-semibold text-slate-600">Balance Status</th>
//                     <th className="px-3 py-3 text-left text-xs font-semibold text-slate-600">POD Status</th>
//                     <th className="px-3 py-3 text-left text-xs font-semibold text-slate-600">POD Remark</th>
//                     <th className="px-3 py-3 text-left text-xs font-semibold text-slate-600">Order Status</th>
//                   </tr>
//                 </thead>
//                 <tbody className="divide-y divide-slate-100">
//                   {paginatedData.map((row, idx) => (
//                     <tr key={idx} className="hover:bg-slate-50 transition-colors">
//                       <td className="px-3 py-2 font-mono text-xs font-bold text-sky-600">{row.orderNo}</td>
//                       <td className="px-3 py-2 text-slate-700">{row.partyName}</td>
//                       <td className="px-3 py-2 text-slate-700">{row.company}</td>
//                       <td className="px-3 py-2 text-slate-700">{row.vendorName}</td>
//                       <td className="px-3 py-2 text-slate-600">{row.orderReceivedDate}</td>
//                       <td className="px-3 py-2">
//                         <span className={`inline-flex px-2 py-1 rounded-full text-xs font-semibold ${getAgeColor(row.orderAgeDays)}`}>
//                           {row.orderAgeDays} days
//                         </span>
//                       </td>
//                       <td className="px-3 py-2 text-slate-600 max-w-[150px] truncate" title={row.locationTo}>{row.locationTo}</td>
//                       <td className="px-3 py-2 text-right font-medium text-slate-900">{row.weightMT?.toFixed(2)}</td>
//                       <td className="px-3 py-2 text-right font-semibold text-emerald-600">₹{row.totalAmount?.toLocaleString('en-IN')}</td>
//                       <td className="px-3 py-2 font-mono text-xs text-slate-600">{row.lrNo}</td>
//                       <td className="px-3 py-2 font-mono text-xs text-slate-600">{row.invoiceNo}</td>
//                       <td className="px-3 py-2 text-right text-blue-600">₹{row.advAmount?.toLocaleString('en-IN')}</td>
//                       <td className="px-3 py-2">
//                         <span className={`inline-flex px-2 py-1 rounded-full text-xs font-semibold ${getStatusColor(row.statusAdAmt)}`}>
//                           {row.statusAdAmt}
//                         </span>
//                       </td>
//                       <td className="px-3 py-2 text-right text-orange-600">₹{row.additionalCharges?.toLocaleString('en-IN')}</td>
//                       <td className="px-3 py-2 text-right font-semibold">₹{row.balance?.toLocaleString('en-IN')}</td>
//                       <td className="px-3 py-2">
//                         <span className={`inline-flex px-2 py-1 rounded-full text-xs font-semibold ${getStatusColor(row.statusBalance)}`}>
//                           {row.statusBalance}
//                         </span>
//                       </td>
//                       <td className="px-3 py-2">
//                         <span className={`inline-flex px-2 py-1 rounded-full text-xs font-semibold ${getStatusColor(row.podStatus)}`}>
//                           {row.podStatus}
//                         </span>
//                       </td>
//                       <td className="px-3 py-2 text-slate-500 max-w-[200px] truncate" title={row.podRemark}>{row.podRemark || '-'}</td>
//                       <td className="px-3 py-2">
//                         <span className={`inline-flex px-2 py-1 rounded-full text-xs font-semibold ${getStatusColor(row.orderStatus)}`}>
//                           {row.orderStatus}
//                         </span>
//                       </td>
//                     </tr>
//                   ))}
//                 </tbody>
//               </table>
//             </div>

//             {/* Pagination */}
//             {totalPages > 1 && (
//               <div className="px-4 py-3 border-t border-slate-200 flex justify-between items-center">
//                 <div className="text-sm text-slate-600">
//                   Page {currentPage} of {totalPages}
//                 </div>
//                 <div className="flex gap-2">
//                   <button
//                     onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
//                     disabled={currentPage === 1}
//                     className="px-3 py-1 border border-slate-300 rounded-lg text-sm disabled:opacity-50 disabled:cursor-not-allowed hover:bg-slate-50 transition"
//                   >
//                     Previous
//                   </button>
//                   <button
//                     onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
//                     disabled={currentPage === totalPages}
//                     className="px-3 py-1 border border-slate-300 rounded-lg text-sm disabled:opacity-50 disabled:cursor-not-allowed hover:bg-slate-50 transition"
//                   >
//                     Next
//                   </button>
//                 </div>
//               </div>
//             )}
//           </>
//         )}
//       </div>

//       {/* Summary Stats Bottom */}
//       {summary && (
//         <div className="mt-4 grid grid-cols-1 md:grid-cols-4 gap-4">
//           <div className="bg-white rounded-lg border border-slate-200 p-3">
//             <div className="text-xs text-slate-600">Orders by Status</div>
//             <div className="mt-1 space-y-1">
//               <div className="flex justify-between text-xs">
//                 <span>Draft:</span>
//                 <span className="font-semibold">{summary.ordersByStatus?.Draft || 0}</span>
//               </div>
//               <div className="flex justify-between text-xs">
//                 <span>Submitted:</span>
//                 <span className="font-semibold">{summary.ordersByStatus?.Submitted || 0}</span>
//               </div>
//               <div className="flex justify-between text-xs">
//                 <span>Approved:</span>
//                 <span className="font-semibold">{summary.ordersByStatus?.Approved || 0}</span>
//               </div>
//               <div className="flex justify-between text-xs">
//                 <span>Completed:</span>
//                 <span className="font-semibold">{summary.ordersByStatus?.Completed || 0}</span>
//               </div>
//               <div className="flex justify-between text-xs">
//                 <span>Cancelled:</span>
//                 <span className="font-semibold">{summary.ordersByStatus?.Cancelled || 0}</span>
//               </div>
//             </div>
//           </div>
          
//           <div className="bg-white rounded-lg border border-slate-200 p-3">
//             <div className="text-xs text-slate-600">POD Status Summary</div>
//             <div className="mt-1 space-y-1">
//               <div className="flex justify-between text-xs">
//                 <span>Pending:</span>
//                 <span className="font-semibold">{summary.podStatusSummary?.Pending || 0}</span>
//               </div>
//               <div className="flex justify-between text-xs">
//                 <span>Received:</span>
//                 <span className="font-semibold">{summary.podStatusSummary?.Received || 0}</span>
//               </div>
//               <div className="flex justify-between text-xs">
//                 <span>Partial:</span>
//                 <span className="font-semibold">{summary.podStatusSummary?.Partial || 0}</span>
//               </div>
//               <div className="flex justify-between text-xs">
//                 <span>Clear & Ok:</span>
//                 <span className="font-semibold">{summary.podStatusSummary?.['Clear & Ok'] || 0}</span>
//               </div>
//             </div>
//           </div>
          
//           <div className="bg-white rounded-lg border border-slate-200 p-3">
//             <div className="text-xs text-slate-600">Advance Payment Status</div>
//             <div className="mt-1 space-y-1">
//               <div className="flex justify-between text-xs">
//                 <span>Pending:</span>
//                 <span className="font-semibold">{summary.paymentStatusSummary?.Pending || 0}</span>
//               </div>
//               <div className="flex justify-between text-xs">
//                 <span>Partial:</span>
//                 <span className="font-semibold">{summary.paymentStatusSummary?.Partial || 0}</span>
//               </div>
//               <div className="flex justify-between text-xs">
//                 <span>Completed:</span>
//                 <span className="font-semibold">{summary.paymentStatusSummary?.Completed || 0}</span>
//               </div>
//             </div>
//           </div>
          
//           <div className="bg-white rounded-lg border border-slate-200 p-3">
//             <div className="text-xs text-slate-600">Balance Status</div>
//             <div className="mt-1 space-y-1">
//               <div className="flex justify-between text-xs">
//                 <span>Pending:</span>
//                 <span className="font-semibold">{summary.balanceStatusSummary?.Pending || 0}</span>
//               </div>
//               <div className="flex justify-between text-xs">
//                 <span>Partial:</span>
//                 <span className="font-semibold">{summary.balanceStatusSummary?.Partial || 0}</span>
//               </div>
//               <div className="flex justify-between text-xs">
//                 <span>Cleared:</span>
//                 <span className="font-semibold">{summary.balanceStatusSummary?.Cleared || 0}</span>
//               </div>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }



// /app/admin/reports/order-full-report/page.js
'use client';

import { useState, useEffect, useMemo } from 'react';
import { usePermission } from "../hooks/usePermission";
import Link from "next/link";

export default function OrderFullReport() {
  const { canView, loading: permissionLoading } = usePermission();
  const [reportData, setReportData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [podStatusFilter, setPodStatusFilter] = useState("all");
  const [orderStatusFilter, setOrderStatusFilter] = useState("all");
  const [dateFrom, setDateFrom] = useState("");
  const [dateTo, setDateTo] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;
  const [summary, setSummary] = useState(null);

  // Try multiple module names for permission check
  const MODULE_NAMES = ['order-full-report', 'Reports', 'Order Panel', 'Sales'];

  useEffect(() => {
    if (!permissionLoading) {
      // Check if user has ANY of the module permissions
      const hasAccess = MODULE_NAMES.some(name => canView(name));
      if (hasAccess) {
        fetchReport();
      } else {
        setLoading(false);
        setError('You do not have permission to view this report');
      }
    }
  }, [permissionLoading]);

  const fetchReport = async () => {
    setLoading(true);
    try {
      const token = localStorage.getItem('token');
      const res = await fetch('/api/reports/order-full-report', {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      
      if (data.success && Array.isArray(data.data)) {
        setReportData(data.data);
        setSummary(data.summary);
      } else {
        setReportData([]);
        setError(data.message || 'No data found');
      }
    } catch (err) {
      console.error('Error fetching report:', err);
      setError('Failed to fetch report data');
    } finally {
      setLoading(false);
    }
  };

  // Filter report data
  const filteredData = useMemo(() => {
    return reportData.filter(item => {
      // Search filter
      const searchMatch = searchTerm === "" || 
        item.orderNo.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.partyName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.vendorName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.lrNo.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.locationTo.toLowerCase().includes(searchTerm.toLowerCase());

      // POD Status filter
      const podMatch = podStatusFilter === "all" || item.podStatus === podStatusFilter;

      // Order Status filter
      const orderMatch = orderStatusFilter === "all" || item.orderStatus === orderStatusFilter;

      // Date range filter
      let dateMatch = true;
      if (dateFrom || dateTo) {
        const orderDate = new Date(item.orderReceivedDate);
        
        if (dateFrom) {
          const fromDate = new Date(dateFrom);
          if (orderDate < fromDate) dateMatch = false;
        }
        if (dateTo) {
          const toDate = new Date(dateTo);
          toDate.setHours(23, 59, 59);
          if (orderDate > toDate) dateMatch = false;
        }
      }

      return searchMatch && podMatch && orderMatch && dateMatch;
    });
  }, [reportData, searchTerm, podStatusFilter, orderStatusFilter, dateFrom, dateTo]);

  // Pagination
  const totalPages = Math.ceil(filteredData.length / itemsPerPage);
  const paginatedData = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    return filteredData.slice(startIndex, startIndex + itemsPerPage);
  }, [filteredData, currentPage]);

  // Get status color
  const getStatusColor = (status) => {
    const colors = {
      'Pending': 'bg-yellow-100 text-yellow-800',
      'Partial': 'bg-orange-100 text-orange-800',
      'Completed': 'bg-green-100 text-green-800',
      'Cleared': 'bg-green-100 text-green-800',
      'Received': 'bg-blue-100 text-blue-800',
      'Rejected': 'bg-red-100 text-red-800',
      'Draft': 'bg-gray-100 text-gray-800',
      'Submitted': 'bg-purple-100 text-purple-800',
      'Approved': 'bg-emerald-100 text-emerald-800',
      'Open': 'bg-green-100 text-green-800',
      'Hold': 'bg-yellow-100 text-yellow-800',
      'Cancelled': 'bg-red-100 text-red-800'
    };
    return colors[status] || 'bg-gray-100 text-gray-800';
  };

  // Get age color
  const getAgeColor = (days) => {
    if (days > 30) return 'bg-red-100 text-red-800';
    if (days > 15) return 'bg-orange-100 text-orange-800';
    return 'bg-green-100 text-green-800';
  };

  // Export to CSV
  const exportToCSV = () => {
    const headers = [
      'Party Name', 'Company', 'Vendor Name', 'Order No', 'Order Received Date',
      'Order Placed', 'Order Age (days)', 'Location (To)', 'Weight (MT)',
      'Other Charges', 'Total Amount', 'LR No', 'Invoice No', 'Vehicle Placed Date',
      'Vehicle Left Warehouse', 'Adv Amount', 'Status (Ad amt)', 'Additional Charges',
      'Balance', 'Status (Balance)', 'POD Status', 'POD Remark', 'Order Status'
    ];
    
    const csvRows = [headers];
    
    filteredData.forEach(item => {
      csvRows.push([
        `"${item.partyName}"`,
        `"${item.company}"`,
        `"${item.vendorName}"`,
        `"${item.orderNo}"`,
        item.orderReceivedDate,
        item.orderPlaced,
        item.orderAgeDays,
        `"${item.locationTo}"`,
        item.weightMT,
        item.otherCharges,
        item.totalAmount,
        `"${item.lrNo}"`,
        `"${item.invoiceNo}"`,
        item.vehiclePlacedDate || '-',
        item.vehicleLeftWarehouse || '-',
        item.advAmount,
        `"${item.statusAdAmt}"`,
        item.additionalCharges,
        item.balance,
        `"${item.statusBalance}"`,
        `"${item.podStatus}"`,
        `"${item.podRemark}"`,
        `"${item.orderStatus}"`
      ]);
    });
    
    const csvContent = csvRows.map(row => row.join(',')).join('\n');
    const blob = new Blob([`\uFEFF${csvContent}`], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `order_full_report_${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  // Show loading while permissions are being loaded
  if (permissionLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-sky-500 mx-auto"></div>
          <p className="mt-4 text-slate-600">Loading permissions...</p>
        </div>
      </div>
    );
  }

  // Check if user has ANY of the module permissions
  const hasAccess = MODULE_NAMES.some(name => canView(name));

  // If user doesn't have view permission, show access denied
  if (!hasAccess) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center max-w-md p-8 bg-white rounded-xl shadow-lg">
          <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-10 h-10 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
                d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Access Denied</h2>
          <p className="text-gray-600 mb-6">
            You don't have permission to access Order Full Report.
            Please contact your administrator.
          </p>
          <Link
            href="/admin"
            className="inline-block px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition"
          >
            Return to Dashboard
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-white p-4">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-900">Order Full Report</h1>
        <p className="text-sm text-slate-600 mt-1">Complete order lifecycle report with LR, POD, and payment status</p>
      </div>

      {/* Summary Stats Cards */}
      {summary && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm">
            <div className="text-xs text-slate-600">Total Orders</div>
            <div className="text-2xl font-bold text-slate-900">{summary.totalOrders}</div>
          </div>
          <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm">
            <div className="text-xs text-slate-600">Total Weight (MT)</div>
            <div className="text-2xl font-bold text-slate-900">{summary.totalWeight?.toFixed(2) || 0}</div>
          </div>
          <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm">
            <div className="text-xs text-slate-600">Total Amount (₹)</div>
            <div className="text-2xl font-bold text-emerald-600">₹{summary.totalAmount?.toLocaleString('en-IN') || 0}</div>
          </div>
          <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm">
            <div className="text-xs text-slate-600">Total Balance (₹)</div>
            <div className="text-2xl font-bold text-orange-600">₹{summary.totalBalance?.toLocaleString('en-IN') || 0}</div>
          </div>
        </div>
      )}

      {/* Filters Section */}
      <div className="bg-white rounded-xl border border-slate-200 p-4 mb-6 shadow-sm">
        <div className="grid grid-cols-1 md:grid-cols-6 gap-4">
          <div className="md:col-span-2">
            <label className="block text-xs font-semibold text-slate-600 mb-1">Search</label>
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Order No, Party, LR No..."
              className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-sky-500"
            />
          </div>
          
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">POD Status</label>
            <select
              value={podStatusFilter}
              onChange={(e) => setPodStatusFilter(e.target.value)}
              className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-sky-500"
            >
              <option value="all">All Status</option>
              <option value="Pending">Pending</option>
              <option value="Received">Received</option>
              <option value="Partial">Partial</option>
              <option value="Rejected">Rejected</option>
              <option value="Clear & Ok">Clear & Ok</option>
              <option value="Deductions">Deductions</option>
            </select>
          </div>
          
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">Order Status</label>
            <select
              value={orderStatusFilter}
              onChange={(e) => setOrderStatusFilter(e.target.value)}
              className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-sky-500"
            >
              <option value="all">All Status</option>
              <option value="Draft">Draft</option>
              <option value="Submitted">Submitted</option>
              <option value="Approved">Approved</option>
              <option value="Completed">Completed</option>
              <option value="Cancelled">Cancelled</option>
            </select>
          </div>
          
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">Date From</label>
            <input
              type="date"
              value={dateFrom}
              onChange={(e) => setDateFrom(e.target.value)}
              className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-sky-500"
            />
          </div>
          
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">Date To</label>
            <input
              type="date"
              value={dateTo}
              onChange={(e) => setDateTo(e.target.value)}
              className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-sky-500"
            />
          </div>
        </div>
        
        <div className="flex justify-between items-center mt-4">
          <div className="text-sm text-slate-600">
            Showing {paginatedData.length} of {filteredData.length} entries
          </div>
          <div className="flex gap-2">
            <button
              onClick={exportToCSV}
              disabled={filteredData.length === 0}
              className={`px-4 py-2 text-sm font-semibold rounded-lg transition flex items-center gap-2 ${
                filteredData.length === 0 
                  ? 'bg-gray-300 cursor-not-allowed text-gray-500' 
                  : 'bg-emerald-600 hover:bg-emerald-700 text-white'
              }`}
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
              </svg>
              Export CSV
            </button>
            <button
              onClick={fetchReport}
              className="px-4 py-2 bg-sky-600 text-white text-sm font-semibold rounded-lg hover:bg-sky-700 transition"
            >
              Refresh Data
            </button>
          </div>
        </div>
      </div>

      {/* Table Section */}
      <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm">
        {loading ? (
          <div className="p-8 text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-sky-600 mx-auto"></div>
            <p className="mt-2 text-sm text-slate-600">Loading report data...</p>
          </div>
        ) : error ? (
          <div className="p-8 text-center">
            <p className="text-red-600">{error}</p>
            <button
              onClick={fetchReport}
              className="mt-2 px-4 py-2 bg-sky-600 text-white rounded-lg text-sm"
            >
              Retry
            </button>
          </div>
        ) : paginatedData.length === 0 ? (
          <div className="p-8 text-center">
            <p className="text-slate-600">No data found</p>
          </div>
        ) : (
          <>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-slate-50 border-b border-slate-200">
                  <tr>
                    <th className="px-3 py-3 text-left text-xs font-semibold text-slate-600">Order No</th>
                    <th className="px-3 py-3 text-left text-xs font-semibold text-slate-600">Party Name</th>
                    <th className="px-3 py-3 text-left text-xs font-semibold text-slate-600">Company</th>
                    <th className="px-3 py-3 text-left text-xs font-semibold text-slate-600">Vendor Name</th>
                    <th className="px-3 py-3 text-left text-xs font-semibold text-slate-600">Order Date</th>
                    <th className="px-3 py-3 text-left text-xs font-semibold text-slate-600">Order Age</th>
                    <th className="px-3 py-3 text-left text-xs font-semibold text-slate-600">Location (To)</th>
                    <th className="px-3 py-3 text-left text-xs font-semibold text-slate-600">Weight (MT)</th>
                    <th className="px-3 py-3 text-left text-xs font-semibold text-slate-600">Total Amount</th>
                    <th className="px-3 py-3 text-left text-xs font-semibold text-slate-600">LR No</th>
                    <th className="px-3 py-3 text-left text-xs font-semibold text-slate-600">Invoice No</th>
                    <th className="px-3 py-3 text-left text-xs font-semibold text-slate-600">Adv Amount</th>
                    <th className="px-3 py-3 text-left text-xs font-semibold text-slate-600">Adv Status</th>
                    <th className="px-3 py-3 text-left text-xs font-semibold text-slate-600">Add. Charges</th>
                    <th className="px-3 py-3 text-left text-xs font-semibold text-slate-600">Balance</th>
                    <th className="px-3 py-3 text-left text-xs font-semibold text-slate-600">Balance Status</th>
                    <th className="px-3 py-3 text-left text-xs font-semibold text-slate-600">POD Status</th>
                    <th className="px-3 py-3 text-left text-xs font-semibold text-slate-600">POD Remark</th>
                    <th className="px-3 py-3 text-left text-xs font-semibold text-slate-600">Order Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {paginatedData.map((row, idx) => (
                    <tr key={idx} className="hover:bg-slate-50 transition-colors">
                      <td className="px-3 py-2 font-mono text-xs font-bold text-sky-600">{row.orderNo}</td>
                      <td className="px-3 py-2 text-slate-700">{row.partyName}</td>
                      <td className="px-3 py-2 text-slate-700">{row.company}</td>
                      <td className="px-3 py-2 text-slate-700">{row.vendorName}</td>
                      <td className="px-3 py-2 text-slate-600">{row.orderReceivedDate}</td>
                      <td className="px-3 py-2">
                        <span className={`inline-flex px-2 py-1 rounded-full text-xs font-semibold ${getAgeColor(row.orderAgeDays)}`}>
                          {row.orderAgeDays} days
                        </span>
                      </td>
                      <td className="px-3 py-2 text-slate-600 max-w-[150px] truncate" title={row.locationTo}>{row.locationTo}</td>
                      <td className="px-3 py-2 text-right font-medium text-slate-900">{row.weightMT?.toFixed(2)}</td>
                      <td className="px-3 py-2 text-right font-semibold text-emerald-600">₹{row.totalAmount?.toLocaleString('en-IN')}</td>
                      <td className="px-3 py-2 font-mono text-xs text-slate-600">{row.lrNo}</td>
                      <td className="px-3 py-2 font-mono text-xs text-slate-600">{row.invoiceNo}</td>
                      <td className="px-3 py-2 text-right text-blue-600">₹{row.advAmount?.toLocaleString('en-IN')}</td>
                      <td className="px-3 py-2">
                        <span className={`inline-flex px-2 py-1 rounded-full text-xs font-semibold ${getStatusColor(row.statusAdAmt)}`}>
                          {row.statusAdAmt}
                        </span>
                      </td>
                      <td className="px-3 py-2 text-right text-orange-600">₹{row.additionalCharges?.toLocaleString('en-IN')}</td>
                      <td className="px-3 py-2 text-right font-semibold">₹{row.balance?.toLocaleString('en-IN')}</td>
                      <td className="px-3 py-2">
                        <span className={`inline-flex px-2 py-1 rounded-full text-xs font-semibold ${getStatusColor(row.statusBalance)}`}>
                          {row.statusBalance}
                        </span>
                      </td>
                      <td className="px-3 py-2">
                        <span className={`inline-flex px-2 py-1 rounded-full text-xs font-semibold ${getStatusColor(row.podStatus)}`}>
                          {row.podStatus}
                        </span>
                      </td>
                      <td className="px-3 py-2 text-slate-500 max-w-[200px] truncate" title={row.podRemark}>{row.podRemark || '-'}</td>
                      <td className="px-3 py-2">
                        <span className={`inline-flex px-2 py-1 rounded-full text-xs font-semibold ${getStatusColor(row.orderStatus)}`}>
                          {row.orderStatus}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="px-4 py-3 border-t border-slate-200 flex justify-between items-center">
                <div className="text-sm text-slate-600">
                  Page {currentPage} of {totalPages}
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                    disabled={currentPage === 1}
                    className="px-3 py-1 border border-slate-300 rounded-lg text-sm disabled:opacity-50 disabled:cursor-not-allowed hover:bg-slate-50 transition"
                  >
                    Previous
                  </button>
                  <button
                    onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                    disabled={currentPage === totalPages}
                    className="px-3 py-1 border border-slate-300 rounded-lg text-sm disabled:opacity-50 disabled:cursor-not-allowed hover:bg-slate-50 transition"
                  >
                    Next
                  </button>
                </div>
              </div>
            )}
          </>
        )}
      </div>

      {/* Summary Stats Bottom */}
      {summary && (
        <div className="mt-4 grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-white rounded-lg border border-slate-200 p-3">
            <div className="text-xs text-slate-600">Orders by Status</div>
            <div className="mt-1 space-y-1">
              <div className="flex justify-between text-xs">
                <span>Draft:</span>
                <span className="font-semibold">{summary.ordersByStatus?.Draft || 0}</span>
              </div>
              <div className="flex justify-between text-xs">
                <span>Submitted:</span>
                <span className="font-semibold">{summary.ordersByStatus?.Submitted || 0}</span>
              </div>
              <div className="flex justify-between text-xs">
                <span>Approved:</span>
                <span className="font-semibold">{summary.ordersByStatus?.Approved || 0}</span>
              </div>
              <div className="flex justify-between text-xs">
                <span>Completed:</span>
                <span className="font-semibold">{summary.ordersByStatus?.Completed || 0}</span>
              </div>
              <div className="flex justify-between text-xs">
                <span>Cancelled:</span>
                <span className="font-semibold">{summary.ordersByStatus?.Cancelled || 0}</span>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-lg border border-slate-200 p-3">
            <div className="text-xs text-slate-600">POD Status Summary</div>
            <div className="mt-1 space-y-1">
              <div className="flex justify-between text-xs">
                <span>Pending:</span>
                <span className="font-semibold">{summary.podStatusSummary?.Pending || 0}</span>
              </div>
              <div className="flex justify-between text-xs">
                <span>Received:</span>
                <span className="font-semibold">{summary.podStatusSummary?.Received || 0}</span>
              </div>
              <div className="flex justify-between text-xs">
                <span>Partial:</span>
                <span className="font-semibold">{summary.podStatusSummary?.Partial || 0}</span>
              </div>
              <div className="flex justify-between text-xs">
                <span>Clear & Ok:</span>
                <span className="font-semibold">{summary.podStatusSummary?.['Clear & Ok'] || 0}</span>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-lg border border-slate-200 p-3">
            <div className="text-xs text-slate-600">Advance Payment Status</div>
            <div className="mt-1 space-y-1">
              <div className="flex justify-between text-xs">
                <span>Pending:</span>
                <span className="font-semibold">{summary.paymentStatusSummary?.Pending || 0}</span>
              </div>
              <div className="flex justify-between text-xs">
                <span>Partial:</span>
                <span className="font-semibold">{summary.paymentStatusSummary?.Partial || 0}</span>
              </div>
              <div className="flex justify-between text-xs">
                <span>Completed:</span>
                <span className="font-semibold">{summary.paymentStatusSummary?.Completed || 0}</span>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-lg border border-slate-200 p-3">
            <div className="text-xs text-slate-600">Balance Status</div>
            <div className="mt-1 space-y-1">
              <div className="flex justify-between text-xs">
                <span>Pending:</span>
                <span className="font-semibold">{summary.balanceStatusSummary?.Pending || 0}</span>
              </div>
              <div className="flex justify-between text-xs">
                <span>Partial:</span>
                <span className="font-semibold">{summary.balanceStatusSummary?.Partial || 0}</span>
              </div>
              <div className="flex justify-between text-xs">
                <span>Cleared:</span>
                <span className="font-semibold">{summary.balanceStatusSummary?.Cleared || 0}</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}