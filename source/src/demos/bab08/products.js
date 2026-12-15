export const PRODUCTS = [
  { id: 'p1', title: 'Kopi Arabika', price: 45000, description: 'Biji kopi pilihan, 250 gram.' },
  { id: 'p2', title: 'Teh Melati', price: 25000, description: 'Teh harum dari kebun lokal.' },
  { id: 'p3', title: 'Gula Aren', price: 18000, description: 'Gula aren murni, 500 gram.' },
];
export const rupiah = (n) => 'Rp ' + n.toLocaleString('id-ID');
