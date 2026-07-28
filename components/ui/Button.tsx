"use client";
import { ArrowUpRight } from "lucide-react";
import type { AnchorHTMLAttributes } from "react";
type Props = AnchorHTMLAttributes<HTMLAnchorElement> & { variant?: "primary" | "ghost" };
export function Button({ variant = "primary", className = "", children, ...props }: Props) { return <a className={`button ${variant === "ghost" ? "button-ghost" : "button-primary"} ${className}`} {...props}>{children}<ArrowUpRight size={16}/></a>; }
