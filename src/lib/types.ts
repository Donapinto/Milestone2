export type Role = 'farmer' | 'provider' | 'coordinator';
export type RequestStatus = 'requested' | 'confirmed' | 'in progress' | 'completed' | 'cancelled';
export interface ProviderEquipment { id:string; providerId:string; providerName:string; type:string; capacity:string; rateUnit:string; rateAmount:number; villages:string[]; taluka:string; }
export interface FarmerRequest { id:string; farmerId:string; farmerName:string; serviceType:string; crop:string; areaAcres:number; village:string; taluka:string; startDate:string; endDate:string; status:RequestStatus; }
export interface Booking { id:string; requestId:string; equipmentId:string; status:string; agreedRate:number; providerName:string; equipmentType:string; farmerName:string; village:string; }
