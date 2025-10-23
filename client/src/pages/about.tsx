import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Users, Code, Palette, Target } from "lucide-react";

export default function About() {
  const team = [
    {
      name: "Chirag",
      role: "Frontend Lead",
      description: "Specializes in creating intuitive and responsive user interfaces with modern web technologies.",
      icon: Code,
    },
    {
      name: "Yash",
      role: "Backend/Logic Developer",
      description: "Expert in server-side architecture, API development, and business logic implementation.",
      icon: Code,
    },
    {
      name: "Richa",
      role: "UI/UX & Presentation",
      description: "Focuses on user experience design, visual aesthetics, and creating compelling presentations.",
      icon: Palette,
    },
  ];

  return (
    <div className="min-h-screen bg-background py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="font-heading font-bold text-4xl md:text-5xl mb-4">About Us</h1>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            We are a passionate team of students dedicated to improving campus life through technology.
          </p>
        </div>

        {/* Mission Statement */}
        <Card className="mb-16">
          <CardHeader>
            <div className="flex items-center gap-3 mb-2">
              <Target className="h-8 w-8 text-primary" />
              <CardTitle className="text-2xl">Our Mission</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <p className="text-lg text-muted-foreground leading-relaxed">
              We built this platform to make campus maintenance faster, transparent, and efficient.
              By empowering students to easily report issues and track their resolution, we aim to
              create a better learning environment for everyone. Our goal is to bridge the communication
              gap between students and maintenance teams, ensuring that campus problems are addressed
              promptly and systematically.
            </p>
          </CardContent>
        </Card>

        {/* Team Section */}
        <div className="mb-12">
          <div className="flex items-center justify-center gap-3 mb-8">
            <Users className="h-8 w-8 text-primary" />
            <h2 className="font-heading font-bold text-3xl">Meet the Team</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {team.map((member, index) => {
              const Icon = member.icon;
              return (
                <Card key={index} className="hover-elevate">
                  <CardHeader>
                    <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                      <Icon className="h-10 w-10 text-primary" />
                    </div>
                    <CardTitle className="text-center text-2xl">{member.name}</CardTitle>
                    <div className="text-center text-sm font-semibold text-primary">
                      {member.role}
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-center text-muted-foreground">
                      {member.description}
                    </p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Project Info */}
        <Card className="bg-primary text-primary-foreground">
          <CardContent className="py-12">
            <div className="text-center">
              <h3 className="font-heading font-bold text-2xl mb-4">Genesis Hackathon 2025</h3>
              <p className="text-lg opacity-90 max-w-2xl mx-auto">
                This project was developed as part of the Genesis Hackathon 2025, showcasing
                our commitment to innovative solutions for real-world campus challenges. We believe
                in leveraging technology to create positive change in our community.
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Features Highlight */}
        <div className="mt-16 text-center">
          <h3 className="font-heading font-bold text-2xl mb-6">What We've Built</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { label: "Easy Reporting", desc: "Simple form-based issue submission" },
              { label: "Visual Tracking", desc: "Interactive campus map with markers" },
              { label: "Status Management", desc: "Real-time resolution tracking" },
              { label: "Media Support", desc: "Upload photos and videos as evidence" },
            ].map((item, idx) => (
              <div key={idx} className="p-6 rounded-md bg-card border">
                <div className="font-semibold text-lg mb-2">{item.label}</div>
                <div className="text-sm text-muted-foreground">{item.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
