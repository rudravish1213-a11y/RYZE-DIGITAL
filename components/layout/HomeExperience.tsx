"use client";
import { useEffect, useState } from "react";
import Lenis from "lenis";
import { Loader } from "@/components/layout/Loader";
import { Navbar } from "@/components/layout/Navbar";
import { CustomCursor } from "@/components/common/CustomCursor";
import { WhatsAppButton } from "@/components/common/WhatsAppButton";
import { Hero } from "@/sections/Hero";
import { About } from "@/sections/About";
import { Services } from "@/sections/Services";
import { Work } from "@/sections/Work";
import { Process } from "@/sections/Process";
import { Testimonials } from "@/sections/Testimonials";
import { Contact } from "@/sections/Contact";
import { Footer } from "@/sections/Footer";
export function HomeExperience() { const [ready, setReady] = useState(false); useEffect(() => { const lenis = new Lenis({ lerp: 0.08, smoothWheel: true }); let frame = 0; const raf = (time: number) => { lenis.raf(time); frame = requestAnimationFrame(raf); }; frame = requestAnimationFrame(raf); return () => { cancelAnimationFrame(frame); lenis.destroy(); }; }, []); return <><CustomCursor/>{!ready && <Loader onComplete={() => setReady(true)}/>}<main className={ready ? "site-ready" : "site-hidden"}><Navbar/><Hero/><About/><Services/><Work/><Process/><Testimonials/><Contact/><Footer/></main><WhatsAppButton/></>; }
