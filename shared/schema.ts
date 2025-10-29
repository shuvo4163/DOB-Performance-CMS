import { z } from "zod";

// Performance Entry Schema
export const performanceEntrySchema = z.object({
  id: z.string(),
  date: z.string().optional().or(z.literal("")), // Date field for the entry
  link: z.string().url().optional().or(z.literal("")),
  title: z.string().optional().or(z.literal("")),
  views: z.number().optional(),
  reach: z.number().optional(),
  engagement: z.number().optional(),
  voiceArtist: z.string().optional().or(z.literal("")),
  scriptWriter: z.string().optional().or(z.literal("")),
  videoEditor: z.string().optional().or(z.literal("")),
  topicSelector: z.string().optional().or(z.literal("")),
  mojoReporter: z.string().optional().or(z.literal("")),
  jelaReporter: z.string().optional().or(z.literal("")),
  photoCard: z.string().optional().or(z.literal("")),
  seo: z.string().optional().or(z.literal("")),
  websiteNews: z.string().optional().or(z.literal("")),
  contentStatus: z.enum([
    "writing",
    "footage",
    "voiceover",
    "thumbnail",
    "editing",
    "ready",
    "alldone",
    "published"
  ]).optional(),
  createdAt: z.string(), // ISO date string
});

export const insertPerformanceEntrySchema = performanceEntrySchema.omit({ id: true, createdAt: true });

export type PerformanceEntry = z.infer<typeof performanceEntrySchema>;
export type InsertPerformanceEntry = z.infer<typeof insertPerformanceEntrySchema>;

// Admin Settings Schema
export const adminSettingsSchema = z.object({
  currentMonth: z.string(), // Format: "YYYY-MM"
  employeeOfMonthMessage: z.string(),
});

export type AdminSettings = z.infer<typeof adminSettingsSchema>;

// YouTube Video Info Response
export const youtubeVideoInfoSchema = z.object({
  title: z.string(),
  views: z.number(),
});

export type YouTubeVideoInfo = z.infer<typeof youtubeVideoInfoSchema>;

// Employee Data Schema
export const employeeSchema = z.object({
  id: z.string(),
  name: z.string().min(1, "Name is required"),
  employeeId: z.string().min(1, "Employee ID is required"),
  designation: z.string().optional().or(z.literal("")),
  holiday: z.string().optional().or(z.literal("")),
  salary: z.string().optional().or(z.literal("")),
  address: z.string().optional().or(z.literal("")),
  phoneNumber: z.string().optional().or(z.literal("")),
  officeShift: z.string().optional().or(z.literal("")),
  officeInTime: z.string().optional().or(z.literal("")),
  officeOutTime: z.string().optional().or(z.literal("")),
  remarks: z.string().optional().or(z.literal("")),
  createdAt: z.string(),
});

export const insertEmployeeSchema = employeeSchema.omit({ id: true, createdAt: true });

export type Employee = z.infer<typeof employeeSchema>;
export type InsertEmployee = z.infer<typeof insertEmployeeSchema>;

// Jela Reporter Data Schema
export const jelaReporterSchema = z.object({
  id: z.string(),
  name: z.string().min(1, "Name is required"),
  employeeId: z.string().min(1, "Employee ID is required"),
  designation: z.string().optional().or(z.literal("")),
  address: z.string().optional().or(z.literal("")),
  phoneNumber: z.string().optional().or(z.literal("")),
  remarks: z.string().optional().or(z.literal("")),
  createdAt: z.string(),
});

export const insertJelaReporterSchema = jelaReporterSchema.omit({ id: true, createdAt: true });

export type JelaReporter = z.infer<typeof jelaReporterSchema>;
export type InsertJelaReporter = z.infer<typeof insertJelaReporterSchema>;

// Super Moderator Schema with permissions
export const superModeratorPermissionsSchema = z.object({
  canViewDashboard: z.boolean().default(true),
  canAddDashboard: z.boolean().default(false),
  canEditDashboard: z.boolean().default(false),
  canDeleteDashboard: z.boolean().default(false),
  canViewVoiceArtist: z.boolean().default(true),
  canAddVoiceArtist: z.boolean().default(false),
  canEditVoiceArtist: z.boolean().default(false),
  canDeleteVoiceArtist: z.boolean().default(false),
  canViewAttendance: z.boolean().default(true),
  canAddAttendance: z.boolean().default(false),
  canEditAttendance: z.boolean().default(false),
  canDeleteAttendance: z.boolean().default(false),
  canViewWorkFlow: z.boolean().default(true),
  canAddWorkFlow: z.boolean().default(false),
  canEditWorkFlow: z.boolean().default(false),
  canDeleteWorkFlow: z.boolean().default(false),
  canViewVideoUpload: z.boolean().default(true),
  canAddVideoUpload: z.boolean().default(false),
  canEditVideoUpload: z.boolean().default(false),
  canDeleteVideoUpload: z.boolean().default(false),
  canViewComplaintBox: z.boolean().default(true),
  canAddComplaintBox: z.boolean().default(false),
  canViewRequisition: z.boolean().default(true),
  canAddRequisition: z.boolean().default(false),
  canEditRequisition: z.boolean().default(false),
  canDeleteRequisition: z.boolean().default(false),
  canViewExpense: z.boolean().default(true),
  canAddExpense: z.boolean().default(false),
  canEditExpense: z.boolean().default(false),
  canDeleteExpense: z.boolean().default(false),
});

export const superModeratorSchema = z.object({
  id: z.string(),
  name: z.string().min(1, "Name is required"),
  userId: z.string().min(1, "User ID is required"),
  password: z.string().min(1, "Password is required"),
  permissions: superModeratorPermissionsSchema,
  createdAt: z.string(),
});

export type SuperModeratorPermissions = z.infer<typeof superModeratorPermissionsSchema>;
export type SuperModerator = z.infer<typeof superModeratorSchema>;

// Complaint Box Schema
export const complaintSchema = z.object({
  id: z.string(),
  title: z.string().min(1, "Title is required"),
  message: z.string().min(1, "Message is required"),
  submittedBy: z.string(),
  submittedByRole: z.string(),
  status: z.enum(["pending", "in-progress", "resolved", "closed"]),
  priority: z.enum(["low", "medium", "high", "urgent"]).default("medium"),
  replies: z.array(z.object({
    id: z.string(),
    message: z.string(),
    repliedBy: z.string(),
    repliedByRole: z.string(),
    timestamp: z.string(),
  })),
  createdAt: z.string(),
  updatedAt: z.string(),
});

export type Complaint = z.infer<typeof complaintSchema>;

// Requisition Sheet Schema
export const requisitionItemSchema = z.object({
  id: z.string(),
  sl: z.number(),
  department: z.string(),
  itemDescription: z.string(),
  justification: z.string(),
  quantity: z.number(),
  unit: z.number(),
  price: z.number(),
  remarks: z.string().optional().or(z.literal("")),
});

export const requisitionSheetSchema = z.object({
  id: z.string(),
  month: z.string(),
  year: z.string(),
  items: z.array(requisitionItemSchema),
  totalAmount: z.number(),
  createdBy: z.string(),
  createdAt: z.string(),
  updatedAt: z.string(),
});

export type RequisitionItem = z.infer<typeof requisitionItemSchema>;
export type RequisitionSheet = z.infer<typeof requisitionSheetSchema>;

// Expense Sheet Schema
export const expenseItemSchema = z.object({
  id: z.string(),
  sl: z.number(),
  details: z.string(),
  amount: z.number(),
});

export const expenseSheetSchema = z.object({
  id: z.string(),
  month: z.string(),
  year: z.string(),
  items: z.array(expenseItemSchema),
  totalAmount: z.number(),
  paidAmount: z.number(),
  dueAmount: z.number(),
  date: z.string(),
  createdBy: z.string(),
  createdAt: z.string(),
  updatedAt: z.string(),
});

export type ExpenseItem = z.infer<typeof expenseItemSchema>;
export type ExpenseSheet = z.infer<typeof expenseSheetSchema>;
