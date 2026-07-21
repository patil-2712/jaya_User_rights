// import mongoose from "mongoose";

// const ModuleSchema = new mongoose.Schema(
//   {
//     selected: { type: Boolean, default: false },
//     permissions: {
//       create: { type: Boolean, default: false },
//       view: { type: Boolean, default: false },
//       edit: { type: Boolean, default: false },
//       delete: { type: Boolean, default: false },
//       print: { type: Boolean, default: false },
//       approve: { type: Boolean, default: false },
//       reject: { type: Boolean, default: false },
//       import: { type: Boolean, default: false },
//       export: { type: Boolean, default: false },
//       upload: { type: Boolean, default: false },
//       download: { type: Boolean, default: false },
//       email: { type: Boolean, default: false },
//       copy: { type: Boolean, default: false },
//       // sms: { type: Boolean, default: false },
//       // call: { type: Boolean, default: false },
//       // chat: { type: Boolean, default: false },
//       whatsapp: { type: Boolean, default: false },
//     },
//   },
//   { _id: false }
// );

// const CompanyUserSchema = new mongoose.Schema(
//   {
//     companyId: { type: mongoose.Schema.Types.ObjectId, ref: "Company", required: true },
//       employeeId: { type: mongoose.Schema.Types.ObjectId, ref: "Employee" },

//     name: { type: String, required: true },
//     email: { type: String, required: true, lowercase: true, trim: true },

//     password: { type: String, required: true },
//     roles: [{ type: String }],
//      // 🔥 AGENT STATUS
//   isActive: { type: Boolean, default: true },

//   onLeave: { type: Boolean, default: false },

//   holidays: [
//     {
//       from: Date,
//       to: Date,
//     }
//   ],
//    // 🔁 for fair assignment
//   lastAssignedAt: { type: Date },
//     modules: {
//       type: Map,
//       of: ModuleSchema, // ✅ modules per module name
//       default: {},
//     },
//   },
//   { timestamps: true }
// );

// export default mongoose.models.CompanyUser ||
//   mongoose.model("CompanyUser", CompanyUserSchema);


// models/CompanyUser.js
import mongoose from "mongoose";

const ModuleSchema = new mongoose.Schema(
  {
    selected: { type: Boolean, default: false },
    permissions: {
      create: { type: Boolean, default: false },
      view: { type: Boolean, default: false },
      edit: { type: Boolean, default: false },
      delete: { type: Boolean, default: false },
      print: { type: Boolean, default: false },
      approve: { type: Boolean, default: false },
      reject: { type: Boolean, default: false },
      import: { type: Boolean, default: false },
      export: { type: Boolean, default: false },
      upload: { type: Boolean, default: false },
      download: { type: Boolean, default: false },
      email: { type: Boolean, default: false },
      copy: { type: Boolean, default: false },
      whatsapp: { type: Boolean, default: false },
    },
  },
  { _id: false }
);

const CompanyUserSchema = new mongoose.Schema(
  {
    companyId: { 
      type: mongoose.Schema.Types.ObjectId, 
      ref: "Company", 
      required: true 
    },
    employeeId: { 
      type: mongoose.Schema.Types.ObjectId, 
      ref: "Employee" 
    },
    name: { 
      type: String, 
      required: true 
    },
    email: { 
      type: String, 
      required: true, 
      lowercase: true, 
      trim: true,
      unique: true 
    },
    password: { 
      type: String, 
      required: true 
    },
    roles: { 
      type: [String], 
      default: [] 
    },
    
    // User Type: company, user, customer
    type: { 
      type: String, 
      enum: ['company', 'user', 'customer'], 
      default: 'user' 
    },
    
    // Status
    isActive: { 
      type: Boolean, 
      default: true 
    },
    onLeave: { 
      type: Boolean, 
      default: false 
    },
    holidays: [
      {
        from: Date,
        to: Date,
      }
    ],
    
    // For fair assignment
    lastAssignedAt: { 
      type: Date 
    },
    
    // Module-based permissions
    modules: {
      type: Map,
      of: ModuleSchema,
      default: {}
    },
    
    // Legacy permissions (backward compatibility)
    permissions: {
      type: [String],
      default: []
    },
    
    // Timestamps
    lastLogin: {
      type: Date
    }
  },
  { timestamps: true }
);

// Indexes for better performance
CompanyUserSchema.index({ email: 1 });
CompanyUserSchema.index({ companyId: 1 });
CompanyUserSchema.index({ roles: 1 });
CompanyUserSchema.index({ type: 1 });
CompanyUserSchema.index({ isActive: 1 });

// ── INSTANCE METHODS ──

// Check if user has a specific permission
CompanyUserSchema.methods.hasPermission = function(moduleName, action) {
  // Company admins have full access
  if (this.type === 'company') return true;
  
  // Admin role has full access
  if (this.roles && this.roles.includes('Admin')) return true;
  
  // Check module-based permissions
  const modules = this.modules || new Map();
  const moduleData = modules.get(moduleName);
  
  if (!moduleData || !moduleData.selected) return false;
  
  const permissions = moduleData.permissions || {};
  return permissions[action] === true;
};

// Check if user has any of the listed permissions
CompanyUserSchema.methods.hasAnyPermission = function(moduleName, actions) {
  if (this.type === 'company') return true;
  if (this.roles && this.roles.includes('Admin')) return true;
  
  const modules = this.modules || new Map();
  const moduleData = modules.get(moduleName);
  
  if (!moduleData || !moduleData.selected) return false;
  
  const permissions = moduleData.permissions || {};
  return actions.some(action => permissions[action] === true);
};

// Check if user has all listed permissions
CompanyUserSchema.methods.hasAllPermissions = function(moduleName, actions) {
  if (this.type === 'company') return true;
  if (this.roles && this.roles.includes('Admin')) return true;
  
  const modules = this.modules || new Map();
  const moduleData = modules.get(moduleName);
  
  if (!moduleData || !moduleData.selected) return false;
  
  const permissions = moduleData.permissions || {};
  return actions.every(action => permissions[action] === true);
};

// Get all accessible modules
CompanyUserSchema.methods.getAccessibleModules = function() {
  if (this.type === 'company' || (this.roles && this.roles.includes('Admin'))) {
    return Array.from(this.modules.keys());
  }
  
  const modules = this.modules || new Map();
  const accessible = [];
  
  for (const [moduleName, data] of modules) {
    if (data && data.selected === true) {
      accessible.push(moduleName);
    }
  }
  
  return accessible;
};

// Get permissions for a specific module
CompanyUserSchema.methods.getModulePermissions = function(moduleName) {
  const modules = this.modules || new Map();
  const moduleData = modules.get(moduleName);
  
  if (!moduleData || !moduleData.selected) {
    return {};
  }
  
  return moduleData.permissions || {};
};

// Check if user can access a module
CompanyUserSchema.methods.canAccessModule = function(moduleName) {
  if (this.type === 'company') return true;
  if (this.roles && this.roles.includes('Admin')) return true;
  
  const modules = this.modules || new Map();
  const moduleData = modules.get(moduleName);
  
  return moduleData && moduleData.selected === true;
};

// ── STATIC METHODS ──

// Find user by email and company
CompanyUserSchema.statics.findByEmailAndCompany = function(email, companyId) {
  return this.findOne({ 
    email: email.toLowerCase(), 
    companyId 
  });
};

// Get all active users in a company
CompanyUserSchema.statics.getActiveUsers = function(companyId) {
  return this.find({ 
    companyId, 
    isActive: true 
  }).select('-password');
};

// Get users with specific role
CompanyUserSchema.statics.getUsersByRole = function(companyId, role) {
  return this.find({ 
    companyId, 
    roles: role,
    isActive: true 
  }).select('-password');
};

// ── PRE-SAVE MIDDLEWARE ──
CompanyUserSchema.pre('save', function(next) {
  this.updatedAt = new Date();
  
  // Ensure modules is a Map
  if (this.modules && typeof this.modules === 'object' && !(this.modules instanceof Map)) {
    const map = new Map();
    Object.entries(this.modules).forEach(([key, value]) => {
      map.set(key, value);
    });
    this.modules = map;
  }
  
  next();
});

// ── TOJSON TRANSFORM ──
CompanyUserSchema.set('toJSON', {
  transform: function(doc, ret) {
    delete ret.password;
    delete ret.__v;
    
    // Convert Map to object for JSON response
    if (ret.modules && ret.modules instanceof Map) {
      const modulesObj = {};
      for (const [key, value] of ret.modules) {
        modulesObj[key] = value;
      }
      ret.modules = modulesObj;
    }
    
    return ret;
  }
});

export default mongoose.models.CompanyUser ||
  mongoose.model("CompanyUser", CompanyUserSchema);