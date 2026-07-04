"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";
import { db, storage } from "@/lib/firebase";
import { useCart } from "@/context/CartContext";
import { formatRupiah, buildOrderWhatsappLink } from "@/lib/whatsapp";

const BANK_NAME = process.env.NEXT_PUBLIC_BANK_NAME;
const BANK_ACCOUNT_NUMBER = process.env.NEXT_PUBLIC_BANK_ACCOUNT_NUMBER;
const BANK_ACCOUNT_NAME = process.env.NEXT_PUBLIC_BANK_ACCOUNT_NAME;

export default function CheckoutPage() {
  const { items, totalPrice, clearCart } = useCart();
  const router = useRouter();

  const [form, setForm] = useState({ name: "", phone: "", address: "" });
  const [proofFile, setProofFile] = useState(null);
  const [proofPreview, setProofPreview] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleFile(e) {
    const file = e.target.files[0];
    if (file) {
      setProofFile(file);
      setProofPreview(URL.createObjectURL(file));
    }
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");

    if (!form.name || !form.phone || !form.address) {
      setError("Lengkapi semua data diri terlebih dahulu.");
      return;
    }
    if (!proofFile) {
      setError("Upload bukti transfer terlebih dahulu.");
      return;
    }
    if (items.length === 0) {
      setError("Keranjang masih kosong.");
      return;
    }

    setSubmitting(true);
    try {
      // 1. Upload bukti transfer ke Firebase Storage
      const fileRef = ref(storage, `bukti-transfer/${Date.now()}-${proofFile.name}`);
      await uploadBytes(fileRef, proofFile);
      const proofUrl = await getDownloadURL(fileRef);

      // 2. Simpan order ke Firestore
      const orderData = {
        customerName: form.name,
        customerPhone: form.phone,
        customerAddress: form.address,
        items,
        total: totalPrice,
        proofUrl,
        status: "menunggu_konfirmasi",
        createdAt: serverTimestamp(),
      };
      const docRef = await addDoc(collection(db, "orders"), orderData);

      // 3. Buka WhatsApp dengan ringkasan order
      const waLink = buildOrderWhatsappLink({
        orderId: docRef.id,
        customerName: form.name,
        items,
        total: totalPrice,
      });
      window.open(waLink, "_blank");

      clearCart();
      router.push("/");
    } catch (e) {
      console.error("Gagal membuat order:", e);
      setError("Terjadi kesalahan, silakan coba lagi.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-10 grid grid-cols-1 md:grid-cols-2 gap-10">
      {/* Form */}
      <form onSubmit={handleSubmit} className="space-y-5">
        <h1 className="section-title">Checkout</h1>

        <div>
          <label className="block text-sm text-gray-400 mb-1">Nama Lengkap</label>
          <input name="name" value={form.name} onChange={handleChange} className="input-field" />
        </div>
        <div>
          <label className="block text-sm text-gray-400 mb-1">Nomor WhatsApp</label>
          <input name="phone" value={form.phone} onChange={handleChange} className="input-field" placeholder="08xxxxxxxxxx" />
        </div>
        <div>
          <label className="block text-sm text-gray-400 mb-1">Alamat Pengiriman</label>
          <textarea name="address" value={form.address} onChange={handleChange} rows={3} className="input-field" />
        </div>

        {/* Info rekening */}
        <div className="card p-4 border-primary/40">
          <p className="text-sm text-gray-400 mb-2">Transfer ke rekening berikut:</p>
          <p className="text-white font-semibold">{BANK_NAME || "Bank"}</p>
          <p className="text-primary-light text-lg font-bold tracking-wide">
            {BANK_ACCOUNT_NUMBER || "-"}
          </p>
          <p className="text-gray-400 text-sm">a.n. {BANK_ACCOUNT_NAME || "-"}</p>
        </div>

        {/* Upload bukti transfer */}
        <div>
          <label className="block text-sm text-gray-400 mb-1">Upload Bukti Transfer</label>
          <input type="file" accept="image/*" onChange={handleFile} className="input-field" />
          {proofPreview && (
            <img src={proofPreview} alt="Preview bukti transfer" className="mt-3 rounded-lg max-h-48 border border-dark-border" />
          )}
        </div>

        {error && <p className="text-red-400 text-sm">{error}</p>}

        <button type="submit" disabled={submitting} className="btn-primary w-full">
          {submitting ? "Memproses..." : "Konfirmasi Pesanan & Kirim ke WhatsApp"}
        </button>
      </form>

      {/* Ringkasan order */}
      <div>
        <h2 className="text-lg font-semibold text-white mb-4">Ringkasan Pesanan</h2>
        <div className="card divide-y divide-dark-border">
          {items.map((item) => (
            <div key={item.id} className="flex justify-between p-4 text-sm">
              <span className="text-gray-300">{item.name} x{item.qty}</span>
              <span className="text-gray-100">{formatRupiah(item.price * item.qty)}</span>
            </div>
          ))}
          <div className="flex justify-between p-4 font-bold">
            <span className="text-white">Total</span>
            <span className="text-primary-light">{formatRupiah(totalPrice)}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
