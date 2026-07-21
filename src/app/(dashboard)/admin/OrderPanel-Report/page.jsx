// "use client";

// import { useState, useEffect, useMemo } from "react";
// import { useRouter } from "next/navigation";

// export default function OrderPanelTable() {
//   const router = useRouter();
//   const [orders, setOrders] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);
//   const [searchTerm, setSearchTerm] = useState("");
//   const [statusFilter, setStatusFilter] = useState("all");
//   const [deliveryFilter, setDeliveryFilter] = useState("all");
//   const [dateFrom, setDateFrom] = useState("");
//   const [dateTo, setDateTo] = useState("");
//   const [currentPage, setCurrentPage] = useState(1);
//   const itemsPerPage = 10;

//   useEffect(() => {
//     fetchOrders();
//   }, []);

//   const fetchOrders = async () => {
//     setLoading(true);
//     try {
//       const token = localStorage.getItem('token');
//       // Use the table=true parameter to get flattened data
//       const res = await fetch('/api/order-panel?table=true', {
//         headers: { Authorization: `Bearer ${token}` },
//       });
//       const data = await res.json();
      
//       console.log('API Response:', data); // For debugging
      
//       if (data.success && Array.isArray(data.data)) {
//         setOrders(data.data);
//       } else {
//         setOrders([]);
//       }
//     } catch (err) {
//       console.error('Error fetching orders:', err);
//       setError('Failed to fetch orders');
//     } finally {
//       setLoading(false);
//     }
//   };

//   // Filter orders
//   const filteredOrders = useMemo(() => {
//     return orders.filter(order => {
//       // Search filter
//       const searchMatch = searchTerm === "" || 
//         order.orderNo?.toLowerCase().includes(searchTerm.toLowerCase()) ||
//         order.partyName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
//         order.plantCode?.toLowerCase().includes(searchTerm.toLowerCase()) ||
//         (order.from && order.from.toLowerCase().includes(searchTerm.toLowerCase())) ||
//         (order.to && order.to.toLowerCase().includes(searchTerm.toLowerCase()));

//       // Status filter
//       const statusMatch = statusFilter === "all" || order.status === statusFilter || order.panelStatus === statusFilter;

//       // Delivery filter
//       const deliveryMatch = deliveryFilter === "all" || order.delivery === deliveryFilter;

//       // Date range filter
//       let dateMatch = true;
//       if (dateFrom || dateTo) {
//         const orderDate = new Date(order.date);
        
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

//       return searchMatch && statusMatch && deliveryMatch && dateMatch;
//     });
//   }, [orders, searchTerm, statusFilter, deliveryFilter, dateFrom, dateTo]);

//   // Pagination
//   const totalPages = Math.ceil(filteredOrders.length / itemsPerPage);
//   const paginatedOrders = useMemo(() => {
//     const startIndex = (currentPage - 1) * itemsPerPage;
//     return filteredOrders.slice(startIndex, startIndex + itemsPerPage);
//   }, [filteredOrders, currentPage]);

//   // Get status color
//   const getStatusColor = (status) => {
//     const colors = {
//       'Open': 'bg-green-100 text-green-800',
//       'Hold': 'bg-yellow-100 text-yellow-800',
//       'Cancelled': 'bg-red-100 text-red-800',
//       'Completed': 'bg-purple-100 text-purple-800',
//       'Draft': 'bg-gray-100 text-gray-800',
//       'Submitted': 'bg-blue-100 text-blue-800',
//       'Approved': 'bg-emerald-100 text-emerald-800'
//     };
//     return colors[status] || 'bg-gray-100 text-gray-800';
//   };

//   // Get delivery color
//   const getDeliveryColor = (delivery) => {
//     const colors = {
//       'Urgent': 'bg-red-100 text-red-800',
//       'Express': 'bg-orange-100 text-orange-800',
//       'Normal': 'bg-blue-100 text-blue-800',
//       'Scheduled': 'bg-purple-100 text-purple-800'
//     };
//     return colors[delivery] || 'bg-gray-100 text-gray-800';
//   };

//   const handleViewOrder = (orderId) => {
//     // Extract the original order ID (remove the -index suffix)
//     const originalId = orderId.split('-')[0];
//     router.push(`/admin/order-panel/${originalId}`);
//   };

//   const handleCreateNew = () => {
//     router.push('/admin/order-panel');
//   };

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-slate-50 to-white">
//       {/* ===== Sticky Top Bar with Yellow Theme ===== */}
//       <div className="sticky top-0 z-40 border-b bg-white/80 backdrop-blur">
//         <div className="mx-auto max-w-full px-4 py-3 flex items-center justify-between">
//           <div>
//             <div className="text-lg font-extrabold text-slate-900">
//               Order Panel Management
//             </div>
//             <p className="text-xs text-slate-600 mt-0.5">
//               View and manage all order panels
//             </p>
//           </div>

//           <div className="flex items-center gap-3">
//             <button
//               onClick={handleCreateNew}
//               className="rounded-xl bg-yellow-400 px-5 py-2 text-sm font-bold text-slate-900 hover:bg-yellow-500 transition"
//             >
//               + Create New Order
//             </button>
//             <button
//               onClick={fetchOrders}
//               className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-bold text-slate-700 hover:bg-slate-50 transition"
//             >
//               ↻ Refresh
//             </button>
//           </div>
//         </div>
//       </div>

//       {/* ===== Main Content ===== */}
//       <div className="mx-auto max-w-full p-4">
//         {/* Filters Card */}
//         <div className="rounded-2xl border border-slate-200 bg-white shadow-sm mb-4">
//           <div className="border-b border-slate-100 px-4 py-3">
//             <div className="text-sm font-extrabold text-slate-900">Filters</div>
//           </div>
//           <div className="p-4">
//             <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
//               <div>
//                 <label className="block text-xs font-bold text-slate-600 mb-1">Search</label>
//                 <input
//                   type="text"
//                   value={searchTerm}
//                   onChange={(e) => setSearchTerm(e.target.value)}
//                   placeholder="Order No, Party, Plant..."
//                   className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-200"
//                 />
//               </div>
              
//               <div>
//                 <label className="block text-xs font-bold text-slate-600 mb-1">Order Status</label>
//                 <select
//                   value={statusFilter}
//                   onChange={(e) => setStatusFilter(e.target.value)}
//                   className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-200"
//                 >
//                   <option value="all">All Status</option>
//                   <option value="Open">Open</option>
//                   <option value="Hold">Hold</option>
//                   <option value="Cancelled">Cancelled</option>
//                   <option value="Completed">Completed</option>
//                   <option value="Draft">Draft</option>
//                 </select>
//               </div>
              
//               <div>
//                 <label className="block text-xs font-bold text-slate-600 mb-1">Delivery Type</label>
//                 <select
//                   value={deliveryFilter}
//                   onChange={(e) => setDeliveryFilter(e.target.value)}
//                   className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-200"
//                 >
//                   <option value="all">All Types</option>
//                   <option value="Urgent">Urgent</option>
//                   <option value="Express">Express</option>
//                   <option value="Normal">Normal</option>
//                   <option value="Scheduled">Scheduled</option>
//                 </select>
//               </div>
              
//               <div>
//                 <label className="block text-xs font-bold text-slate-600 mb-1">Date From</label>
//                 <input
//                   type="date"
//                   value={dateFrom}
//                   onChange={(e) => setDateFrom(e.target.value)}
//                   className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-200"
//                 />
//               </div>
              
//               <div>
//                 <label className="block text-xs font-bold text-slate-600 mb-1">Date To</label>
//                 <input
//                   type="date"
//                   value={dateTo}
//                   onChange={(e) => setDateTo(e.target.value)}
//                   className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-200"
//                 />
//               </div>
//             </div>
            
//             <div className="flex justify-between items-center mt-4">
//               <div className="text-sm text-slate-600">
//                 Showing {paginatedOrders.length} of {filteredOrders.length} entries
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* Table Card with Yellow Theme */}
//         <div className="rounded-2xl border border-yellow-300 bg-white shadow-sm overflow-hidden">
//           {loading ? (
//             <div className="p-12 text-center">
//               <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-yellow-500 mx-auto"></div>
//               <p className="mt-3 text-sm text-slate-600">Loading orders...</p>
//             </div>
//           ) : error ? (
//             <div className="p-12 text-center">
//               <p className="text-red-600 font-medium">{error}</p>
//               <button
//                 onClick={fetchOrders}
//                 className="mt-3 rounded-xl bg-yellow-400 px-4 py-2 text-sm font-bold text-slate-900 hover:bg-yellow-500 transition"
//               >
//                 Retry
//               </button>
//             </div>
//           ) : paginatedOrders.length === 0 ? (
//             <div className="p-12 text-center">
//               <p className="text-slate-600">No orders found</p>
//               <button
//                 onClick={handleCreateNew}
//                 className="mt-3 rounded-xl bg-yellow-400 px-4 py-2 text-sm font-bold text-slate-900 hover:bg-yellow-500 transition"
//               >
//                 Create Your First Order
//               </button>
//             </div>
//           ) : (
//             <>
//               <div className="overflow-x-auto">
//                 <table className="w-full text-sm">
//                   <thead className="bg-yellow-400 sticky top-0 z-10">
//                     <tr>
//                       <th className="border border-yellow-500 px-3 py-3 text-left text-xs font-extrabold text-slate-900">Date</th>
//                       <th className="border border-yellow-500 px-3 py-3 text-left text-xs font-extrabold text-slate-900">Order No</th>
//                       <th className="border border-yellow-500 px-3 py-3 text-left text-xs font-extrabold text-slate-900">Branch</th>
//                       <th className="border border-yellow-500 px-3 py-3 text-left text-xs font-extrabold text-slate-900">Party Name</th>
//                       <th className="border border-yellow-500 px-3 py-3 text-left text-xs font-extrabold text-slate-900">Plant</th>
//                       <th className="border border-yellow-500 px-3 py-3 text-left text-xs font-extrabold text-slate-900">Type</th>
//                       <th className="border border-yellow-500 px-3 py-3 text-left text-xs font-extrabold text-slate-900">Pin</th>
//                       <th className="border border-yellow-500 px-3 py-3 text-left text-xs font-extrabold text-slate-900">From</th>
//                       <th className="border border-yellow-500 px-3 py-3 text-left text-xs font-extrabold text-slate-900">To</th>
//                       <th className="border border-yellow-500 px-3 py-3 text-left text-xs font-extrabold text-slate-900">District</th>
//                       <th className="border border-yellow-500 px-3 py-3 text-left text-xs font-extrabold text-slate-900">State</th>
//                       <th className="border border-yellow-500 px-3 py-3 text-left text-xs font-extrabold text-slate-900">Weight</th>
//                       <th className="border border-yellow-500 px-3 py-3 text-left text-xs font-extrabold text-slate-900">Status</th>
//                       <th className="border border-yellow-500 px-3 py-3 text-left text-xs font-extrabold text-slate-900">Delivery</th>
//                       <th className="border border-yellow-500 px-3 py-3 text-left text-xs font-extrabold text-slate-900">Pending</th>
//                       <th className="border border-yellow-500 px-3 py-3 text-left text-xs font-extrabold text-slate-900">Placement</th>
                      
//                     </tr>
//                   </thead>
//                   <tbody className="divide-y divide-yellow-100">
//                     {paginatedOrders.map((order, index) => (
//                       <tr 
//                         key={order._id} 
//                         className={`hover:bg-yellow-50 ${index % 2 === 0 ? 'bg-white' : 'bg-slate-50/50'}`}
//                       >
//                         <td className="border border-yellow-300 px-3 py-2 text-slate-600">
//                           {new Date(order.date).toLocaleDateString('en-GB')}
//                         </td>
//                         <td className="border border-yellow-300 px-3 py-2 font-medium text-slate-900">{order.orderNo}</td>
//                         <td className="border border-yellow-300 px-3 py-2 text-slate-600">{order.branchName}</td>
//                         <td className="border border-yellow-300 px-3 py-2 text-slate-600">{order.partyName}</td>
//                         <td className="border border-yellow-300 px-3 py-2 text-slate-600">{order.plantCode}</td>
//                         <td className="border border-yellow-300 px-3 py-2 text-slate-600">{order.orderType}</td>
//                         <td className="border border-yellow-300 px-3 py-2 text-slate-600">{order.pinCode}</td>
//                         <td className="border border-yellow-300 px-3 py-2 text-slate-600">{order.from}</td>
//                         <td className="border border-yellow-300 px-3 py-2 text-slate-600">{order.to}</td>
//                         <td className="border border-yellow-300 px-3 py-2 text-slate-600">{order.district}</td>
//                         <td className="border border-yellow-300 px-3 py-2 text-slate-600">{order.state}</td>
//                         <td className="border border-yellow-300 px-3 py-2 font-medium text-slate-900">{order.weight}</td>
//                         <td className="border border-yellow-300 px-3 py-2">
//                           <span className={`inline-flex px-2 py-1 rounded-full text-xs font-semibold ${getStatusColor(order.status || order.panelStatus)}`}>
//                             {order.status || order.panelStatus}
//                           </span>
//                         </td>
//                         <td className="border border-yellow-300 px-3 py-2">
//                           <span className={`inline-flex px-2 py-1 rounded-full text-xs font-semibold ${getDeliveryColor(order.delivery)}`}>
//                             {order.delivery}
//                           </span>
//                         </td>
//                         <td className="border border-yellow-300 px-3 py-2 text-slate-600">{order.pendingSince}</td>
//                         <td className="border border-yellow-300 px-3 py-2">
//                           <span className="inline-flex px-2 py-1 rounded-full text-xs font-semibold bg-gray-100 text-gray-800">
//                             {order.placement}
//                           </span>
//                         </td>
                       
//                       </tr>
//                     ))}
//                   </tbody>
//                 </table>
//               </div>

//               {/* Pagination */}
//               {totalPages > 1 && (
//                 <div className="border-t border-yellow-300 px-4 py-3 flex justify-between items-center bg-white">
//                   <div className="text-sm text-slate-600">
//                     Page {currentPage} of {totalPages}
//                   </div>
//                   <div className="flex gap-2">
//                     <button
//                       onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
//                       disabled={currentPage === 1}
//                       className="rounded-lg border border-yellow-300 bg-white px-3 py-1.5 text-sm font-medium text-slate-700 hover:bg-yellow-50 disabled:opacity-50 disabled:hover:bg-white transition"
//                     >
//                       Previous
//                     </button>
//                     <button
//                       onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
//                       disabled={currentPage === totalPages}
//                       className="rounded-lg border border-yellow-300 bg-white px-3 py-1.5 text-sm font-medium text-slate-700 hover:bg-yellow-50 disabled:opacity-50 disabled:hover:bg-white transition"
//                     >
//                       Next
//                     </button>
//                   </div>
//                 </div>
//               )}
//             </>
//           )}
//         </div>

      
//       </div>
//     </div>
//   );
// }


// /app/api/reports/order-full-report/route.js
import { NextResponse } from "next/server";
import connectDb from "@/lib/db";
import mongoose from 'mongoose';
import { getTokenFromHeader, verifyJWT } from "@/lib/auth";
import OrderPanel from "../../order-panel/OrderPanel";
import LoadingPanel from "../../loading-panel/LoadingPanel";
import ConsignmentNote from "../../consignment-note/ConsignmentNote";
import POD from "../../pod-panel/POD";

function calculateDaysDifference(startDate, endDate = new Date()) {
  if (!startDate) return 0;
  const start = new Date(startDate);
  const end = new Date(endDate);
  const diffTime = Math.abs(end - start);
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  return diffDays;
}

function formatDate(date) {
  if (!date) return '';
  const d = new Date(date);
  return d.toISOString().split('T')[0];
}

// ── PERMISSION FUNCTIONS ──
function isAuthorized(user) {
  if (!user) return false;
  if (user.type === "company") return true;
  if (user.roles && user.roles.includes("Admin")) return true;
  
  const modules = user.modules || {};
  const moduleData = modules["order-full-report"];
  if (!moduleData || !moduleData.selected) return false;
  return true;
}

function hasPermission(user, action) {
  if (!user) return false;
  if (user.type === "company") return true;
  if (user.roles && user.roles.includes("Admin")) return true;
  
  const modules = user.modules || {};
  const moduleData = modules["order-full-report"];
  if (!moduleData || !moduleData.selected) return false;
  
  const permissions = moduleData.permissions || {};
  return permissions[action] === true;
}

async function validateUser(req, requiredAction = null) {
  const token = getTokenFromHeader(req);
  if (!token) return { error: "Authentication required", status: 401 };

  try {
    const user = verifyJWT(token);
    if (!user) return { error: "Invalid token", status: 401 };
    if (!isAuthorized(user)) {
      return { error: "Access denied. You don't have permission to access Order Full Report.", status: 403 };
    }
    if (requiredAction && !hasPermission(user, requiredAction)) {
      return { error: `Permission denied: ${requiredAction} action not allowed for Order Full Report.`, status: 403 };
    }
    return { user, error: null, status: 200 };
  } catch (err) {
    console.error("JWT Verification Failed:", err);
    return { error: "Authentication failed", status: 401 };
  }
}

export async function GET(req) {
  await connectDb();
  
  // Requires 'view' permission
  const { user, error, status } = await validateUser(req, 'view');
  if (error) {
    return NextResponse.json({ success: false, message: error }, { status });
  }

  try {
    const url = new URL(req.url);
    const orderNo = url.searchParams.get("orderNo");
    const fromDate = url.searchParams.get("fromDate");
    const toDate = url.searchParams.get("toDate");
    const partyName = url.searchParams.get("partyName");
    const podStatus = url.searchParams.get("podStatus");
    const orderStatus = url.searchParams.get("orderStatus");
    
    let orderQuery = { companyId: user.companyId };
    
    if (orderNo) {
      orderQuery.orderPanelNo = { $regex: orderNo, $options: 'i' };
    }
    
    if (fromDate || toDate) {
      orderQuery.date = {};
      if (fromDate) orderQuery.date.$gte = new Date(fromDate);
      if (toDate) orderQuery.date.$lte = new Date(toDate + 'T23:59:59');
    }
    
    if (partyName) {
      orderQuery.$or = [
        { partyName: { $regex: partyName, $options: 'i' } },
        { customerName: { $regex: partyName, $options: 'i' } }
      ];
    }
    
    const orderPanels = await OrderPanel.find(orderQuery)
      .sort({ date: -1 })
      .lean();
    
    if (orderPanels.length === 0) {
      return NextResponse.json({
        success: true,
        data: [],
        summary: null,
        message: "No orders found"
      }, { status: 200 });
    }
    
    const orderNumbers = orderPanels.map(op => op.orderPanelNo);
    
    // Fetch related data
    const loadingPanels = await LoadingPanel.find({
      companyId: user.companyId,
      'orderRows.orderNo': { $in: orderNumbers }
    }).lean();
    
    const consignmentNotes = await ConsignmentNote.find({
      companyId: user.companyId,
      $or: [
        { 'header.orderNo': { $in: orderNumbers } },
        { loadingInfoNo: { $in: loadingPanels.map(lp => lp.vehicleArrivalNo) } }
      ]
    }).lean();
    
    const pods = await POD.find({
      companyId: user.companyId,
      $or: [
        { purchaseNo: { $in: orderNumbers } },
        { 'lrEntries.orderNo': { $in: orderNumbers } }
      ]
    }).lean();
    
    // Build indexes for quick lookup
    const loadingByOrderNo = {};
    loadingPanels.forEach(lp => {
      lp.orderRows?.forEach(row => {
        if (row.orderNo) {
          if (!loadingByOrderNo[row.orderNo]) loadingByOrderNo[row.orderNo] = [];
          loadingByOrderNo[row.orderNo].push(lp);
        }
      });
    });
    
    const consignmentByOrderNo = {};
    consignmentNotes.forEach(cn => {
      const orderNoField = cn.header?.orderNo;
      if (orderNoField) {
        if (!consignmentByOrderNo[orderNoField]) consignmentByOrderNo[orderNoField] = [];
        consignmentByOrderNo[orderNoField].push(cn);
      }
    });
    
    const podByOrderNo = {};
    pods.forEach(pod => {
      const purchaseNo = pod.purchaseNo;
      if (purchaseNo) {
        if (!podByOrderNo[purchaseNo]) podByOrderNo[purchaseNo] = [];
        podByOrderNo[purchaseNo].push(pod);
      }
      pod.lrEntries?.forEach(lr => {
        if (lr.orderNo) {
          if (!podByOrderNo[lr.orderNo]) podByOrderNo[lr.orderNo] = [];
          podByOrderNo[lr.orderNo].push(pod);
        }
      });
    });
    
    const reportData = [];
    
    for (const order of orderPanels) {
      const orderDate = order.date || order.createdAt;
      const orderPlacedDate = order.createdAt;
      const orderAge = calculateDaysDifference(orderPlacedDate);
      
      const plantRows = order.plantRows || [];
      const locations = plantRows.map(row => row.toName || row.to || '').filter(l => l);
      const location = locations.join(', ');
      
      const totalWeight = order.totalWeight || plantRows.reduce((sum, row) => sum + (row.weight || 0), 0);
      
      const otherCharges = (order.collectionCharges || 0) + 
                          (parseFloat(order.cancellationCharges) || 0) + 
                          (order.loadingCharges === 'Nil' ? 0 : parseFloat(order.loadingCharges) || 0) + 
                          (order.otherCharges || 0);
      
      const totalAmount = order.totalAmount || 0;
      
      const relatedConsignments = consignmentByOrderNo[order.orderPanelNo] || [];
      const lrNumbers = relatedConsignments.map(cn => cn.lrNo).filter(l => l);
      const lrNo = lrNumbers.join(', ') || 'Not Generated';
      
      const relatedPods = podByOrderNo[order.orderPanelNo] || [];
      const invoiceNos = [];
      relatedPods.forEach(pod => {
        pod.lrEntries?.forEach(lr => {
          if (lr.docketNo) invoiceNos.push(lr.docketNo);
        });
      });
      const invoiceNo = invoiceNos.join(', ') || 'Not Generated';
      
      const relatedLoadings = loadingByOrderNo[order.orderPanelNo] || [];
      let vehiclePlacedDate = '';
      let vehicleLeftWarehouse = '';
      
      if (relatedLoadings.length > 0) {
        const loading = relatedLoadings[0];
        vehiclePlacedDate = loading.arrivalDetails?.date ? formatDate(loading.arrivalDetails.date) : '';
        vehicleLeftWarehouse = loading.arrivalDetails?.outDate ? formatDate(loading.arrivalDetails.outDate) : '';
      }
      
      // Get POD data for this order
      let advAmount = 0;
      let additionalCharges = 0;
      let balance = 0;
      let podStatusValue = 'Pending';
      let podRemark = '';
      let podDeduction = 0;
      let poDeduction = 0;
      let totalPODAmount = 0;
      
      if (relatedPods.length > 0) {
        const pod = relatedPods[0];
        
        advAmount = pod.vendorFinancial?.advance || 0;
        podDeduction = pod.vendorFinancial?.podDeduction || pod.podDeduction || 0;
        poDeduction = pod.vendorFinancial?.poDeduction || 0;
        additionalCharges = podDeduction + poDeduction;
        totalPODAmount = pod.vendorFinancial?.total || 0;
        balance = totalPODAmount - advAmount - additionalCharges;
        podStatusValue = pod.podStatus || pod.podStatusSection?.podStatus || 'Pending';
        podRemark = pod.podStatusSection?.note || pod.remarks || '';
      }
      
      let statusAdAmt = 'Pending';
      if (advAmount > 0 && advAmount < totalPODAmount) statusAdAmt = 'Partial';
      if (advAmount >= totalPODAmount && totalPODAmount > 0) statusAdAmt = 'Completed';
      if (advAmount === 0) statusAdAmt = 'Pending';
      
      let statusBalance = 'Pending';
      if (balance > 0 && balance < totalPODAmount) statusBalance = 'Partial';
      if (balance <= 0) statusBalance = 'Cleared';
      if (balance === totalPODAmount) statusBalance = 'Pending';
      
      let orderStatusValue = order.panelStatus || 'Draft';
      
      // Apply filters
      if (orderStatus && orderStatusValue !== orderStatus) continue;
      if (podStatus && podStatusValue !== podStatus) continue;
      
      reportData.push({
        partyName: order.partyName || order.customerName || 'N/A',
        company: order.branchName || 'N/A',
        vendorName: order.customerName || 'N/A',
        orderNo: order.orderPanelNo,
        orderReceivedDate: formatDate(orderDate),
        orderPlaced: formatDate(orderPlacedDate),
        orderAgeDays: orderAge,
        locationTo: location || 'N/A',
        weightMT: totalWeight,
        otherCharges: otherCharges,
        totalAmount: totalAmount,
        lrNo: lrNo,
        invoiceNo: invoiceNo,
        vehiclePlacedDate: vehiclePlacedDate,
        vehicleLeftWarehouse: vehicleLeftWarehouse,
        advAmount: advAmount,
        statusAdAmt: statusAdAmt,
        additionalCharges: additionalCharges,
        balance: balance,
        statusBalance: statusBalance,
        podStatus: podStatusValue,
        podRemark: podRemark,
        orderStatus: orderStatusValue
      });
    }
    
    // Calculate summary
    const summary = {
      totalOrders: reportData.length,
      totalWeight: reportData.reduce((sum, item) => sum + item.weightMT, 0),
      totalAmount: reportData.reduce((sum, item) => sum + item.totalAmount, 0),
      totalAdvAmount: reportData.reduce((sum, item) => sum + item.advAmount, 0),
      totalBalance: reportData.reduce((sum, item) => sum + Math.max(0, item.balance), 0),
      totalAdditionalCharges: reportData.reduce((sum, item) => sum + item.additionalCharges, 0),
      avgOrderAge: Math.round(reportData.reduce((sum, item) => sum + item.orderAgeDays, 0) / (reportData.length || 1)),
      ordersByStatus: {
        Draft: reportData.filter(i => i.orderStatus === 'Draft').length,
        Submitted: reportData.filter(i => i.orderStatus === 'Submitted').length,
        Approved: reportData.filter(i => i.orderStatus === 'Approved').length,
        Completed: reportData.filter(i => i.orderStatus === 'Completed').length,
        Cancelled: reportData.filter(i => i.orderStatus === 'Cancelled').length
      },
      podStatusSummary: {
        Pending: reportData.filter(i => i.podStatus === 'Pending').length,
        Received: reportData.filter(i => i.podStatus === 'Received').length,
        Partial: reportData.filter(i => i.podStatus === 'Partial').length,
        Rejected: reportData.filter(i => i.podStatus === 'Rejected').length,
        'Clear & Ok': reportData.filter(i => i.podStatus === 'Clear & Ok').length,
        Deductions: reportData.filter(i => i.podStatus === 'Deductions').length
      },
      paymentStatusSummary: {
        Pending: reportData.filter(i => i.statusAdAmt === 'Pending').length,
        Partial: reportData.filter(i => i.statusAdAmt === 'Partial').length,
        Completed: reportData.filter(i => i.statusAdAmt === 'Completed').length
      },
      balanceStatusSummary: {
        Pending: reportData.filter(i => i.statusBalance === 'Pending').length,
        Partial: reportData.filter(i => i.statusBalance === 'Partial').length,
        Cleared: reportData.filter(i => i.statusBalance === 'Cleared').length
      }
    };
    
    return NextResponse.json({
      success: true,
      summary,
      data: reportData,
      totalCount: reportData.length
    }, { status: 200 });
    
  } catch (error) {
    console.error("❌ GET /reports/order-full-report error:", error);
    return NextResponse.json({
      success: false,
      message: error.message || "Failed to generate report"
    }, { status: 500 });
  }
}