# React Integrasi API

Repository ini berisi tugas Modul Integrasi API ReactJS.

## Daftar Tugas

1. Praktikum 1 - Mengambil Data dari API Publik GET
2. Praktikum 2 - Mengirim Data ke Backend POST
3. Tugas Mandiri - Mini Dashboard API

---

## Praktikum 1 - GET API

Folder: `praktikum-1-get-api`

Pada praktikum ini aplikasi mengambil data user dari JSONPlaceholder API menggunakan method GET.

Endpoint:

https://jsonplaceholder.typicode.com/users

Fitur:
- Mengambil data user dari API
- Menampilkan data ke UI
- Loading state
- Error handling
- Search user

---

## Praktikum 2 - POST API

Folder: `praktikum-2-post-api`

Pada praktikum ini aplikasi mengirim data baru ke backend menggunakan method POST.

Endpoint:

https://jsonplaceholder.typicode.com/users

Fitur:
- Form tambah data
- Mengirim data menggunakan method POST
- Menampilkan pesan sukses atau error

---

## Tugas Mandiri - Mini Dashboard API

Folder: `tugas-mandiri-dashboard`

Pada tugas mandiri ini aplikasi dibuat dalam bentuk mini dashboard React menggunakan Rick and Morty API.

Endpoint yang digunakan:

1. https://rickandmortyapi.com/api/character
2. https://rickandmortyapi.com/api/location

Fitur:
- Mengambil data dari 2 endpoint berbeda
- Menampilkan data dalam bentuk card/grid
- Memiliki fitur search
- Memiliki fitur filter
- Loading state
- Error handling
- Responsif
- Menggunakan CSS

---

## Cara Menjalankan Project

Masuk ke folder project yang ingin dijalankan.

Contoh menjalankan tugas mandiri:

```bash
cd tugas-mandiri-dashboard
npm install
npm run dev