import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";
import Assistant from "@/components/Assistant";
export default async function Home(){const user=await getSession(); if(!user) redirect("/login"); return <Assistant user={user}/>;}
