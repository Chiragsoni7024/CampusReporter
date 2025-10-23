import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { api } from "@/lib/api";
import { queryClient } from "@/lib/queryClient";
import { ISSUE_CATEGORIES, STATUSES, type IssueReport } from "@shared/schema";
import { CheckCircle2, Clock, TrendingUp, AlertTriangle, Search, X, Image as ImageIcon, Video, FileText, Loader2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function Dashboard() {
  const { toast } = useToast();
  const [searchTerm, setSearchTerm] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  const [selectedMedia, setSelectedMedia] = useState<{ type: "image" | "video"; url: string } | null>(null);

  const { data: reports = [], isLoading, error } = useQuery({
    queryKey: ["/api/reports"],
    queryFn: () => api.getReports(),
  });

  const updateReportMutation = useMutation({
    mutationFn: ({ id, updates }: { id: string; updates: Partial<IssueReport> }) =>
      api.updateReport(id, updates),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/reports"] });
      toast({
        title: (
          <div className="flex items-center gap-2">
            <CheckCircle2 className="h-5 w-5 text-green-500" />
            <span>Issue Resolved</span>
          </div>
        ),
        description: "The issue status has been updated to Resolved.",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to update report. Please try again.",
        variant: "destructive",
      });
    },
  });

  const handleResolve = (id: string) => {
    updateReportMutation.mutate({ id, updates: { status: "Resolved" } });
  };

  // Filter reports
  const filteredReports = reports.filter((report) => {
    const matchesCategory = categoryFilter === "All" || report.category === categoryFilter;
    const matchesStatus = statusFilter === "All" || report.status === statusFilter;
    const matchesSearch = !searchTerm || 
      report.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      report.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
      report.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
      report.description.toLowerCase().includes(searchTerm.toLowerCase());
    
    return matchesCategory && matchesStatus && matchesSearch;
  });

  const stats = {
    total: reports.length,
    pending: reports.filter((r) => r.status === "Pending").length,
    resolved: reports.filter((r) => r.status === "Resolved").length,
    high: reports.filter((r) => r.priority === "High").length,
  };

  const getPriorityColor = (priority: string) => {
    const colors = {
      Low: "bg-blue-500 text-white",
      Medium: "bg-yellow-500 text-black",
      High: "bg-red-500 text-white",
    };
    return colors[priority as keyof typeof colors] || colors.Medium;
  };

  const allMedia = reports.reduce((acc: Array<{ type: "image" | "video"; url: string; reportId: string; reportName: string }>, report) => {
    report.images.forEach((img) => acc.push({ type: "image", url: img, reportId: report.id, reportName: report.location }));
    report.videos.forEach((vid) => acc.push({ type: "video", url: vid, reportId: report.id, reportName: report.location }));
    return acc;
  }, []);

  if (error) {
    return (
      <div className="min-h-screen bg-background py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Card className="border-destructive">
            <CardContent className="py-8">
              <p className="text-center text-destructive">Error loading reports. Please try again.</p>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="font-heading font-bold text-4xl mb-4">Admin Dashboard</h1>
          <p className="text-lg text-muted-foreground">
            Monitor and manage all reported campus issues.
          </p>
        </div>

        {/* Loading State */}
        {isLoading ? (
          <div className="flex items-center justify-center py-12">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
          </div>
        ) : (
          <>
            {/* Summary Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between gap-1 space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Total Reports</CardTitle>
                  <FileText className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{stats.total}</div>
                  <p className="text-xs text-muted-foreground">All time</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between gap-1 space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Pending Issues</CardTitle>
                  <Clock className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-yellow-600">{stats.pending}</div>
                  <p className="text-xs text-muted-foreground">Awaiting resolution</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between gap-1 space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Resolved Issues</CardTitle>
                  <CheckCircle2 className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-green-600">{stats.resolved}</div>
                  <p className="text-xs text-muted-foreground">Completed</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between gap-1 space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">High Priority</CardTitle>
                  <AlertTriangle className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-red-600">{stats.high}</div>
                  <p className="text-xs text-muted-foreground">Needs attention</p>
                </CardContent>
              </Card>
            </div>

            {/* Filters */}
            <Card className="mb-8">
              <CardHeader>
                <CardTitle>Filters</CardTitle>
                <CardDescription>Search and filter reports</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="relative">
                    <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Input
                      placeholder="Search by name, location, or issue..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10"
                      data-testid="input-search"
                    />
                    {searchTerm && (
                      <Button
                        variant="ghost"
                        size="icon"
                        className="absolute right-1 top-1 h-7 w-7"
                        onClick={() => setSearchTerm("")}
                      >
                        <X className="h-4 w-4" />
                      </Button>
                    )}
                  </div>

                  <Select value={categoryFilter} onValueChange={setCategoryFilter}>
                    <SelectTrigger data-testid="select-category-filter">
                      <SelectValue placeholder="All Categories" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="All">All Categories</SelectItem>
                      {ISSUE_CATEGORIES.map((cat) => (
                        <SelectItem key={cat} value={cat}>
                          {cat}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>

                  <Select value={statusFilter} onValueChange={setStatusFilter}>
                    <SelectTrigger data-testid="select-status-filter">
                      <SelectValue placeholder="All Status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="All">All Status</SelectItem>
                      {STATUSES.map((status) => (
                        <SelectItem key={status} value={status}>
                          {status}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
            </Card>

            {/* Reports Table */}
            <Card className="mb-8">
              <CardHeader>
                <CardTitle>All Reports ({filteredReports.length})</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Name</TableHead>
                        <TableHead>Dept</TableHead>
                        <TableHead>Category</TableHead>
                        <TableHead>Location</TableHead>
                        <TableHead>Description</TableHead>
                        <TableHead>Priority</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Action</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {filteredReports.length === 0 ? (
                        <TableRow>
                          <TableCell colSpan={8} className="text-center py-8 text-muted-foreground">
                            No reports found. Try adjusting your filters or{" "}
                            <a href="/report" className="text-primary hover:underline">
                              create a new report
                            </a>
                            .
                          </TableCell>
                        </TableRow>
                      ) : (
                        filteredReports.map((report) => (
                          <TableRow key={report.id} data-testid={`row-report-${report.id}`}>
                            <TableCell className="font-medium">{report.name}</TableCell>
                            <TableCell>{report.department}</TableCell>
                            <TableCell>
                              <Badge variant="outline">{report.category}</Badge>
                            </TableCell>
                            <TableCell>{report.location}</TableCell>
                            <TableCell className="max-w-xs truncate" title={report.description}>
                              {report.description}
                            </TableCell>
                            <TableCell>
                              <Badge className={getPriorityColor(report.priority)}>
                                {report.priority}
                              </Badge>
                            </TableCell>
                            <TableCell>
                              <Badge
                                variant={report.status === "Resolved" ? "default" : "secondary"}
                                className={
                                  report.status === "Resolved"
                                    ? "bg-green-500 text-white"
                                    : "bg-yellow-500 text-black"
                                }
                              >
                                {report.status === "Resolved" ? "🟢" : "🔴"} {report.status}
                              </Badge>
                            </TableCell>
                            <TableCell>
                              {report.status === "Pending" && (
                                <Button
                                  size="sm"
                                  onClick={() => handleResolve(report.id)}
                                  disabled={updateReportMutation.isPending}
                                  data-testid={`button-resolve-${report.id}`}
                                >
                                  {updateReportMutation.isPending ? (
                                    <Loader2 className="h-4 w-4 animate-spin" />
                                  ) : (
                                    "Resolve"
                                  )}
                                </Button>
                              )}
                            </TableCell>
                          </TableRow>
                        ))
                      )}
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>

            {/* Media Gallery */}
            {allMedia.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle>Media Gallery ({allMedia.length})</CardTitle>
                  <CardDescription>All uploaded images and videos from reports</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                    {allMedia.map((media, idx) => (
                      <div
                        key={idx}
                        className="relative group cursor-pointer hover-elevate rounded-md overflow-hidden"
                        onClick={() => setSelectedMedia(media)}
                        data-testid={`media-${media.type}-${idx}`}
                      >
                        {media.type === "image" ? (
                          <img
                            src={media.url}
                            alt={`Report ${media.reportName}`}
                            className="w-full h-32 object-cover"
                          />
                        ) : (
                          <div className="w-full h-32 bg-card flex items-center justify-center">
                            <Video className="h-12 w-12 text-muted-foreground" />
                          </div>
                        )}
                        <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                          {media.type === "image" ? (
                            <ImageIcon className="h-8 w-8 text-white" />
                          ) : (
                            <Video className="h-8 w-8 text-white" />
                          )}
                        </div>
                        <div className="absolute bottom-0 left-0 right-0 bg-black/75 text-white text-xs p-2 truncate">
                          {media.reportName}
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}
          </>
        )}

        {/* Media Modal */}
        <Dialog open={!!selectedMedia} onOpenChange={() => setSelectedMedia(null)}>
          <DialogContent className="max-w-4xl">
            <DialogHeader>
              <DialogTitle>Media Preview</DialogTitle>
            </DialogHeader>
            <div className="flex items-center justify-center">
              {selectedMedia?.type === "image" ? (
                <img
                  src={selectedMedia.url}
                  alt="Full size preview"
                  className="max-w-full max-h-[70vh] object-contain"
                />
              ) : (
                <video
                  src={selectedMedia?.url}
                  controls
                  className="max-w-full max-h-[70vh]"
                />
              )}
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}
