"use client";
import { useLayoutEffect, useRef } from "react";
import { revealSection } from "@/animations/sectionReveal";
export function useReveal<T extends HTMLElement>() { const ref = useRef<T>(null); useLayoutEffect(() => { if (!ref.current || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return; const context = revealSection(ref.current); return () => { context.kill(); }; }, []); return ref; }
