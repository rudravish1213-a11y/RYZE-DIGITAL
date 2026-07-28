"use client";
import { useEffect, useRef } from "react";
export function CustomCursor(){ const ref=useRef<HTMLDivElement>(null); useEffect(()=>{const move=(e:MouseEvent)=>{if(ref.current) ref.current.style.transform=`translate(${e.clientX}px,${e.clientY}px)`}; addEventListener("mousemove",move); return()=>removeEventListener("mousemove",move)},[]); return <div ref={ref} className="cursor"><span/></div>; }
