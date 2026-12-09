import {NextRequest,NextResponse} from 'next/server';import {cancelRequest} from '@/lib/store';
export async function PATCH(req:NextRequest,{params}:{params:{id:string}}){const b=await req.json();if(b.status==='cancelled')cancelRequest(params.id);return NextResponse.json({ok:true})}
