import {NextRequest,NextResponse} from 'next/server';import {updateEquipment,deleteEquipment} from '@/lib/store';
export async function PATCH(req:NextRequest,{params}:{params:{id:string}}){const b=await req.json();updateEquipment(params.id,{...b,villages:b.villages?String(b.villages).split(',').map((x:string)=>x.trim()).filter(Boolean):undefined,rateAmount:b.rateAmount!==undefined?Number(b.rateAmount):undefined});return NextResponse.json({ok:true})}
export async function DELETE(_req:NextRequest,{params}:{params:{id:string}}){deleteEquipment(params.id);return NextResponse.json({ok:true})}
