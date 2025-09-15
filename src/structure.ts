// This file creates the folder structure for the AVM project
// Components structure
export const componentStructure = {
  auth: ['LoginForm', 'SurveillanceGrid'],
  common: ['Button', 'Input', 'Modal', 'Table', 'Pagination', 'Loading', 'Alert'],
  layout: ['Header', 'Sidebar', 'Footer', 'Navigation'],
  dashboard: ['DashboardStats', 'RecentIncidents', 'RecentPlaybacks', 'ActivityFeed'],
  customers: ['CustomerList', 'CustomerForm', 'CustomerDetails'],
  properties: ['PropertyList', 'PropertyForm', 'PropertyDetails'],
  users: ['UserList', 'UserForm', 'UserDetails'],
  incidents: ['IncidentList', 'IncidentForm', 'IncidentDetails', 'IncidentFilters'],
  playbacks: ['PlaybackList', 'PlaybackForm', 'PlaybackDetails', 'PlaybackFilters'],
  reports: ['ReportGenerator', 'ReportViewer', 'ReportFilters'],
  notifications: ['NotificationList', 'NotificationItem'],
  settings: ['ProfileSettings', 'SystemSettings'],
};

// Pages structure
export const pageStructure = {
  auth: ['login', 'register', 'forgot-password', 'reset-password'],
  dashboard: ['dashboard', 'overview'],
  customers: ['customers', 'customers/[id]', 'customers/new'],
  properties: ['properties', 'properties/[id]', 'properties/new'],
  users: ['users', 'users/[id]', 'users/new'],
  incidents: ['incidents', 'incidents/[id]', 'incidents/new'],
  playbacks: ['playbacks', 'playbacks/[id]', 'playbacks/new'],
  reports: ['reports', 'reports/[id]'],
  settings: ['settings', 'profile'],
  notifications: ['notifications'],
};

// Services structure
export const serviceStructure = {
  auth: ['authService'],
  customers: ['customerService'],
  properties: ['propertyService'],
  users: ['userService'],
  incidents: ['incidentService'],
  playbacks: ['playbackService'],
  reports: ['reportService'],
  notifications: ['notificationService'],
  dropbox: ['dropboxService'],
  email: ['emailService'],
};

// Hooks structure
export const hooksStructure = {
  auth: ['useAuth', 'usePermissions'],
  data: ['useCustomers', 'useProperties', 'useUsers', 'useIncidents', 'usePlaybacks'],
  ui: ['useModal', 'useNotification', 'useForm'],
  utils: ['useLocalStorage', 'useDebounce', 'useInterval'],
};
