import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-dark-border bg-dark-light mt-16">
      <div className="max-w-6xl mx-auto px-4 py-10 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div>
          <h3 className="text-white font-bold text-lg mb-2">
            Titip<span className="text-primary-light">Rey</span>
          </h3>
          <p className="text-gray-400 text-sm">
            Belanja mudah, aman, dan terpercaya. Pembayaran transfer bank dengan
            konfirmasi cepat via WhatsApp.
          </p>
        </div>
        <div>
          <h4 className="text-white font-semibold mb-3">Tautan</h4>
          <ul className="space-y-2 text-sm text-gray-400">
            <li><Link href="/" className="hover:text-primary-light">Home</Link></li>
            <li><Link href="/katalog" className="hover:text-primary-light">Katalog Produk</Link></li>
            <li><Link href="/admin/login" className="hover:text-primary-light">Login Admin</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="text-white font-semibold mb-3">Kontak</h4>
          <p className="text-gray-400 text-sm">
            Hubungi kami melalui WhatsApp untuk pertanyaan seputar produk dan pesanan.
          </p>
        </div>
      </div>
      <div className="text-center text-gray-500 text-xs py-4 border-t border-dark-border">
        © {new Date().getFullYear()} Titip Rey. All rights reserved.
      </div>
    </footer>
  );
}
