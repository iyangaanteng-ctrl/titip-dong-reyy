import Link from "next/link";
import Image from "next/image";
import { formatRupiah } from "@/lib/whatsapp";

export default function ProductCard({ product }) {
  return (
    <Link
      href={`/produk/${product.id}`}
      className="card overflow-hidden group hover:border-primary transition-colors"
    >
      <div className="relative aspect-square bg-dark-light">
        {product.image ? (
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-300"
            sizes="(max-width: 768px) 50vw, 25vw"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-gray-600 text-sm">
            Tidak ada gambar
          </div>
        )}
        {product.stock <= 0 && (
          <span className="absolute top-2 left-2 bg-red-600 text-white text-xs px-2 py-1 rounded">
            Stok habis
          </span>
        )}
      </div>
      <div className="p-3">
        <h3 className="text-gray-100 font-medium text-sm line-clamp-2 min-h-[2.5rem]">
          {product.name}
        </h3>
        <p className="text-primary-light font-bold mt-1">{formatRupiah(product.price)}</p>
      </div>
    </Link>
  );
}
