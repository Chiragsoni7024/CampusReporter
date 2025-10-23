import { useEffect, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { api } from "@/lib/api";
import { ISSUE_CATEGORIES } from "@shared/schema";
import { MapPin, Loader2 } from "lucide-react";
import "leaflet/dist/leaflet.css";
import L from "leaflet";

// Fix Leaflet default marker icon issue
import icon from "leaflet/dist/images/marker-icon.png";
import iconShadow from "leaflet/dist/images/marker-shadow.png";

let DefaultIcon = L.icon({
  iconUrl: icon,
  shadowUrl: iconShadow,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});

L.Marker.prototype.options.icon = DefaultIcon;

export default function MapPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  const { data: reports = [], isLoading, error } = useQuery({
    queryKey: ["/api/reports"],
    queryFn: () => api.getReports(),
  });

  const filteredReports = selectedCategory === "All" 
    ? reports 
    : reports.filter((r) => r.category === selectedCategory);

  const getCategoryColor = (category: string): string => {
    const colors: Record<string, string> = {
      Electricity: "bg-yellow-500",
      Plumber: "bg-blue-500",
      Carpenter: "bg-orange-500",
      Cleaning: "bg-green-500",
      Internet: "bg-purple-500",
      Furniture: "bg-pink-500",
      Others: "bg-gray-500",
    };
    return colors[category] || colors.Others;
  };

  if (error) {
    return (
      <div className="min-h-screen bg-background py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Card className="border-destructive">
            <CardContent className="py-8">
              <p className="text-center text-destructive">Error loading map data. Please try again.</p>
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
          <h1 className="font-heading font-bold text-4xl mb-4">Campus Issue Map</h1>
          <p className="text-lg text-muted-foreground">
            View all reported issues on the interactive campus map.
          </p>
        </div>

        {isLoading ? (
          <div className="flex items-center justify-center py-12">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
          </div>
        ) : (
          <>
            {/* Filter Controls */}
            <Card className="mb-8">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MapPin className="h-5 w-5" />
                  Filter by Category
                </CardTitle>
              </CardHeader>
              <CardContent>
                <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                  <SelectTrigger className="max-w-xs" data-testid="select-map-filter">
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
                <div className="mt-4 text-sm text-muted-foreground">
                  Showing {filteredReports.length} of {reports.length} reports
                </div>
              </CardContent>
            </Card>

            {/* Map */}
            <Card>
              <CardContent className="p-0">
                <div className="h-[600px] w-full rounded-md overflow-hidden">
                  <MapContainer
                    center={[28.6139, 77.2090]}
                    zoom={16}
                    style={{ height: "100%", width: "100%" }}
                  >
                    <TileLayer
                      url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                      attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                    />
                    {filteredReports.map((report) => (
                      <Marker
                        key={report.id}
                        position={[report.latitude || 28.6139, report.longitude || 77.2090]}
                      >
                        <Popup>
                          <div className="p-2 min-w-[200px]">
                            <div className="flex items-start justify-between mb-2">
                              <Badge
                                className={`${getCategoryColor(report.category)} text-white`}
                              >
                                {report.category}
                              </Badge>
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
                            </div>
                            <div className="font-semibold mb-1">{report.location}</div>
                            <div className="text-sm text-muted-foreground mb-2">
                              {report.description.substring(0, 100)}
                              {report.description.length > 100 ? "..." : ""}
                            </div>
                            <div className="text-xs text-muted-foreground">
                              Reported by: {report.name}
                            </div>
                            <div className="text-xs text-muted-foreground">
                              Priority: <span className="font-semibold">{report.priority}</span>
                            </div>
                          </div>
                        </Popup>
                      </Marker>
                    ))}
                  </MapContainer>
                </div>
              </CardContent>
            </Card>

            {/* Legend */}
            <Card className="mt-8">
              <CardHeader>
                <CardTitle>Legend</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4">
                  {ISSUE_CATEGORIES.map((cat) => (
                    <div key={cat} className="flex items-center gap-2">
                      <div className={`w-4 h-4 rounded-full ${getCategoryColor(cat)}`} />
                      <span className="text-sm">{cat}</span>
                    </div>
                  ))}
                </div>
                <div className="mt-4 pt-4 border-t flex gap-4">
                  <div className="flex items-center gap-2">
                    <span>🔴</span>
                    <span className="text-sm">Pending</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span>🟢</span>
                    <span className="text-sm">Resolved</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </>
        )}
      </div>
    </div>
  );
}
