// lib/auth.js

import jwt from "jsonwebtoken";

const SECRET = process.env.JWT_SECRET;

// --------------------------------------------
// 1. Sign token for both company and user
// --------------------------------------------
export function signToken(user) {
  return jwt.sign(
    {
      id: user._id,
      name: user?.name || user?.fullName || user?.companyName || "Unknown",
      email: user.email,
      role: user.role?.name ?? "Company",
      type: user.type,                     // "company" or "user"
      permissions: user.permissions,
      // Always include companyId – for company tokens, use its own _id
      companyId: user.companyId ? user.companyId : user._id,
    },
    SECRET,
    { expiresIn: "1d" }
  );
}

// --------------------------------------------
// 2. Verify JWT – throws on error
// --------------------------------------------
export function verifyJWT(token) {
  try {
    return jwt.verify(token, SECRET);
  } catch (error) {
    console.error("JWT verify error:", error.message);
    throw new Error("Invalid or expired token");
  }
}

// --------------------------------------------
// 3. Extract Bearer token from request headers
// --------------------------------------------
export function getTokenFromHeader(req) {
  const auth = req.headers.get("authorization") || "";
  if (!auth.startsWith("Bearer ")) return null;
  return auth.split(" ")[1];
}

// --------------------------------------------
// 4. verifyToken – allows both company & user
// --------------------------------------------
export function verifyToken(req) {
  const token = getTokenFromHeader(req);
  if (!token) {
    throw new Error("Unauthorized: No token provided");
  }
  const decoded = verifyJWT(token);
  // Ensure we have companyId
  if (!decoded.companyId) {
    throw new Error("Unauthorized: Missing companyId");
  }
  // Accept both company and user types
  if (decoded.type !== "company" && decoded.type !== "user") {
    throw new Error("Forbidden: Invalid user type");
  }
  return decoded;
}

// --------------------------------------------
// 5. verifyCompany – only for company admins
// --------------------------------------------
export function verifyCompany(req) {
  const decoded = verifyToken(req);
  if (decoded.type !== "company") {
    throw new Error("Forbidden: Company access required");
  }
  return decoded;
}

// --------------------------------------------
// 6. hasPermission – check module‑level action
// --------------------------------------------
export function hasPermission(user, moduleName, action) {
  if (!user) return false;
  if (user.role === "Admin") return true;
  const modulePermissions =
    user.permissions?.[moduleName] || user.permissions?.[moduleName.toLowerCase()];
  if (!modulePermissions) return false;
  return modulePermissions.includes(action);
}



// import jwt from "jsonwebtoken";
// const SECRET = process.env.JWT_SECRET;

// /** Sign token for BOTH company + company‑user */
// export function signToken(user) {
//   return jwt.sign(
//     {
//       id: user._id,
//       name: user?.name || user?.fullName || user?.companyName || "Unknown",
//                                    // user or company _id
//       email: user.email,
//       role: user.role?.name ?? "Company",             // if company this is just "Company"
//       type: user.type,
//       permissions: user.permissions,
//                                      // "company" | "user"
//       // ⬇️ ALWAYS include companyId; if it's a company token, use its own _id
//       companyId: user.companyId ? user.companyId : user._id,
//     },
//     SECRET,
//     { expiresIn: "1d" }
//   );
// }

// /** decode → returns payload or throws */
// export function verifyJWT(token) {
//   try {
//     return jwt.verify(token, SECRET);
//   } catch (error) {
//     console.error("JWT verify error:", error.message);
//     return null;
//   }
// }

// /** Bearer XX helper */
// export function getTokenFromHeader(req) {
//   const auth = req.headers.get("authorization") || "";
//   if (!auth.startsWith("Bearer ")) return null;
//   return auth.split(" ")[1];
  
// }
// export function hasPermission(user, moduleName, action) {
//   if (!user) return false;
//   if (user.role === "Admin") return true; // full access

//   const modulePermissions =
//     user.permissions?.[moduleName] || user.permissions?.[moduleName.toLowerCase()];

//   if (!modulePermissions) return false;

//   return modulePermissions.includes(action);
// }