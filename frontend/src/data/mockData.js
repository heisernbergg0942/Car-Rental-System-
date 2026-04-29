export const cars = [
  { id: 1, name: "Toyota Avanza", brand: "Toyota", type: "MPV", price: 350000, seats: 7, fuel: "Petrol", transmission: "Manual", color: "Silver", plate: "B 1234 AB", status: "available", image: "https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?w=600&q=80", rating: 4.8, reviews: 124, year: 2022 },
  { id: 2, name: "Honda Jazz", brand: "Honda", type: "Hatchback", price: 400000, seats: 5, fuel: "Petrol", transmission: "Automatic", color: "White", plate: "B 5678 CD", status: "available", image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=600&q=80", rating: 4.6, reviews: 98, year: 2023 },
  { id: 3, name: "Mitsubishi Xpander", brand: "Mitsubishi", type: "MPV", price: 450000, seats: 7, fuel: "Petrol", transmission: "Automatic", color: "Black", plate: "B 9012 EF", status: "booked", image: "https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=600&q=80", rating: 4.9, reviews: 210, year: 2023 },
  { id: 4, name: "Suzuki Ertiga", brand: "Suzuki", type: "MPV", price: 300000, seats: 7, fuel: "Petrol", transmission: "Manual", color: "Gray", plate: "B 3456 GH", status: "available", image: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=600&q=80", rating: 4.5, reviews: 77, year: 2021 },
  { id: 5, name: "Toyota Fortuner", brand: "Toyota", type: "SUV", price: 750000, seats: 7, fuel: "Diesel", transmission: "Automatic", color: "White", plate: "B 7890 IJ", status: "maintenance", image: "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=600&q=80", rating: 4.9, reviews: 305, year: 2023 },
  { id: 6, name: "Honda Brio", brand: "Honda", type: "City Car", price: 250000, seats: 4, fuel: "Petrol", transmission: "Automatic", color: "Red", plate: "B 2345 KL", status: "available", image: "https://images.unsplash.com/photo-1549317661-bd32c8ce0729?w=600&q=80", rating: 4.4, reviews: 56, year: 2022 },
  { id: 7, name: "Hyundai Creta", brand: "Hyundai", type: "SUV", price: 550000, seats: 5, fuel: "Petrol", transmission: "Automatic", color: "Blue", plate: "B 6789 MN", status: "available", image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80", rating: 4.7, reviews: 143, year: 2023 },
  { id: 8, name: "Wuling Almaz", brand: "Wuling", type: "SUV", price: 480000, seats: 7, fuel: "Petrol", transmission: "Automatic", color: "White", plate: "B 0123 OP", status: "booked", image: "https://images.unsplash.com/photo-1563720223185-11003d516935?w=600&q=80", rating: 4.3, reviews: 42, year: 2022 },
];

export const bookings = [
  { id: "BK-001", userId: 1, carId: 3, car: "Mitsubishi Xpander", user: "Budi Santoso", email: "budi@email.com", startDate: "2026-04-25", endDate: "2026-04-28", days: 3, total: 1350000, status: "active", pickup: "Bandara Soetta" },
  { id: "BK-002", userId: 2, carId: 8, car: "Wuling Almaz", user: "Siti Rahayu", email: "siti@email.com", startDate: "2026-04-27", endDate: "2026-04-30", days: 3, total: 1440000, status: "active", pickup: "Kantor Pusat" },
  { id: "BK-003", userId: 3, carId: 1, car: "Toyota Avanza", user: "Agus Wijaya", email: "agus@email.com", startDate: "2026-04-20", endDate: "2026-04-22", days: 2, total: 700000, status: "completed", pickup: "Rumah" },
  { id: "BK-004", userId: 4, carId: 2, car: "Honda Jazz", user: "Dewi Putri", email: "dewi@email.com", startDate: "2026-04-18", endDate: "2026-04-19", days: 1, total: 400000, status: "completed", pickup: "Stasiun Gambir" },
  { id: "BK-005", userId: 5, carId: 7, car: "Hyundai Creta", user: "Rendi Kurniawan", email: "rendi@email.com", startDate: "2026-04-30", endDate: "2026-05-02", days: 2, total: 1100000, status: "pending", pickup: "Bandara Soetta" },
  { id: "BK-006", userId: 1, carId: 4, car: "Suzuki Ertiga", user: "Budi Santoso", email: "budi@email.com", startDate: "2026-04-10", endDate: "2026-04-12", days: 2, total: 600000, status: "completed", pickup: "Kantor Pusat" },
  { id: "BK-007", userId: 6, carId: 6, car: "Honda Brio", user: "Maya Sari", email: "maya@email.com", startDate: "2026-04-28", endDate: "2026-04-29", days: 1, total: 250000, status: "cancelled", pickup: "Rumah" },
];

export const users = [
  { id: 1, name: "Budi Santoso", email: "budi@email.com", phone: "081234567890", joined: "2025-11-15", bookings: 3, status: "active", avatar: "BS" },
  { id: 2, name: "Siti Rahayu", email: "siti@email.com", phone: "082345678901", joined: "2025-12-01", bookings: 1, status: "active", avatar: "SR" },
  { id: 3, name: "Agus Wijaya", email: "agus@email.com", phone: "083456789012", joined: "2026-01-20", bookings: 2, status: "active", avatar: "AW" },
  { id: 4, name: "Dewi Putri", email: "dewi@email.com", phone: "084567890123", joined: "2026-02-14", bookings: 1, status: "active", avatar: "DP" },
  { id: 5, name: "Rendi Kurniawan", email: "rendi@email.com", phone: "085678901234", joined: "2026-03-05", bookings: 1, status: "active", avatar: "RK" },
  { id: 6, name: "Maya Sari", email: "maya@email.com", phone: "086789012345", joined: "2026-04-01", bookings: 1, status: "suspended", avatar: "MS" },
];

export const stats = {
  totalCars: 8,
  availableCars: 5,
  totalBookings: 7,
  activeBookings: 2,
  totalUsers: 6,
  monthlyRevenue: 4840000,
  revenueGrowth: 12.5,
  bookingGrowth: 8.3,
};

export const revenueData = [
  { month: "Nov", revenue: 2100000 },
  { month: "Dec", revenue: 3200000 },
  { month: "Jan", revenue: 2800000 },
  { month: "Feb", revenue: 3600000 },
  { month: "Mar", revenue: 4100000 },
  { month: "Apr", revenue: 4840000 },
];

export const currentUser = {
  id: 1,
  name: "Budi Santoso",
  email: "budi@email.com",
  phone: "081234567890",
  avatar: "BS",
};
