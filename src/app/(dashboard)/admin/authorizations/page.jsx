"use client";

import React, { useState, useEffect } from "react";
import { HiSearch, HiDownload } from "react-icons/hi";
import * as XLSX from "xlsx"; // 👈 import for Excel export
// ✅ Import your existing module map from the navigation
import { MODULE_ROUTE_MAP } from "@/lib/modules";

// Extract the module names directly from the nav map
const MODULES = Object.keys(MODULE_ROUTE_MAP);

export default function AuthorizationPage() {
  // ---------- State ----------
  const [users, setUsers] = useState([]);
  const [selectedUserId, setSelectedUserId] = useState("");
  const [permissions, setPermissions] = useState({});
  const [originalPermissions, setOriginalPermissions] = useState({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(null);
  const [hideLockedUsers, setHideLockedUsers] = useState(false);

  const API_BASE = "/api/company";

  // ---------- Load users ----------
  const loadData = async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem("token");
      const headers = { Authorization: `Bearer ${token}` };

      const res = await fetch(`${API_BASE}/users`, { headers });
      if (!res.ok) throw new Error("Failed to fetch users");

      const data = await res.json();
      setUsers(data);

      if (data.length > 0) {
        setSelectedUserId(data[0]._id);
        loadPermissionsForUser(data[0]._id);
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const loadPermissionsForUser = (userId) => {
    const user = users.find((u) => u._id === userId);
    if (!user) return;

    const userModules = user.modules || {};
    const perms = {};

    MODULES.forEach((mod) => {
      const modData = userModules[mod];
      if (modData && modData.selected) {
        const p = modData.permissions || {};
        if (p.create && p.view && p.edit && p.delete) {
          perms[mod] = "Full Authorization";
        } else if (p.view && !p.create && !p.edit && !p.delete) {
          perms[mod] = "Read Only";
        } else {
          perms[mod] = "No Authorization";
        }
      } else {
        perms[mod] = "Full Authorization";
      }
    });

    setPermissions(perms);
    setOriginalPermissions(JSON.parse(JSON.stringify(perms)));
  };

  useEffect(() => {
    loadData();
  }, []);

  useEffect(() => {
    if (selectedUserId && users.length > 0) {
      loadPermissionsForUser(selectedUserId);
    }
  }, [selectedUserId, users]);

  // ---------- Handlers ----------
  const handleUserChange = (e) => setSelectedUserId(e.target.value);

  const updatePermission = (module, value) => {
    setPermissions((prev) => ({ ...prev, [module]: value }));
  };

  const setAllAuthorizations = (value) => {
    const newPerms = {};
    MODULES.forEach((mod) => { newPerms[mod] = value; });
    setPermissions(newPerms);
  };

  const handleSave = async () => {
    if (!selectedUserId) {
      alert("Please select a user.");
      return;
    }

    try {
      setSaving(true);
      const token = localStorage.getItem("token");

      const res = await fetch(`${API_BASE}/users/modules`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          userId: selectedUserId,
          modulePermissions: permissions,
        }),
      });

      if (!res.ok) throw new Error("Save failed");

      alert("Authorizations saved for the selected user.");
      setOriginalPermissions(JSON.parse(JSON.stringify(permissions)));
    } catch (err) {
      alert(err.message);
    } finally {
      setSaving(false);
    }
  };

  const handleCancel = () => {
    setPermissions(JSON.parse(JSON.stringify(originalPermissions)));
  };

  // ---------- Export to Excel ----------
  const exportToExcel = () => {
    if (!selectedUserId) {
      alert("Please select a user first.");
      return;
    }

    const user = users.find(u => u._id === selectedUserId);
    const userName = user ? user.name : "Unknown User";
    const exportDate = new Date().toLocaleString();

    // Prepare data for Excel
    const data = MODULES.map((mod) => ({
      Module: mod,
      Authorization: permissions[mod] || "Full Authorization",
      "Effective Authorization": permissions[mod] || "Full Authorization",
    }));

    // Add a header row with user info
    const headerRow = {
      Module: `Authorizations for ${userName}`,
      Authorization: `Exported on: ${exportDate}`,
      "Effective Authorization": "",
    };

    const worksheetData = [headerRow, {}, ...data]; // empty row for spacing

    const ws = XLSX.utils.json_to_sheet(worksheetData);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Authorizations");

    // Generate file name
    const fileName = `Authorizations_${userName}_${new Date().toISOString().slice(0,10)}.xlsx`;
    XLSX.writeFile(wb, fileName);
  };

  // Computed users
  const displayedUsers = hideLockedUsers ? users.filter((u) => !u.locked) : users;

  if (loading) return <div className="p-8 text-center text-gray-600">Loading...</div>;
  if (error) return <div className="p-8 text-center text-red-600">Error: {error}</div>;

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-6">
      <div className="max-w-5xl mx-auto bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden">
        {/* Header */}
        <div className="px-6 py-4 border-b border-gray-200 bg-gray-50/80 flex justify-between items-center">
          <h1 className="text-xl font-semibold text-gray-800">Authorizations</h1>
          {/* 👇 Export Button */}
          <button
            onClick={exportToExcel}
            className="flex items-center gap-2 px-4 py-2 bg-green-600 hover:bg-green-700 text-white text-sm font-medium rounded-md shadow-sm transition-colors"
          >
            <HiDownload className="w-4 h-4" />
            Export Excel
          </button>
        </div>

        <div className="p-6 space-y-6">
          {/* Hide Locked Users & User Selector */}
          <div className="flex flex-wrap items-center gap-4">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={hideLockedUsers}
                onChange={(e) => setHideLockedUsers(e.target.checked)}
                className="w-4 h-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
              />
              <span className="text-sm text-gray-700">Hide Locked Users</span>
            </label>

            <div className="flex items-center gap-2">
              <label className="text-sm text-gray-700">Select User:</label>
              <select
                value={selectedUserId}
                onChange={handleUserChange}
                className="px-3 py-1.5 border border-gray-300 rounded-md text-sm focus:ring-blue-500 focus:border-blue-500"
              >
                {displayedUsers.map((user) => (
                  <option key={user._id} value={user._id}>
                    {user.name} ({user.email})
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Authorization Table */}
          <div className="mt-4">
            <div className="flex items-center gap-2 text-sm text-gray-500 mb-2">
              <HiSearch className="w-4 h-4" />
              <span>Find Next</span>
            </div>
            <div className="overflow-x-auto border border-gray-200 rounded-lg">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Module</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Authorization</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Effective Authorization</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-100">
                  {MODULES.map((mod) => (
                    <tr key={mod} className="hover:bg-gray-50/50 transition-colors">
                      <td className="px-4 py-3 text-sm text-gray-700">{mod}</td>
                      <td className="px-4 py-3 text-sm">
                        <select
                          value={permissions[mod] || "Full Authorization"}
                          onChange={(e) => updatePermission(mod, e.target.value)}
                          className="w-full max-w-[180px] px-2 py-1 border border-gray-300 rounded-md text-sm focus:ring-blue-500 focus:border-blue-500"
                        >
                          <option value="Full Authorization">Full Authorization</option>
                          <option value="Read Only">Read Only</option>
                          <option value="No Authorization">No Authorization</option>
                        </select>
                      </td>
                      <td className="px-4 py-3 text-sm text-gray-700">
                        {permissions[mod] || "Full Authorization"}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-gray-200">
            <button
              onClick={() => setAllAuthorizations("Full Authorization")}
              className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-md shadow-sm"
            >
              Full Authorization
            </button>
            <button
              onClick={() => setAllAuthorizations("Read Only")}
              className="px-4 py-2 bg-gray-200 hover:bg-gray-300 text-gray-700 text-sm font-medium rounded-md"
            >
              Read Only
            </button>
            <button
              onClick={() => setAllAuthorizations("No Authorization")}
              className="px-4 py-2 bg-gray-200 hover:bg-gray-300 text-gray-700 text-sm font-medium rounded-md"
            >
              No Authorization
            </button>
            <div className="flex-1"></div>
            <button
              onClick={handleSave}
              disabled={saving}
              className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-md shadow-sm disabled:opacity-50"
            >
              {saving ? "Saving..." : "OK"}
            </button>
            <button
              onClick={handleCancel}
              className="px-6 py-2 bg-white hover:bg-gray-100 text-gray-700 text-sm font-medium rounded-md border border-gray-300"
            >
              Cancel
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}





// "use client";

// import React, { useState, useEffect } from "react";
// import { HiSearch } from "react-icons/hi";
// // ✅ Import your existing module map from the navigation
// import { MODULE_ROUTE_MAP } from "@/lib/modules";

// // Extract the module names directly from the nav map
// const MODULES = Object.keys(MODULE_ROUTE_MAP);

// export default function AuthorizationPage() {
//   // ---------- State ----------
//   const [users, setUsers] = useState([]);
//   const [selectedUserId, setSelectedUserId] = useState("");
//   const [permissions, setPermissions] = useState({});
//   const [originalPermissions, setOriginalPermissions] = useState({});
//   const [loading, setLoading] = useState(true);
//   const [saving, setSaving] = useState(false);
//   const [error, setError] = useState(null);
//   const [hideLockedUsers, setHideLockedUsers] = useState(false);

//   const API_BASE = "/api/company";

//   // ---------- Load users ----------
//   const loadData = async () => {
//     try {
//       setLoading(true);
//       const token = localStorage.getItem("token");
//       const headers = { Authorization: `Bearer ${token}` };

//       const res = await fetch(`${API_BASE}/users`, { headers });
//       if (!res.ok) throw new Error("Failed to fetch users");

//       const data = await res.json();
//       setUsers(data);

//       if (data.length > 0) {
//         setSelectedUserId(data[0]._id);
//         loadPermissionsForUser(data[0]._id);
//       }
//     } catch (err) {
//       setError(err.message);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const loadPermissionsForUser = (userId) => {
//     const user = users.find((u) => u._id === userId);
//     if (!user) return;

//     const userModules = user.modules || {};
//     const perms = {};

//     MODULES.forEach((mod) => {
//       const modData = userModules[mod];
//       if (modData && modData.selected) {
//         const p = modData.permissions || {};
//         if (p.create && p.view && p.edit && p.delete) {
//           perms[mod] = "Full Authorization";
//         } else if (p.view && !p.create && !p.edit && !p.delete) {
//           perms[mod] = "Read Only";
//         } else {
//           perms[mod] = "No Authorization";
//         }
//       } else {
//         perms[mod] = "Full Authorization";
//       }
//     });

//     setPermissions(perms);
//     setOriginalPermissions(JSON.parse(JSON.stringify(perms)));
//   };

//   useEffect(() => {
//     loadData();
//   }, []);

//   useEffect(() => {
//     if (selectedUserId && users.length > 0) {
//       loadPermissionsForUser(selectedUserId);
//     }
//   }, [selectedUserId, users]);

//   // ---------- Handlers ----------
//   const handleUserChange = (e) => setSelectedUserId(e.target.value);

//   const updatePermission = (module, value) => {
//     setPermissions((prev) => ({ ...prev, [module]: value }));
//   };

//   const setAllAuthorizations = (value) => {
//     const newPerms = {};
//     MODULES.forEach((mod) => { newPerms[mod] = value; });
//     setPermissions(newPerms);
//   };

//   const handleSave = async () => {
//     if (!selectedUserId) {
//       alert("Please select a user.");
//       return;
//     }

//     try {
//       setSaving(true);
//       const token = localStorage.getItem("token");

//       const res = await fetch(`${API_BASE}/users/modules`, {
//         method: "PUT",
//         headers: {
//           "Content-Type": "application/json",
//           Authorization: `Bearer ${token}`,
//         },
//         body: JSON.stringify({
//           userId: selectedUserId,
//           modulePermissions: permissions,
//         }),
//       });

//       if (!res.ok) throw new Error("Save failed");

//       alert("Authorizations saved for the selected user.");
//       setOriginalPermissions(JSON.parse(JSON.stringify(permissions)));
//     } catch (err) {
//       alert(err.message);
//     } finally {
//       setSaving(false);
//     }
//   };

//   const handleCancel = () => {
//     setPermissions(JSON.parse(JSON.stringify(originalPermissions)));
//   };

//   const displayedUsers = hideLockedUsers ? users.filter((u) => !u.locked) : users;

//   if (loading) return <div className="p-8 text-center text-gray-600">Loading...</div>;
//   if (error) return <div className="p-8 text-center text-red-600">Error: {error}</div>;

//   return (
//     <div className="min-h-screen bg-gray-50 p-4 md:p-6">
//       <div className="max-w-5xl mx-auto bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden">
//         <div className="px-6 py-4 border-b border-gray-200 bg-gray-50/80 flex justify-between items-center">
//           <h1 className="text-xl font-semibold text-gray-800">Authorizations</h1>
//         </div>

//         <div className="p-6 space-y-6">
//           {/* Hide Locked Users & User Selector */}
//           <div className="flex flex-wrap items-center gap-4">
//             <label className="flex items-center gap-2 cursor-pointer">
//               <input
//                 type="checkbox"
//                 checked={hideLockedUsers}
//                 onChange={(e) => setHideLockedUsers(e.target.checked)}
//                 className="w-4 h-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
//               />
//               <span className="text-sm text-gray-700">Hide Locked Users</span>
//             </label>

//             <div className="flex items-center gap-2">
//               <label className="text-sm text-gray-700">Select User:</label>
//               <select
//                 value={selectedUserId}
//                 onChange={handleUserChange}
//                 className="px-3 py-1.5 border border-gray-300 rounded-md text-sm focus:ring-blue-500 focus:border-blue-500"
//               >
//                 {displayedUsers.map((user) => (
//                   <option key={user._id} value={user._id}>
//                     {user.name} ({user.email})
//                   </option>
//                 ))}
//               </select>
//             </div>
//           </div>

//           {/* Authorization Table */}
//           <div className="mt-4">
//             <div className="flex items-center gap-2 text-sm text-gray-500 mb-2">
//               <HiSearch className="w-4 h-4" />
//               <span>Find Next</span>
//             </div>
//             <div className="overflow-x-auto border border-gray-200 rounded-lg">
//               <table className="min-w-full divide-y divide-gray-200">
//                 <thead className="bg-gray-50">
//                   <tr>
//                     <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Module</th>
//                     <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Authorization</th>
//                     <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Effective Authorization</th>
//                   </tr>
//                 </thead>
//                 <tbody className="bg-white divide-y divide-gray-100">
//                   {MODULES.map((mod) => (
//                     <tr key={mod} className="hover:bg-gray-50/50 transition-colors">
//                       <td className="px-4 py-3 text-sm text-gray-700">{mod}</td>
//                       <td className="px-4 py-3 text-sm">
//                         <select
//                           value={permissions[mod] || "Full Authorization"}
//                           onChange={(e) => updatePermission(mod, e.target.value)}
//                           className="w-full max-w-[180px] px-2 py-1 border border-gray-300 rounded-md text-sm focus:ring-blue-500 focus:border-blue-500"
//                         >
//                           <option value="Full Authorization">Full Authorization</option>
//                           <option value="Read Only">Read Only</option>
//                           <option value="No Authorization">No Authorization</option>
//                         </select>
//                       </td>
//                       <td className="px-4 py-3 text-sm text-gray-700">
//                         {permissions[mod] || "Full Authorization"}
//                       </td>
//                     </tr>
//                   ))}
//                 </tbody>
//               </table>
//             </div>
//           </div>

//           {/* Action Buttons */}
//           <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-gray-200">
//             <button
//               onClick={() => setAllAuthorizations("Full Authorization")}
//               className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-md shadow-sm"
//             >
//               Full Authorization
//             </button>
//             <button
//               onClick={() => setAllAuthorizations("Read Only")}
//               className="px-4 py-2 bg-gray-200 hover:bg-gray-300 text-gray-700 text-sm font-medium rounded-md"
//             >
//               Read Only
//             </button>
//             <button
//               onClick={() => setAllAuthorizations("No Authorization")}
//               className="px-4 py-2 bg-gray-200 hover:bg-gray-300 text-gray-700 text-sm font-medium rounded-md"
//             >
//               No Authorization
//             </button>
//             <div className="flex-1"></div>
//             <button
//               onClick={handleSave}
//               disabled={saving}
//               className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-md shadow-sm disabled:opacity-50"
//             >
//               {saving ? "Saving..." : "OK"}
//             </button>
//             <button
//               onClick={handleCancel}
//               className="px-6 py-2 bg-white hover:bg-gray-100 text-gray-700 text-sm font-medium rounded-md border border-gray-300"
//             >
//               Cancel
//             </button>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }