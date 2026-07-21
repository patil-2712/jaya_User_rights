// components/PermissionGuard.js
import { usePermission } from '@/hooks/usePermission';

export function PermissionGuard({ 
  moduleName, 
  action = 'view', 
  children, 
  fallback = null 
}) {
  const { hasPermission, isAdmin } = usePermission();

  if (isAdmin) return children;
  
  if (hasPermission(moduleName, action)) {
    return children;
  }

  return fallback;
}

export function ViewGuard({ moduleName, children, fallback = null }) {
  return <PermissionGuard moduleName={moduleName} action="view" children={children} fallback={fallback} />;
}

export function CreateGuard({ moduleName, children, fallback = null }) {
  return <PermissionGuard moduleName={moduleName} action="create" children={children} fallback={fallback} />;
}

export function EditGuard({ moduleName, children, fallback = null }) {
  return <PermissionGuard moduleName={moduleName} action="edit" children={children} fallback={fallback} />;
}

export function DeleteGuard({ moduleName, children, fallback = null }) {
  return <PermissionGuard moduleName={moduleName} action="delete" children={children} fallback={fallback} />;
}

export function ApproveGuard({ moduleName, children, fallback = null }) {
  return <PermissionGuard moduleName={moduleName} action="approve" children={children} fallback={fallback} />;
}

export function ExportGuard({ moduleName, children, fallback = null }) {
  return <PermissionGuard moduleName={moduleName} action="export" children={children} fallback={fallback} />;
}

export function PrintGuard({ moduleName, children, fallback = null }) {
  return <PermissionGuard moduleName={moduleName} action="print" children={children} fallback={fallback} />;
}