export enum Dropdown{
    TYPE_OF_INDUSTRY = 'typeOfIndustry',
    LEAD_SOURCE = 'leadSource',
    CLIENT_TYPE = 'clientType',
    CLIENT_CLASS = 'clientClass',
    CONSTRUCTION_TYPE='constructionType',
    SITE_TYPE='siteType',

}
// export enum UserType{
//     EMPLOYEE = 'EMPLOYEE',
//     CLIENT = 'CLIENT',
//     GC = 'GC',
// }

// export enum OrgRole{
    
//     ADMIN = 'Admin',
//     BROKER = 'Broker',
//     CSC = 'CSC',
//     CORPORATE = 'Corporate',
//     DESIGN_L1 = 'Design - L1',
//     DESIGN_L2 = 'Design - L2',
//     DESIGN_L3 = 'Design - L3',
//     FINANCE = 'Finance',
//     HR_ADMIN = 'HR Admin',
//     IT = 'IT',
//     IT_ADMIN = 'IT Admin',
//     MANAGEMENT = 'Management',
//     MARKETING = 'Marketing',
//     OPERATIONS_L1 = 'Operations - L1',
//     OPERATIONS_L2 = 'Operations - L2',
//     OPERATIONS_L3 = 'Operations - L3',
//     PROCUREMENT_L1 = 'Procurement - L1',
//     PROCUREMENT_L2 = 'Procurement - L2',
//     PROCUREMENT_L3 = 'Procurement - L3',
//     PRODUCT = 'Product',
//     SALES_L1 = 'Sales - L1',
//     SALES_L2 = 'Sales - L2',
//     SALES_L3 = 'Sales - L3',
//     SNAG_L1 = 'Snag - L1',
//     SNAG_L2 = 'Snag - L2',
//     SNAG_L3 = 'Snag - L3',
//     TECHNOLOGY = 'Technology',
//     VIZDOM_TRAINEES = 'Vizdom Trainees',
//     VIZSTORE = 'Vizstore',
// }

// export enum BU {
//     WEST = 'West',
//     NORTH = 'North',
//     CENTRAL = 'Central',
//     ENTERPRISE = 'Enterprise',
//     US = 'US',
//     CORPORATE = 'Corporate',
//     CSC = 'CSC',
//     VIZSTORE = 'Vizstore',
//     TECHNOLOGY = 'Technology',
//     MARKETING = 'Marketing', 
// }

// export enum EmployeeBand{
//     F1 = 'F1',
//     F2 = 'F2',
//     F3 = 'F3',
//     F4 = 'F4',
//     F5 = 'F5',
//     F6 = 'F6',
//     F7 = 'F7',
//     F8 = 'F8',
//     F9 = 'F9',
//     F10 = 'F10',
//     F11 = 'F11',
//     F12 = 'F12',
// }

// export enum Department{
//     GTM = 'GTM',
//     SALES = 'SALES',
//     DESIGN = 'DESIGN',
//     OPERATIONS = 'OPERATIONS',
//     PRODUCT_CSC = 'PRODUCT/CSC',
//     FINANCE = 'FINANCE',
//     TECHNOLOGY = 'TECHNOLOGY',
//     HR = 'HR',
//     OTHER = 'OTHER',                       
// }

// export enum Accessible_SBUs{
//     WEST = 'West',
//     NORTH = 'North',
//     SOUTH = 'South',
//     CENTRAL = 'Central',
//     ENTERPRISE = 'Enterprise',
//     PAN_US = 'Pan-US',
//     US_EAST_ONLINE = 'US East Online',
//     US_EAST_OFFLINE = 'US East Offline',
//     US_WEST = 'US West',
// }

// export enum DefaultCountry{
//     IN = 'IN',
//     US = 'US',
//     CA = 'CA',
//     MX = 'MX',
//     AE = 'AE',
//     MY = 'MY',
//     PH = 'PH',
//     VN = 'VN',
// }

// export enum AccessToCountries{
//     IN = 'IN',
//     US = 'US',
//     CA = 'CA',
//     MX = 'MX',
//     AE = 'AE',
//     MY = 'MY',
//     PH = 'PH',
//     VN = 'VN',
// }

// export enum PermissionDetailsBasic {
//     BASIC = 'Basic',
//     CAN_ACCESS_VIZDOM_WEB_APP = 'CanAccessVizdomWebApp',
//     CAN_ACCESS_VIZDOM_MOBILE_APP = 'CanAccessVizdomMobileApp',
//     CAN_MESSAGE = 'CanMessage'
// }

// export enum PermissionDetailsAdmin {
//     CAN_MANAGE_PERMISSIONS = 'CanManagePermissions',
//     CAN_INVITE_USERS = 'CanInviteUsers',
//     CAN_MANAGE_USERS = 'CanManageUsers',
//     CAN_MANAGE_METADATA = 'CanManageMetadata',
//     CAN_VIEW_PROJECT_DETAILS_REPORT = 'CanViewProjectDetailsReport',
// }

// export enum PermissionDetailsProductManagement {
//     CAN_EDIT_PRODUCTS_AND_SERVICES = 'CanEditProductsAndServices',
//     CAN_VIEW_INTERNAL_PRODUCT_DETAILS = 'CanViewInternalProductDetails',
//     CAN_VIEW_PRODUCT_PRICING = 'CanViewProductPricing',
//     CAN_MANAGE_PRODUCT_PRICING = 'CanManageProductPricing',
//     CAN_MANAGE_PRICING = 'CanManagePricing',
// }

// export enum PermissionVendorManagement{
//     CAN_VIEW_VENDORS = 'CanViewVendors',
//     CAN_EDIT_VENDORS = 'CanEditVendors',
//     CAN_MANAGE_VENDORS = 'CanManageVendors',
//     CAN_VIEW_VENDOR_PRICING = 'CanViewVendorPricing',
//     CAN_PROVIDE_VENDOR_KYC_OPS_APPROVAL = 'CanProvideVendorKYCOpsApproval',
// }

// export enum PermissionProjectManagement{
//     CAN_VIEW_PROJECTS = 'CanViewProjects',
//     CAN_VIEW_ALL_PROJECT_DETAILS = 'CanViewAllProjectDetails',
//     CAN_MANAGE_PROJECTS = 'CanManageProjects',
//     CAN_VIEW_DESIGNS = 'CanViewDesigns',
//     CAN_VIEW_TEAM_APPROVALS = 'CanViewTeamApprovals',
//     CAN_PROVIDE_MANAGEMENT_APPROVAL = 'CanProvideManagementApproval',
//     CAN_PROVIDE_INTL_MANAGEMENT_APPROVAL = 'CanProvideIntlManagementApproval',
//     CAN_VIEW_PROJECT_DOCUMENTS = 'CanViewProjectDocuments',
//     CAN_MANAGE_PROJECT_DOCUMENTS = 'CanManageProjectDocuments',
// }


// export enum PermissionDetailsOperations{
//     CAN_VIEW_PURCHASE_ORDERS = 'CanViewPurchaseOrders',
//     CAN_VIEW_ALL_PURCHASE_ORDERS = 'CanViewAllPurchaseOrders',
//     CAN_MANAGE_PURCHASE_ORDERS = 'CanManagePurchaseOrders',
//     CAN_MANAGE_ALL_PURCHASE_ORDERS = 'CanManageAllPurchaseOrders',
//     CAN_PROVIDE_PURCHASE_APPROVALS = 'CanProvidePurchaseApprovals',
//     CAN_DOWNLOAD_GRN_DETAILS = 'CanDownloadGRNDetails',
//     CAN_DOWNLOAD_INVOICE_DETAILS = 'CanDownloadInvoiceDetails',
//     CAN_MANAGE_PAYMENT_PROCESSING = 'CanManagePaymentProcessing',
//     CAN_SIGN_OFF_PAYMENTS = 'CanSignOffPayments',
// }

// export enum PermissionDetailsFinance{
//     CAN_VIEW_PROJECT_FINANCES = 'CanViewProjectFinances',
//     CAN_MANAGE_PROJECT_FINANCES = 'CanManageProjectFinances',
//     CAN_VIEW_FINANCIALS = 'CanViewFinancials',
//     CAN_VIEW_ALL_FINANCIALS = 'CanViewAllFinancials',
//     CAN_EDIT_FINANCIALS = 'CanEditFinancials',
//     CAN_EDIT_ALL_FINANCIALS = 'CanEditAllFinancials',
//     CAN_VIEW_FINANCE_TEAM = 'CanViewFinanceTeam',
//     CAN_EDIT_FINANCE_TEAM = 'CanEditFinanceTeam',
//     CAN_DOWNLOAD_FINANCE_REPORTS = 'CanDownloadFinanceReports',
// }

// export enum PermissionSales{
//     CAN_VIEW_SALES_TRACKER = 'CanViewSalesTracker',
//     CAN_MANAGE_SALES_TRACKER = 'CanManageSalesTracker',
//     CAN_VIEW_SALES_DASHBOARD = 'CanViewSalesDashboard',
//     CAN_VIEW_SALES_DASHBOARD_V2 = 'CanViewSalesDashboardV2',
//     CAN_MANAGE_LEAD_LOGIN = 'CanManageLeadLogin',
//     CAN_ACCESS_SALES_TRACKER_LEADERSHIP = 'CanAccessSalesTrackerLeadership',
// }

// export enum PermissionDetailsInsights{
//     CAN_VIEW_SALES_INSIGHTS = 'CanViewSalesInsights',
//     CAN_MANAGE_SALES_INSIGHTS = 'CanManageSalesInsights',
//     CAN_VIEW_AI_INSIGHTS = 'CanViewAIInsights',
//     CAN_VIEW_AI_INSIGHTS_ON_APP = 'CanViewAIInsightsOnApp',
//     CAN_MANAGE_AI_INSIGHTS = 'CanManageAIInsights',
// }

// export enum PermissionDetailsOthers{
//     CAN_MANAGE_VENDOR_PRICING = 'CanManageVendorPricing',
//     CAN_VIEW_ALL_TEAM_APPROVALS = 'CanViewAllTeamApprovals',
//     CAN_PROVIDE_VENDOR_KYC_OPS_APPROVAL_US = 'CanProvideVendorKYCOpsApprovalUS',
//     CAN_PROVIDE_VENDOR_KYC_OPS_APPROVAL_VN = 'CanProvideVendorKYCOpsApprovalVN',
//     CAN_PROVIDE_VENDOR_KYC_OPS_APPROVAL_CN = 'CanProvideVendorKYCOpsApprovalCN',
// }


// export interface PermissionDetails {
//     basic: PermissionDetailsBasic;
//     admin: PermissionDetailsAdmin;
//     productManagement: PermissionDetailsProductManagement;
//     vendorManagement: PermissionVendorManagement;
//     finance: PermissionDetailsFinance;
//     sales: PermissionSales;
//     insights: PermissionDetailsInsights;
//     operations: PermissionDetailsOperations;
//     projectManagement: PermissionProjectManagement;
//     others: PermissionDetailsOthers;
// }

