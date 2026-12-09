import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface ActionLinkProps {
  href: string;
  children: React.ReactNode;
  variant?: "solid" | "outline" | "light";
  external?: boolean;
  className?: string;
}

export function ActionLink({ href, children, variant = "solid", external = false, className }: ActionLinkProps) {
  return (
    <Link
      href={href}
      className={cn("action-link", `action-link--${variant}`, className)}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      <span>{children}</span><ArrowUpRight size={17} strokeWidth={1.6} aria-hidden="true" />
    </Link>
  );
}
