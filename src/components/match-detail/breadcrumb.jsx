import Link from "next/link";
import { ChevronRight } from "lucide-react";

export function Breadcrumb({ matchName }) {
  return (
    <nav className="flex items-center gap-2 text-sm">
      <Link
        href="/dashboard"
        className="text-muted-foreground hover:text-foreground"
      >
        Dashboard
      </Link>
      <ChevronRight className="h-3.5 w-3.5 text-muted-foreground" />
      <Link
        href="/dashboard/matches"
        className="text-muted-foreground hover:text-foreground"
      >
        Matches
      </Link>
      <ChevronRight className="h-3.5 w-3.5 text-muted-foreground" />
      <span className="font-medium text-foreground">{matchName}</span>
    </nav>
  );
}