import { NextResponse } from "next/server";
import jwt from "jsonwebtoken";
import dbConnect from "@/lib/db";
import CompanyUser from "@/models/CompanyUser";
import Company from "@/models/Company";

const SECRET = process.env.JWT_SECRET;

export async function GET(req) {
  try {
    const auth = req.headers.get("authorization") || "";
    const token = auth.startsWith("Bearer ") ? auth.slice(7) : null;

    if (!token) {
      console.log("🔴 No token provided");
      return NextResponse.json(
        { success: false, msg: "Unauthorized: No token provided" },
        { status: 401 }
      );
    }

    let decoded;
    try {
      decoded = jwt.verify(token, SECRET);
      console.log("✅ Token decoded:", decoded);
    } catch (err) {
      console.error("🔴 JWT verification failed:", err.message);
      const msg =
        err.name === "TokenExpiredError"
          ? "Session expired, please login again"
          : "Invalid token";
      return NextResponse.json({ success: false, msg }, { status: 401 });
    }

    await dbConnect();

    let user = null;
    const userType = decoded.type || "user";

    if (userType === "company") {
      const rawUser = await Company.findById(decoded.id).select("-password -__v");
      if (rawUser) {
        user = rawUser.toObject();
        user.type = "company";
        user.companyId = user._id; // for consistency
      }
    } else {
      const rawUser = await CompanyUser.findById(decoded.id).select("-password -__v");
      if (rawUser) {
        user = rawUser.toObject();
        // Ensure modules is a plain object
        if (user.modules instanceof Map) {
          user.modules = Object.fromEntries(user.modules);
        }
        // Ensure each module has selected and permissions
        if (user.modules && typeof user.modules === "object") {
          const fixedModules = {};
          for (const [moduleName, moduleData] of Object.entries(user.modules)) {
            fixedModules[moduleName] = {
              selected: moduleData?.selected ?? false,
              permissions: moduleData?.permissions ?? {},
            };
          }
          user.modules = fixedModules;
        }
        user.type = "user";
        user.companyId = user.companyId || decoded.companyId;
      }
    }

    if (!user) {
      console.log("🔴 User not found for id:", decoded.id);
      return NextResponse.json(
        { success: false, msg: "User not found" },
        { status: 404 }
      );
    }

    console.log("✅ User found:", user.email, "type:", user.type);
    return NextResponse.json({ success: true, user });
  } catch (err) {
    console.error("❌ Error fetching user data:", err);
    return NextResponse.json(
      { success: false, msg: "Failed to fetch user" },
      { status: 500 }
    );
  }
}
// import { verifyJWT } from "@/lib/auth";
// import dbConnect from "@/lib/db";
// // import { User } from "@/models/CompanyUser";


// export async function GET(req) {
//   await dbConnect();

//   try {
//     const token = req.headers.get("Authorization")?.split(" ")[1];

//     if (!token) {
//       return new Response(
//         JSON.stringify({ success: false, message: "No token provided" }),
//         { status: 401, headers: { "Content-Type": "application/json" } }
//       );
//     }

//     const decoded = verifyJWT(token);

//     if (!decoded || !decoded.id) {
//       return new Response(
//         JSON.stringify({ success: false, message: "Invalid token" }),
//         { status: 401, headers: { "Content-Type": "application/json" } }
//       );
//     }

//     const user = await User.findById(decoded.id).populate("role").lean();

//     if (!user) {
//       return new Response(
//         JSON.stringify({ success: false, message: "User not found" }),
//         { status: 404, headers: { "Content-Type": "application/json" } }
//       );
//     }

//     // Remove sensitive information
//     delete user.password;
//     delete user.failedLoginAttempts;
//     delete user.lockedUntil;

//     return new Response(
//       JSON.stringify({
//         success: true,
//         user: user,
//         permissions: user.permissions, // Assuming permissions are directly on the user or populated
//       }),
//       { status: 200, headers: { "Content-Type": "application/json" } }
//     );
//   } catch (error) {
//     console.error("Error fetching user data:", error);
//     return new Response(
//       JSON.stringify({ success: false, message: error.message }),
//       { status: 500, headers: { "Content-Type": "application/json" } }
//     );
//   }
// }