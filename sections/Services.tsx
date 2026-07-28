"use client";
import { ArrowUpRight, Bot, Code2, Paintbrush, RefreshCw } from "lucide-react";
import { SERVICES } from "@/data/content";
import { useReveal } from "@/hooks/useReveal";
const ICONS=[Bot,Paintbrush,Code2,RefreshCw];
export function Services(){const ref=useReveal<HTMLElement>();return <section id="services" ref={ref} className="section"><p data-reveal className="eyebrow">SERVICES</p><h2 data-reveal>Premium Digital<br/>Solutions That <em>Drive Growth.</em></h2><p data-reveal className="lead section-lead">We combine strategy, design, development and AI automation to create modern digital experiences that help businesses grow faster.</p><div className="service-grid">{SERVICES.map((service,i)=>{const Icon=ICONS[i];return <article data-reveal className="service-card" key={service.title}><Icon/><span>0{i+1}</span><h3>{service.title}</h3><p>{service.copy}</p><ul>{service.items.map(x=><li key={x}>{x}</li>)}</ul><a href="#contact">Explore capability <ArrowUpRight size={16}/></a></article>})}</div></section>}
