export const villages = [
    { name: 'Narayangaon', taluka: 'Junnar' }, { name: 'Otur', taluka: 'Junnar' }, { name: 'Kumbharwadi', taluka: 'Junnar' },
    { name: 'Ghodegaon', taluka: 'Ambegaon' }, { name: 'Manchar', taluka: 'Ambegaon' }
];
export const equipment = Array.from({ length: 15 }, (_, i) => {
    const v = villages[i % villages.length];
    const types = ['Tractor', 'Harvester', 'Sprayer', 'Drone Spraying'];
    const type = types[i % types.length];
    return { id: `eq-${i + 1}`, providerId: `p-${i + 1}`, providerName: ['Shinde Agro', 'Bharat Machinery', 'GreenField Services', 'Pawar Equipments', 'Patil Hiring Centre', 'Junnar Agro Tech', 'Kisan Mitra', 'Sahyadri Machinery', 'Om Sai Services', 'FarmFirst', 'Krishna Equipments', 'Mavala Agro', 'Varad Machines', 'Ambegaon CHC', 'Deshmukh Services'][i], type, capacity: type === 'Drone Spraying' ? '5 acres/hour' : type === 'Harvester' ? '1.5 acres/hour' : '45 HP', rateUnit: type === 'Tractor' || type === 'Harvester' ? 'hour' : 'acre', rateAmount: [800, 1200, 450, 600, 900, 750, 500, 1100, 650, 850, 700, 950, 550, 1000, 480][i], villages: [v.name, villages[(i + 1) % villages.length].name], taluka: v.taluka };
});
export const requests = Array.from({ length: 30 }, (_, i) => {
    const v = villages[i % villages.length];
    const types = ['Tractor', 'Harvester', 'Sprayer', 'Drone Spraying'];
    const crops = ['Onion', 'Tomato', 'Soybean', 'Sugarcane', 'Maize'];
    const day = String((i % 9) + 10).padStart(2, '0');
    return { id: `req-${i + 1}`, farmerId: `f-${i + 1}`, farmerName: ['Ramesh Kale', 'Sunita Pawar', 'Vikas Jadhav', 'Meena Shinde', 'Ganesh Dumbre', 'Anita More', 'Rahul Gaikwad'][i % 7], serviceType: types[i % types.length], crop: crops[i % crops.length], areaAcres: [1.5, 2, 3.5, 1, 4.2, 2.5, 5][i % 7], village: v.name, taluka: v.taluka, startDate: `2026-12-${day}`, endDate: `2026-12-${day}`, status: ['requested', 'requested', 'confirmed', 'completed', 'in progress', 'cancelled'][i % 6] };
});
export const bookings = requests.filter(r => r.status === 'confirmed' || r.status === 'completed' || r.status === 'in progress').map((r, i) => ({ id: `b-${i + 1}`, requestId: r.id, equipmentId: `eq-${(i % 15) + 1}`, status: r.status, agreedRate: [800, 550, 650, 900][i % 4], providerName: equipment[i % 15].providerName, equipmentType: r.serviceType, farmerName: r.farmerName, village: r.village }));
