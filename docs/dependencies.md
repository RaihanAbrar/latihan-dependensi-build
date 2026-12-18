
# Dokumentasi Dependencies

## Studi Kasus 1: Isolasi Dependensi

### Deskripsi
Studi kasus ini bertujuan membuktikan bahwa dua service
dalam satu project dapat menggunakan versi major library
yang berbeda tanpa mengalami konflik dependensi.

Library yang digunakan adalah UUID.

### Service A
- Nama: service-a
- Library: uuid
- Versi: 3.4.0
- Docker Image: service-a:1.0.0
- Docker Base Image: node:20-alpine

### Service B
- Nama: service-b
- Library: uuid
- Versi: 9.0.1
- Docker Image: service-b:1.0.0
- Docker Base Image: node:20-alpine

### Hasil Pengujian

| Service | Library | Versi | Status |
|---|---|---|---|
| Service A | uuid | 3.4.0 | Berhasil |
| Service B | uuid | 9.0.1 | Berhasil |

### Analisis

Kedua service menggunakan library yang sama,
tetapi dengan versi major yang berbeda.

Setiap service mempunyai package.json dan
package-lock.json masing-masing sehingga
dependensi dikelola secara terpisah.

Dockerfile pada setiap service digunakan untuk
membangun image dengan lingkungan dan dependensi
masing-masing.

Dengan demikian, penggunaan UUID versi 3.4.0
pada Service A tidak mengganggu penggunaan
UUID versi 9.0.1 pada Service B.

### Kesimpulan

Docker membantu mengisolasi lingkungan aplikasi.
Dua service dapat menggunakan versi library yang
berbeda tanpa harus menyamakan seluruh dependensi
dalam satu lingkungan.
