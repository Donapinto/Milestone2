import { NextRequest,NextResponse } from 'next/server';
import {equipmentStore,addEquipment,deleteEquipment,updateEquipment} from '@/lib/store';
export async function GET(){return NextResponse.json(equipmentStore)}
export async function POST(req:NextRequest){const b=await req.json();const e={id:`eq-${Date.now()}`,providerId:'p-local',providerName:'Local Provider',type:b.type||'Tractor',capacity:b.capacity||'45 HP',rateUnit:b.rateUnit||'hour',rateAmount:Number(b.rateAmount)||0,villages:String(b.villages||'').split(',').map((x:string)=>x.trim()).filter(Boolean),taluka:b.taluka||'Junnar'};addEquipment(e);return NextResponse.json(e,{status:201})}
