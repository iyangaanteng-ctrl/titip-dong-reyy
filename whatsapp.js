// Helper untuk membuat link WhatsApp order dengan pesan otomatis

const WA_NUMBER = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER;

export function formatRupiah(angka) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
  }).format(angka || 0);
}

// Order dari 1 produk (tombol "Beli via WhatsApp" di halaman detail)
export function buildProductWhatsappLink(product) {
  const pesan = `Halo Titip Rey, saya ingin memesan produk berikut:%0A%0A` +
    `*${product.name}*%0A` +
    `Harga: ${formatRupiah(product.price)}%0A%0A` +
    `Mohon info ketersediaan dan langkah selanjutnya. Terima kasih.`;
  return `https://wa.me/${WA_NUMBER}?text=${pesan}`;
}

// Order dari seluruh isi keranjang / checkout
export function buildOrderWhatsappLink({ orderId, customerName, items, total }) {
  const daftarItem = items
    .map((item) => `- ${item.name} x${item.qty} (${formatRupiah(item.price * item.qty)})`)
    .join("%0A");

  const pesan =
    `Halo Titip Rey, saya sudah checkout dengan detail berikut:%0A%0A` +
    `Nomor Order: *${orderId}*%0A` +
    `Nama: ${customerName}%0A%0A` +
    `Detail Pesanan:%0A${daftarItem}%0A%0A` +
    `Total: *${formatRupiah(total)}*%0A%0A` +
    `Bukti transfer sudah saya upload di sistem. Mohon diproses. Terima kasih.`;

  return `https://wa.me/${WA_NUMBER}?text=${pesan}`;
}
