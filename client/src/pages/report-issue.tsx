import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { insertIssueReportSchema, ISSUE_CATEGORIES, PRIORITIES, type InsertIssueReport } from "@shared/schema";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { api } from "@/lib/api";
import { queryClient } from "@/lib/queryClient";
import { Upload, CheckCircle2, Image as ImageIcon, Video, Loader2 } from "lucide-react";
import { useLocation } from "wouter";

export default function ReportIssue() {
  const { toast } = useToast();
  const [, setLocation] = useLocation();
  const [previewImages, setPreviewImages] = useState<string[]>([]);
  const [previewVideos, setPreviewVideos] = useState<string[]>([]);

  const form = useForm<InsertIssueReport>({
    resolver: zodResolver(insertIssueReportSchema),
    defaultValues: {
      name: "",
      rollNo: "",
      department: "",
      category: "Others",
      location: "",
      description: "",
      images: [],
      videos: [],
      priority: "Medium",
    },
  });

  const createReportMutation = useMutation({
    mutationFn: (data: InsertIssueReport) => api.createReport(data),
    onSuccess: () => {
      // Invalidate and refetch reports to show the new report immediately
      queryClient.invalidateQueries({ queryKey: ["/api/reports"] });

      toast({
        title: (
          <div className="flex items-center gap-2">
            <CheckCircle2 className="h-5 w-5 text-green-500" />
            <span>Issue Reported Successfully!</span>
          </div>
        ),
        description: "Your issue has been submitted and will be reviewed by the maintenance team.",
      });

      form.reset();
      setPreviewImages([]);
      setPreviewVideos([]);

      // Redirect to dashboard after a short delay
      setTimeout(() => {
        setLocation("/dashboard");
      }, 1500);
    },
    onError: (error: Error) => {
      toast({
        title: "Error",
        description: error.message || "Failed to submit report. Please try again.",
        variant: "destructive",
      });
    },
  });

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    files.forEach((file) => {
      const reader = new FileReader();
      reader.onloadend = () => {
        const result = reader.result as string;
        setPreviewImages((prev) => [...prev, result]);
        form.setValue("images", [...form.getValues("images"), result]);
      };
      reader.readAsDataURL(file);
    });
  };

  const handleVideoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    files.forEach((file) => {
      const reader = new FileReader();
      reader.onloadend = () => {
        const result = reader.result as string;
        setPreviewVideos((prev) => [...prev, result]);
        form.setValue("videos", [...form.getValues("videos"), result]);
      };
      reader.readAsDataURL(file);
    });
  };

  const onSubmit = (data: InsertIssueReport) => {
    // Add sample coordinates for demo
    const reportData = {
      ...data,
      latitude: 28.6139 + (Math.random() - 0.5) * 0.01,
      longitude: 77.2090 + (Math.random() - 0.5) * 0.01,
    };
    createReportMutation.mutate(reportData);
  };

  return (
    <div className="min-h-screen bg-background py-12">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8 text-center">
          <h1 className="font-heading font-bold text-4xl mb-4">Report an Issue</h1>
          <p className="text-lg text-muted-foreground">
            Help us improve campus by reporting maintenance and infrastructure issues.
          </p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Issue Details</CardTitle>
            <CardDescription>
              Please provide as much detail as possible to help us resolve the issue quickly.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                {/* Personal Information */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Name *</FormLabel>
                        <FormControl>
                          <Input placeholder="Your full name" {...field} data-testid="input-name" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="rollNo"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Roll No / Student ID *</FormLabel>
                        <FormControl>
                          <Input placeholder="e.g., 2021001" {...field} data-testid="input-rollno" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <FormField
                  control={form.control}
                  name="department"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Department *</FormLabel>
                      <FormControl>
                        <Input placeholder="e.g., Computer Science" {...field} data-testid="input-department" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {/* Issue Details */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <FormField
                    control={form.control}
                    name="category"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Problem Category *</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger data-testid="select-category">
                              <SelectValue placeholder="Select category" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            {ISSUE_CATEGORIES.map((cat) => (
                              <SelectItem key={cat} value={cat}>
                                {cat}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="priority"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Priority *</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger data-testid="select-priority">
                              <SelectValue placeholder="Select priority" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            {PRIORITIES.map((priority) => (
                              <SelectItem key={priority} value={priority}>
                                {priority}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <FormField
                  control={form.control}
                  name="location"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Location / Area Name *</FormLabel>
                      <FormControl>
                        <Input placeholder="e.g., Hostel Block A, Room 201" {...field} data-testid="input-location" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="description"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Description *</FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder="Please describe the issue in detail..."
                          className="min-h-[120px]"
                          {...field}
                          data-testid="input-description"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {/* File Uploads */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <FormField
                    control={form.control}
                    name="images"
                    render={() => (
                      <FormItem>
                        <FormLabel>Upload Images</FormLabel>
                        <FormControl>
                          <div className="border-2 border-dashed border-border rounded-md p-6 text-center hover-elevate">
                            <ImageIcon className="h-8 w-8 text-muted-foreground mx-auto mb-2" />
                            <label htmlFor="image-upload" className="cursor-pointer">
                              <div className="text-sm text-muted-foreground mb-2">
                                Click to upload images
                              </div>
                              <input
                                id="image-upload"
                                type="file"
                                accept="image/*"
                                multiple
                                className="hidden"
                                onChange={handleImageUpload}
                                data-testid="input-images"
                              />
                              <Button type="button" size="sm" variant="outline" asChild>
                                <span>
                                  <Upload className="h-4 w-4 mr-2" />
                                  Choose Files
                                </span>
                              </Button>
                            </label>
                          </div>
                        </FormControl>
                        {previewImages.length > 0 && (
                          <div className="grid grid-cols-2 gap-2 mt-2">
                            {previewImages.map((img, idx) => (
                              <img
                                key={idx}
                                src={img}
                                alt={`Preview ${idx + 1}`}
                                className="w-full h-20 object-cover rounded-md"
                              />
                            ))}
                          </div>
                        )}
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="videos"
                    render={() => (
                      <FormItem>
                        <FormLabel>Upload Videos</FormLabel>
                        <FormControl>
                          <div className="border-2 border-dashed border-border rounded-md p-6 text-center hover-elevate">
                            <Video className="h-8 w-8 text-muted-foreground mx-auto mb-2" />
                            <label htmlFor="video-upload" className="cursor-pointer">
                              <div className="text-sm text-muted-foreground mb-2">
                                Click to upload videos
                              </div>
                              <input
                                id="video-upload"
                                type="file"
                                accept="video/*"
                                multiple
                                className="hidden"
                                onChange={handleVideoUpload}
                                data-testid="input-videos"
                              />
                              <Button type="button" size="sm" variant="outline" asChild>
                                <span>
                                  <Upload className="h-4 w-4 mr-2" />
                                  Choose Files
                                </span>
                              </Button>
                            </label>
                          </div>
                        </FormControl>
                        {previewVideos.length > 0 && (
                          <div className="text-sm text-muted-foreground mt-2">
                            {previewVideos.length} video(s) selected
                          </div>
                        )}
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <Button 
                  type="submit" 
                  size="lg" 
                  className="w-full" 
                  disabled={createReportMutation.isPending} 
                  data-testid="button-submit"
                >
                  {createReportMutation.isPending ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Submitting...
                    </>
                  ) : (
                    "Submit Report"
                  )}
                </Button>
              </form>
            </Form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
