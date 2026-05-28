"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar } from "@/components/ui/avatar";
import {
  Briefcase,
  TrendingUp,
  DollarSign,
  Target,
  ArrowUp,
  ArrowDown,
  Clock,
  CheckCircle2,
  XCircle,
  Users,
} from "lucide-react";

const stats = [
  {
    title: "Active Jobs",
    value: "24",
    change: "+12%",
    trend: "up",
    icon: Briefcase,
    color: "text-blue-500",
    bg: "bg-blue-500/10",
  },
  {
    title: "Proposals Sent",
    value: "156",
    change: "+23%",
    trend: "up",
    icon: TrendingUp,
    color: "text-purple-500",
    bg: "bg-purple-500/10",
  },
  {
    title: "Revenue",
    value: "$48,500",
    change: "+8%",
    trend: "up",
    icon: DollarSign,
    color: "text-emerald-500",
    bg: "bg-emerald-500/10",
  },
  {
    title: "Conversion Rate",
    value: "18.5%",
    change: "-2%",
    trend: "down",
    icon: Target,
    color: "text-amber-500",
    bg: "bg-amber-500/10",
  },
];

const recentJobs = [
  { title: "E-commerce Website Redesign", client: "TechStart Inc.", budget: "$5,000", status: "qualified", score: 92 },
  { title: "React Native Mobile App", client: "HealthApp Co.", budget: "$12,000", status: "proposal_sent", score: 88 },
  { title: "Shopify Store Setup", client: "Fashion Brand", budget: "$3,500", status: "won", score: 95 },
  { title: "WordPress Plugin Dev", client: "WP Agency", budget: "$2,000", status: "lead", score: 72 },
  { title: "Full Stack Dashboard", client: "DataCorp", budget: "$15,000", status: "negotiating", score: 85 },
];

const statusVariant: Record<string, "default" | "secondary" | "success" | "warning" | "outline"> = {
  lead: "secondary",
  qualified: "default",
  proposal_sent: "warning",
  negotiating: "warning",
  won: "success",
  lost: "outline",
};

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Dashboard</h1>
        <p className="text-muted-foreground mt-1">
          Welcome back! Here&apos;s your agency overview.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.title}>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div className={`p-2 rounded-lg ${stat.bg}`}>
                  <stat.icon className={`h-5 w-5 ${stat.color}`} />
                </div>
                <Badge
                  variant={stat.trend === "up" ? "success" : "warning"}
                  className="text-xs"
                >
                  {stat.trend === "up" ? (
                    <ArrowUp className="h-3 w-3 mr-1" />
                  ) : (
                    <ArrowDown className="h-3 w-3 mr-1" />
                  )}
                  {stat.change}
                </Badge>
              </div>
              <div className="mt-4">
                <p className="text-2xl font-bold">{stat.value}</p>
                <p className="text-sm text-muted-foreground">{stat.title}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Recent Jobs */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Jobs</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {recentJobs.map((job) => (
              <div
                key={job.title}
                className="flex items-center justify-between p-4 rounded-lg border border-border hover:bg-accent/50 transition-colors"
              >
                <div className="flex items-center gap-4">
                  <Avatar fallback={job.client.charAt(0)} />
                  <div>
                    <p className="font-medium">{job.title}</p>
                    <p className="text-sm text-muted-foreground">{job.client}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <span className="text-sm font-medium">{job.budget}</span>
                  <Badge variant={statusVariant[job.status] || "secondary"}>
                    {job.status.replace("_", " ")}
                  </Badge>
                  <div className="flex items-center gap-1 text-sm">
                    {job.score >= 85 ? (
                      <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                    ) : (
                      <XCircle className="h-4 w-4 text-amber-500" />
                    )}
                    <span className="text-muted-foreground">{job.score}%</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Quick Actions */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card className="glass-card hover:scale-[1.02] transition-all cursor-pointer">
          <CardContent className="p-6 flex items-center gap-4">
            <div className="p-3 rounded-xl bg-purple-500/10">
              <Briefcase className="h-6 w-6 text-purple-500" />
            </div>
            <div>
              <p className="font-semibold">Find New Jobs</p>
              <p className="text-sm text-muted-foreground">Scan marketplaces</p>
            </div>
          </CardContent>
        </Card>
        <Card className="glass-card hover:scale-[1.02] transition-all cursor-pointer">
          <CardContent className="p-6 flex items-center gap-4">
            <div className="p-3 rounded-xl bg-blue-500/10">
              <Clock className="h-6 w-6 text-blue-500" />
            </div>
            <div>
              <p className="font-semibold">Review Proposals</p>
              <p className="text-sm text-muted-foreground">12 pending review</p>
            </div>
          </CardContent>
        </Card>
        <Card className="glass-card hover:scale-[1.02] transition-all cursor-pointer">
          <CardContent className="p-6 flex items-center gap-4">
            <div className="p-3 rounded-xl bg-emerald-500/10">
              <Users className="h-6 w-6 text-emerald-500" />
            </div>
            <div>
              <p className="font-semibold">Team Overview</p>
              <p className="text-sm text-muted-foreground">3 active members</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}