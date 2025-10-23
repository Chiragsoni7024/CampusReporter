import type { IssueReport } from "@shared/schema";

const STORAGE_KEY = "campus_reports";

export const localStorageService = {
  getReports(): IssueReport[] {
    try {
      const data = localStorage.getItem(STORAGE_KEY);
      return data ? JSON.parse(data) : [];
    } catch (error) {
      console.error("Error reading from localStorage:", error);
      return [];
    }
  },

  saveReports(reports: IssueReport[]): void {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(reports));
    } catch (error) {
      console.error("Error writing to localStorage:", error);
    }
  },

  addReport(report: IssueReport): void {
    const reports = this.getReports();
    reports.push(report);
    this.saveReports(reports);
  },

  updateReport(id: string, updates: Partial<IssueReport>): void {
    const reports = this.getReports();
    const index = reports.findIndex((r) => r.id === id);
    if (index !== -1) {
      reports[index] = { ...reports[index], ...updates };
      this.saveReports(reports);
    }
  },

  deleteReport(id: string): void {
    const reports = this.getReports();
    const filtered = reports.filter((r) => r.id !== id);
    this.saveReports(filtered);
  },
};
