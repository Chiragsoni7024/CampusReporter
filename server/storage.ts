import { type User, type InsertUser, type IssueReport, type InsertIssueReport } from "@shared/schema";
import { randomUUID } from "crypto";

// modify the interface with any CRUD methods
// you might need

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  // Issue Report methods
  createIssueReport(report: InsertIssueReport): Promise<IssueReport>;
  getIssueReport(id: string): Promise<IssueReport | undefined>;
  getAllIssueReports(): Promise<IssueReport[]>;
  updateIssueReport(id: string, updates: Partial<IssueReport>): Promise<IssueReport | undefined>;
  deleteIssueReport(id: string): Promise<boolean>;
  getIssueReportsByCategory(category: string): Promise<IssueReport[]>;
  getIssueReportsByStatus(status: string): Promise<IssueReport[]>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private issueReports: Map<string, IssueReport>;

  constructor() {
    this.users = new Map();
    this.issueReports = new Map();
    this.initializeSampleData();
  }

  private initializeSampleData() {
    // Add sample reports for demo purposes
    const sampleReports: IssueReport[] = [
      {
        id: "sample1",
        name: "John Doe",
        rollNo: "2021001",
        department: "Computer Science",
        category: "Electricity",
        location: "Hostel Block A",
        description: "Frequent power outages in common area affecting students during study hours",
        priority: "High",
        status: "Pending",
        images: [],
        videos: [],
        createdAt: new Date().toISOString(),
        latitude: 28.6139,
        longitude: 77.2090,
      },
      {
        id: "sample2",
        name: "Jane Smith",
        rollNo: "2021002",
        department: "Mechanical",
        category: "Plumber",
        location: "Library",
        description: "Leaking tap in washroom on second floor",
        priority: "Medium",
        status: "Resolved",
        images: [],
        videos: [],
        createdAt: new Date(Date.now() - 86400000).toISOString(),
        latitude: 28.6145,
        longitude: 77.2095,
      },
      {
        id: "sample3",
        name: "Mike Johnson",
        rollNo: "2021003",
        department: "Electrical",
        category: "Cleaning",
        location: "Cafeteria",
        description: "Waste bins overflowing, needs immediate attention",
        priority: "Medium",
        status: "Pending",
        images: [],
        videos: [],
        createdAt: new Date(Date.now() - 172800000).toISOString(),
        latitude: 28.6135,
        longitude: 77.2085,
      },
      {
        id: "sample4",
        name: "Sarah Wilson",
        rollNo: "2021004",
        department: "Civil",
        category: "Internet",
        location: "Computer Lab",
        description: "Slow internet connectivity affecting online classes and research work",
        priority: "High",
        status: "Pending",
        images: [],
        videos: [],
        createdAt: new Date(Date.now() - 259200000).toISOString(),
        latitude: 28.6142,
        longitude: 77.2088,
      },
    ];

    sampleReports.forEach((report) => {
      this.issueReports.set(report.id, report);
    });
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async createIssueReport(insertReport: InsertIssueReport): Promise<IssueReport> {
    const id = randomUUID();
    const report: IssueReport = {
      ...insertReport,
      id,
      status: "Pending",
      createdAt: new Date().toISOString(),
    };
    this.issueReports.set(id, report);
    return report;
  }

  async getIssueReport(id: string): Promise<IssueReport | undefined> {
    return this.issueReports.get(id);
  }

  async getAllIssueReports(): Promise<IssueReport[]> {
    return Array.from(this.issueReports.values()).sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
  }

  async updateIssueReport(
    id: string,
    updates: Partial<IssueReport>
  ): Promise<IssueReport | undefined> {
    const report = this.issueReports.get(id);
    if (!report) return undefined;

    const updatedReport = { ...report, ...updates };
    this.issueReports.set(id, updatedReport);
    return updatedReport;
  }

  async deleteIssueReport(id: string): Promise<boolean> {
    return this.issueReports.delete(id);
  }

  async getIssueReportsByCategory(category: string): Promise<IssueReport[]> {
    return Array.from(this.issueReports.values()).filter(
      (report) => report.category === category
    );
  }

  async getIssueReportsByStatus(status: string): Promise<IssueReport[]> {
    return Array.from(this.issueReports.values()).filter(
      (report) => report.status === status
    );
  }
}

export const storage = new MemStorage();
