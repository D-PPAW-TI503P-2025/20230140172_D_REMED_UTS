# 📚 Library Management System with Geolocation

Sistem Manajemen Perpustakaan dengan fitur Geolocation menggunakan Node.js, Express.js, Sequelize ORM, dan MySQL.

## 🎯 Fitur Utama

- **Public Access**: Melihat daftar dan detail buku
- **Admin Mode**: CRUD (Create, Read, Update, Delete) buku
- **User Mode**: Meminjam buku dengan tracking geolocation
- **Custom Authentication**: Middleware berbasis header `x-user-role` dan `x-user-id`
- **Database Transaction**: Peminjaman buku dengan atomic operation
- **Geolocation Tracking**: Mencatat lokasi peminjaman (latitude & longitude)

## 🛠️ Technology Stack

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **Sequelize ORM** - Database ORM
- **MySQL** - Database
- **dotenv** - Environment configuration
- **CORS** - Cross-origin resource sharing

### Frontend
- **React** - UI library
- **Vite** - Build tool
- **Axios** - HTTP client
- **Geolocation API** - Browser location tracking


## 🚀 Instalasi

### 1. Prerequisites
- Node.js (v16 atau lebih baru)
- MySQL Server
- Git

### 2. Clone/Setup Project
```bash
cd "d:\SEMESTER 5\Pengembangan Aplikasi Web\remidiUCP"
```

### 3. Setup Backend

```bash
cd server
npm install
```

### 4. Konfigurasi Database

Edit file `.env`:
```env
DB_HOST=localhost
DB_PORT=3306
DB_NAME=library_management
DB_USER=root
DB_PASSWORD=

PORT=3000
NODE_ENV=development
```

### 5. Buat Database MySQL

```sql
CREATE DATABASE library_management;
```

### 6. Seed Data (Opsional)

```bash
npm run seed
```

Ini akan membuat 8 buku sample untuk testing.

### 7. Jalankan Backend Server

```bash
npm start
```

Server akan berjalan di `http://localhost:3000`

### 8. Setup Frontend (Terminal Baru)

```bash
cd ../react
npm install
npm run dev
```

Frontend akan berjalan di `http://localhost:5173`


## 📸 Screenshots

### API Endpoints Testing

#### GET All Books (Public)
![GET All Books](./server/ss/GET%20All%20Books%20(Public).png)

#### GET Book by ID (Public)
![GET Book by ID](./server/ss/GET%20Book%20by%20ID%20(Public).png)

#### POST Create Book (Admin)
![POST Create Book](./server/ss/POST%20Create%20Book%20(Admin).png)

#### PUT Update Book (Admin)
![PUT Update Book](./server/ss/PUT%20Update%20Book%20(Admin).png)

#### DELETE Book (Admin)
![DELETE Book](./server/ss/DELETE%20Book%20(Admin).png)

#### POST Borrow Book (User)
![POST Borrow Book](./server/ss/POST%20Borrow%20Book%20(User).png)

### Tampilan UI Aplikasi

#### Tampilan Public
![Tampilan UI Public](./server/ss/Tampilan%20UI%20publik.png)

#### Tampilan Admin
![Tampilan Admin 1](./server/ss/tampilan%20admin.png)
![Tampilan Admin 2](./server/ss/tampilan%20admin%20juga.png)

#### Tampilan User
![Tampilan User 1](./server/ss/tampilan%20user.png)
![Tampilan User 2](./server/ss/tampilan%20user%20juga.png)

### Database Schema

#### Tabel Books
![Database Books](./server/ss/database%20book.png)

#### Tabel BorrowLogs
![Database BorrowLogs](./server/ss/database%20borrow.png)


### Authentication Validation
- Header `x-user-role` dan `x-user-id` wajib untuk protected routes
- Role harus sesuai (admin untuk CRUD, user untuk borrow)

## 🎨 Frontend Features

### Role Switching
- Public: Hanya bisa melihat daftar buku
- Admin: Bisa menambah dan menghapus buku
- User: Bisa meminjam buku dengan geolocation

### Geolocation
- Otomatis mendeteksi lokasi browser
- Fallback ke lokasi Jakarta jika geolocation tidak tersedia
- Menampilkan koordinat saat ini

### Responsive Design
- Modern gradient design
- Card-based layout
- Smooth animations
- Mobile-friendly


## 👨‍💻 Author

**NIM**: 20230140172  
**Mata Kuliah**: Pengembangan Aplikasi Web  
**Tugas**: Remedial UTS


