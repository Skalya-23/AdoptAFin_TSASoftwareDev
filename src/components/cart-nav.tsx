"use client";

import { AnimatePresence } from "framer-motion";
import { CartPreview } from "./cart-preview";
import { useCart } from "@/lib/CartContext";
import { usePathname } from "next/navigation";

export default function CartNav() {
  const pathname = usePathname();
  const { showCart, setShowCart } = useCart();


    if (pathname.startsWith("/adopt/checkout")) {
    return null;
  }

  return (
    <AnimatePresence>
      <div suppressHydrationWarning>
        <AnimatePresence mode="wait">
          {showCart && (
            <CartPreview
              key="cart-preview"
              onClose={() => setShowCart(false)}
            />
          )}
        </AnimatePresence>
      </div>
    </AnimatePresence>
  );
}
