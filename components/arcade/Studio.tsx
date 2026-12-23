"use client";
import {useEffect,useRef} from "react";
import {mountStudio} from "./mountStudio";

export default function Studio({id,onNavigate}:{id:string;onNavigate:(name:string)=>void}){
 const node=useRef<HTMLElement>(null);
 const navigate=useRef(onNavigate);
 useEffect(()=>{navigate.current=onNavigate},[onNavigate]);
 useEffect(()=>{
   const host=node.current!;
   return mountStudio(host,id,(name:string)=>navigate.current(name),true);
 },[id]);
 return <main className="circuit" ref={node}/>;
}
