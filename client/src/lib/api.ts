import type { IssueReport, InsertIssueReport } from "@shared/schema";

// API client for issue reports
export const api = {
  // Get all reports
  async getReports(): Promise<IssueReport[]> {
    const response = await fetch("/api/reports");
    if (!response.ok) {
      throw new Error("Failed to fetch reports");
    }
    return response.json();
  },

  // Get single report
  async getReport(id: string): Promise<IssueReport> {
    const response = await fetch(`/api/reports/${id}`);
    if (!response.ok) {
      throw new Error("Failed to fetch report");
    }
    return response.json();
  },

  // Create new report
  async createReport(data: InsertIssueReport): Promise<IssueReport> {
    const response = await fetch("/api/reports", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || "Failed to create report");
    }
    return response.json();
  },

  // Update report
  async updateReport(id: string, updates: Partial<IssueReport>): Promise<IssueReport> {
    const response = await fetch(`/api/reports/${id}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(updates),
    });
    if (!response.ok) {
      throw new Error("Failed to update report");
    }
    return response.json();
  },

  // Delete report
  async deleteReport(id: string): Promise<void> {
    const response = await fetch(`/api/reports/${id}`, {
      method: "DELETE",
    });
    if (!response.ok) {
      throw new Error("Failed to delete report");
    }
  },

  // Upload files
  async uploadFiles(files: File[]): Promise<string[]> {
    const formData = new FormData();
    files.forEach((file) => formData.append("files", file));

    const response = await fetch("/api/upload", {
      method: "POST",
      body: formData,
    });

    if (!response.ok) {
      throw new Error("Failed to upload files");
    }

    const data = await response.json();
    return data.urls;
  },
};
