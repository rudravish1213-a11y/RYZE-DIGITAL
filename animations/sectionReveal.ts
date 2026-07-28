"use client";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
export function revealSection(element: HTMLElement) { gsap.registerPlugin(ScrollTrigger); return gsap.fromTo(element.querySelectorAll("[data-reveal]"), { autoAlpha: 0, y: 80 }, { autoAlpha: 1, y: 0, duration: 0.8, ease: "power4.out", stagger: 0.1, scrollTrigger: { trigger: element, start: "top 78%", once: true } }); }
