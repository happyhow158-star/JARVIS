import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
export async function GET(_:Request,{params}:{params:Promise<{id:string}>}){const user=await getSession();if(!user)return NextResponse.json({error:"Unauthorized"},{status:401});const {id}=await params;const c=await prisma.conversation.findFirst({where:{id,userId:user.id},include:{messages:{orderBy:{createdAt:"asc"}}}});if(!c)return NextResponse.json({error:"Not found"},{status:404});return NextResponse.json(c);}
export async function DELETE(_:Request,{params}:{params:Promise<{id:string}>}){const user=await getSession();if(!user)return NextResponse.json({error:"Unauthorized"},{status:401});const {id}=await params;await prisma.conversation.deleteMany({where:{id,userId:user.id}});return NextResponse.json({ok:true});}
