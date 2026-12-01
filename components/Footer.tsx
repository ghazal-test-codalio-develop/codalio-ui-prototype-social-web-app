import { Link } from "react-router-dom";
import { Sparkles } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-border bg-card mt-auto">
    <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
    <div className="flex items-center gap-2.5">
    <div className="h-8 w-8 rounded-lg bg-primary text-primary-foreground flex items-center justify-center">
    <Sparkles className="h-4 w-4" />
    </div>
    <div>
    <p className="text-sm font-semibold text-foreground">Social Web App</p>
    <p className="text-xs text-muted-foreground">
    Share moments, follow creators, and join real-time conversations.
    </p>
    </div>
    </div>
    <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-muted-foreground">
    <Link to="/" className="hover:text-foreground transition-colors">
    Feed
    </Link>
    <Link to="/profile" className="hover:text-foreground transition-colors">
    Profile
    </Link>
    <Link to="/settings" className="hover:text-foreground transition-colors">
    Settings
    </Link>
    <Link to="/admin" className="hover:text-foreground transition-colors">
    Admin
    </Link>
    <Link to="/auth" className="hover:text-foreground transition-colors">
    Sign In
    </Link>
    </nav>
    </div>
    </footer>
  );
}

export { Footer };
