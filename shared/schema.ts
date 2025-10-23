import { z } from "zod";

// Issue categories
export const ISSUE_CATEGORIES = [
  "Electricity",
  "Plumber",
  "Carpenter",
  "Cleaning",
  "Internet",
  "Furniture",
  "Others",
] as const;

export const PRIORITIES = ["Low", "Medium", "High"] as const;
export const STATUSES = ["Pending", "Resolved"] as const;

// Issue report schema
export const issueReportSchema = z.object({
  id: z.string(),
  name: z.string().min(1, "Name is required"),
  rollNo: z.string().min(1, "Roll number is required"),
  department: z.string().min(1, "Department is required"),
  category: z.enum(ISSUE_CATEGORIES),
  location: z.string().min(1, "Location is required"),
  description: z.string().min(10, "Description must be at least 10 characters"),
  images: z.array(z.string()).default([]),
  videos: z.array(z.string()).default([]),
  priority: z.enum(PRIORITIES),
  status: z.enum(STATUSES).default("Pending"),
  createdAt: z.string(),
  latitude: z.number().optional(),
  longitude: z.number().optional(),
});

export const insertIssueReportSchema = issueReportSchema.omit({
  id: true,
  status: true,
  createdAt: true,
});

export type IssueReport = z.infer<typeof issueReportSchema>;
export type InsertIssueReport = z.infer<typeof insertIssueReportSchema>;

// Keep existing user schema for compatibility
export const userSchema = z.object({
  id: z.string(),
  username: z.string(),
  password: z.string(),
});

export const insertUserSchema = userSchema.pick({
  username: true,
  password: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = z.infer<typeof userSchema>;
