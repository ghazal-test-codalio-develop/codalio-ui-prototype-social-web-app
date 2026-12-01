import { Link } from "react-router-dom";
import { LayoutDashboard, ShieldAlert, Users, BarChart3, ArrowLeft } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { cn } from "../lib/utils";

export default function AdminNav({ activeRoute }: { activeRoute: string }) {
  return (
    <Card className="bg-card border-border">
    <CardHeader className="pb-3">
    <CardTitle className="text-sm font-semibold text-foreground">Admin Console</CardTitle>
    </CardHeader>
    <CardContent className="flex flex-col gap-1 pt-0">
    {[
    { label: "Overview", to: "/admin", icon: LayoutDashboard },
    { label: "Content Moderation", to: "/admin/content", icon: ShieldAlert },
    { label: "User Management", to: "/admin/users", icon: Users },
    { label: "Platform Analytics", to: "/admin/analytics", icon: BarChart3 },
    ].map((item) => {
    const Icon = item.icon;
    const isActive = activeRoute === item.to;
    return (
    <Link
    key={item.to}
    to={item.to}
    className={cn(
    "flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium transition-colors whitespace-nowrap",
    isActive
    ? "bg-primary text-primary-foreground"
    : "text-muted-foreground hover:bg-muted hover:text-foreground"
    )}
    >
    <Icon className="h-4 w-4 shrink-0" />
    <span>{item.label}</span>
    </Link>
    );
    })}
    <div className="pt-2 mt-2 border-t border-border">
    <Link
    to="/"
    className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground hover:bg-muted hover:text-foreground transition-colors whitespace-nowrap"
    >
    <ArrowLeft className="h-4 w-4 shrink-0" />
    <span>Back to Feed</span>
    </Link>
    </div>
    </CardContent>
    </Card>
  );
}

export { AdminNav };
