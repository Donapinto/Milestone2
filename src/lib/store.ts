import { equipment, requests, bookings } from './seed';
import type { ProviderEquipment, FarmerRequest, Booking } from './types';
export let equipmentStore: ProviderEquipment[]=[...equipment];
export let requestStore: FarmerRequest[]=[...requests];
export let bookingStore: Booking[]=[...bookings];
export function addEquipment(e:ProviderEquipment){equipmentStore=[e,...equipmentStore];}
export function updateEquipment(id:string,data:Partial<ProviderEquipment>){equipmentStore=equipmentStore.map(e=>e.id===id?{...e,...data}:e)}
export function deleteEquipment(id:string){equipmentStore=equipmentStore.filter(e=>e.id!==id)}
export function addRequest(r:FarmerRequest){requestStore=[r,...requestStore]}
export function cancelRequest(id:string){requestStore=requestStore.map(r=>r.id===id?{...r,status:'cancelled'}:r)}
export function updateBooking(id:string,status:string){bookingStore=bookingStore.map(b=>b.id===id?{...b,status}:b)}
