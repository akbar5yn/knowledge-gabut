Persiapan dan Instalasi
Sebelum memulai, pastikan Anda sudah menginstal beberapa perangkat lunak berikut di komputer Anda:

Node.js: Lingkungan runtime JavaScript yang diperlukan untuk menjalankan skrip di luar browser. Anda bisa mengunduhnya di situs resmi Node.js. Instalasi Node.js akan secara otomatis menyertakan npm (Node Package Manager).

TypeScript: Bahasa pemrograman yang merupakan "superset" dari JavaScript. TypeScript menambahkan fitur-fitur seperti static typing yang membantu mencegah kesalahan.

Untuk menginstal TypeScript secara global di komputer Anda, buka terminal atau Command Prompt dan jalankan perintah berikut:

Bash

npm install -g typescript
Cara Menjalankan Proyek
Anda bisa menjalankan kode di proyek ini dengan dua cara, tergantung pada tujuannya.

1. Menjalankan Kode TypeScript (.ts)
   Kode dalam repositori ini ditulis dengan TypeScript. Anda perlu mengompilasinya terlebih dahulu menjadi JavaScript biasa.

Untuk mengompilasi sebuah file (misalnya, asyncAwait.ts), gunakan perintah tsc:

Bash

tsc asyncAwait.ts
Perintah ini akan menghasilkan file JavaScript baru, yaitu asyncAwait.js.
