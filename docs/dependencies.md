# Keputusan Dependensi

## Kebijakan
- Aplikasi memakai versi exact di package.json dan lockfile selalu di-commit.
- CI dan Docker memakai `npm ci`, bukan `npm install`.
- Versi Node dikunci lewat `.nvmrc` (20.11.1).
- `npm audit --audit-level=high` dijalankan di CI; Dependabot aktif mingguan.

## Studi Kasus 1 (isi sendiri)
- Konflik: ...
- Strategi yang dipilih: ...
- Alasan dan trade-off: ...
