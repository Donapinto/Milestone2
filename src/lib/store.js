import { equipment, requests, bookings } from './seed';
export let equipmentStore = [...equipment];
export let requestStore = [...requests];
export let bookingStore = [...bookings];
export function addEquipment(e) { equipmentStore = [e, ...equipmentStore]; }
export function updateEquipment(id, data) { equipmentStore = equipmentStore.map(e => e.id === id ? { ...e, ...data } : e); }
export function deleteEquipment(id) { equipmentStore = equipmentStore.filter(e => e.id !== id); }
export function addRequest(r) { requestStore = [r, ...requestStore]; }
export function cancelRequest(id) { requestStore = requestStore.map(r => r.id === id ? { ...r, status: 'cancelled' } : r); }
export function updateBooking(id, status) { bookingStore = bookingStore.map(b => b.id === id ? { ...b, status } : b); }
