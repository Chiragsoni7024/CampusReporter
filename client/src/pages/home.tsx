import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { FileText, Map, LayoutDashboard, TrendingUp, Users, Shield } from "lucide-react";
import heroImage from "@assets/generated_images/Campus_hero_banner_image_874941ab.png";

export default function Home() {
  const features = [
    {
      icon: FileText,
      title: "Report Issues",
      description: "Quickly report any campus problem with detailed information and media uploads.",
    },
    {
      icon: Map,
      title: "Track on Map",
      description: "Visualize all reported issues on an interactive campus map with real-time status.",
    },
    {
      icon: LayoutDashboard,
      title: "Monitor Progress",
      description: "Track the resolution status of your reports through an intuitive dashboard.",
    },
  ];

  const stats = [
    { icon: TrendingUp, label: "Fast Resolution", value: "24-48 hrs" },
    { icon: Users, label: "Active Students", value: "500+" },
    { icon: Shield, label: "Issues Resolved", value: "1,200+" },
  ];

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[600px] flex items-center justify-center overflow-hidden">
        {/* Background Image with Overlay */}
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${heroImage})` }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-black/50" />
        </div>

        {/* Hero Content */}
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-heading font-bold text-5xl md:text-6xl lg:text-7xl text-white mb-6">
            Campus Problem Reporter
          </h1>
          <p className="text-xl md:text-2xl text-gray-200 mb-8 font-medium">
            Report Issues. Track Progress. Improve Campus.
          </p>
          <p className="text-lg text-gray-300 mb-10 max-w-2xl mx-auto">
            A modern platform that empowers students to report campus maintenance issues,
            track their resolution, and contribute to a better campus environment.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/report">
              <Button size="lg" className="text-lg px-8" data-testid="button-report-problem">
                Report a Problem
              </Button>
            </Link>
            <Link href="/map">
              <Button
                size="lg"
                variant="outline"
                className="text-lg px-8 bg-white/10 backdrop-blur border-white/20 text-white hover:bg-white/20"
                data-testid="button-view-map"
              >
                View Map
              </Button>
            </Link>
            <Link href="/dashboard">
              <Button
                size="lg"
                variant="outline"
                className="text-lg px-8 bg-white/10 backdrop-blur border-white/20 text-white hover:bg-white/20"
                data-testid="button-view-dashboard"
              >
                View Dashboard
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-heading font-bold text-3xl md:text-4xl mb-4">
              How It Works
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Our streamlined process makes it easy to report, track, and resolve campus issues efficiently.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <Card key={index} className="hover-elevate">
                  <CardHeader>
                    <div className="w-12 h-12 rounded-md bg-primary/10 flex items-center justify-center mb-4">
                      <Icon className="h-6 w-6 text-primary" />
                    </div>
                    <CardTitle>{feature.title}</CardTitle>
                    <CardDescription className="text-base">
                      {feature.description}
                    </CardDescription>
                  </CardHeader>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <div key={index} className="text-center">
                  <Icon className="h-10 w-10 text-primary mx-auto mb-4" />
                  <div className="font-heading font-bold text-3xl md:text-4xl mb-2">
                    {stat.value}
                  </div>
                  <div className="text-muted-foreground">{stat.label}</div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-heading font-bold text-3xl md:text-4xl mb-4">
            Ready to Make a Difference?
          </h2>
          <p className="text-lg mb-8 opacity-90">
            Join hundreds of students making campus better, one report at a time.
          </p>
          <Link href="/report">
            <Button
              size="lg"
              variant="secondary"
              className="text-lg px-8"
              data-testid="button-get-started"
            >
              Get Started
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
