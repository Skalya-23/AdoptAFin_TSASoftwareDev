"use client";

import { CheckoutPage } from "@/components/CheckoutComponent";
import { useCart } from "@/lib/CartContext";

export default function Checkout() {
  const { items, clearCart } = useCart();

    if (items.length === 0) {
        return <p className="text-center text-slate-400 mt-12">Your cart is empty!</p>;
    }

  const handleComplete = (formData: { name: string; email: string }) => {
    console.log("Checkout complete!", formData);
    clearCart();
  };

  return (
    <CheckoutPage
      items={items.map(item => ({ ...item, item: item }))}
      onBack={() => window.history.back()}
      onComplete={handleComplete}
    />
  );
}
