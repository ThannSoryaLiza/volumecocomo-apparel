export type PermissionAction = 'view' | 'create' | 'edit' | 'delete' | 'publish'

export type ModuleKey =
  | 'dashboard'
  | 'pages'
  | 'media'
  | 'products'
  | 'factory_profile'
  | 'partnerships'
  | 'showroom'
  | 'logistics'
  | 'inquiries'
  | 'business_partners'
  | 'contact_messages'
  | 'users'
  | 'roles'
  | 'reports'
  | 'activity_logs'
  | 'settings'

export type PermissionsMap = Partial<Record<ModuleKey, PermissionAction[]>>

export const ALL_MODULES: { key: ModuleKey; label: string; group: string }[] = [
  { key: 'dashboard', label: 'Dashboard', group: 'Main' },
  { key: 'pages', label: 'Website Pages', group: 'Website Management' },
  { key: 'media', label: 'Media Library', group: 'Website Management' },
  { key: 'products', label: 'Products & Collections', group: 'Website Management' },
  { key: 'factory_profile', label: 'Factory Profile', group: 'Website Management' },
  { key: 'partnerships', label: 'Partnerships', group: 'Website Management' },
  { key: 'showroom', label: 'Showroom', group: 'Website Management' },
  { key: 'logistics', label: 'Logistics & Transit Times', group: 'Website Management' },
  { key: 'inquiries', label: 'Customer Inquiries', group: 'Customer Management' },
  { key: 'business_partners', label: 'Business Partners', group: 'Customer Management' },
  { key: 'contact_messages', label: 'Contact Messages', group: 'Customer Management' },
  { key: 'users', label: 'User Management', group: 'System Management' },
  { key: 'roles', label: 'Roles & Permissions', group: 'System Management' },
  { key: 'reports', label: 'Reports & Analytics', group: 'System Management' },
  { key: 'activity_logs', label: 'Activity Logs', group: 'System Management' },
  { key: 'settings', label: 'Settings', group: 'System Management' },
]

export const ALL_ACTIONS: PermissionAction[] = ['view', 'create', 'edit', 'delete', 'publish']

export function hasPermission(
  permissions: PermissionsMap | null | undefined,
  module: ModuleKey,
  action: PermissionAction = 'view',
): boolean {
  if (!permissions) return false
  const actions = permissions[module]
  if (!actions) return false
  return actions.includes(action)
}

export function buildFullPermissions(): PermissionsMap {
  const map: PermissionsMap = {}
  for (const mod of ALL_MODULES) {
    map[mod.key] = [...ALL_ACTIONS]
  }
  return map
}
