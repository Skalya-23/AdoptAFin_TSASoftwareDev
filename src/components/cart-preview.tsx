/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { motion } from "framer-motion";
import { X, Plus, Minus, AlertTriangle, Trash2, CreditCard, ArrowRight, Sparkles } from "lucide-react";
import { useCart } from "@/lib/CartContext";
import { useState, useEffect } from "react";
import Image from "next/image";
import * as AlertDialog from "@radix-ui/react-alert-dialog";
import { usePathname } from "next/navigation";
import { CheckoutPage } from "./CheckoutComponent";
import Link from "next/link";

export const EggIcon = ({ rarity }: { rarity: 'common' | 'rare' | 'epic' | 'legendary' }) => {
  const getRarityColor = (rarity: string) => {
    switch (rarity) {
      case "common":
        return "from-gray-600 to-gray-700";
      case "rare":
        return "from-blue-600 to-blue-700";
      case "epic":
        return "from-purple-600 to-purple-700";
      case "legendary":
        return "from-orange-600 to-orange-700";
      default:
        return "from-gray-600 to-gray-700";
    }
  };

  return (
    <div className="w-12 h-12 flex items-center justify-center relative">
      <div
        className={`
          w-8 h-10 bg-gradient-to-b ${getRarityColor(rarity)}
          shadow-md relative overflow-visible
          ${rarity === "legendary" ? "animate-pulse" : ""}
        `}
        style={{
          borderRadius: '50% 50% 50% 50% / 60% 60% 40% 40%'
        }}
      >
        {/* Egg pattern */}
        <div 
          className="absolute inset-0.5 bg-gradient-to-b from-white/20 to-transparent" 
          style={{
            borderRadius: '50% 50% 50% 50% / 60% 60% 40% 40%'
          }}
        />
        <div className="absolute top-1.5 left-1.5 w-1.5 h-1.5 rounded-full bg-white/30" />
        <div className="absolute top-3 right-2 w-1 h-1 rounded-full bg-white/20" />
        
        {/* Legendary sparkles */}
        {rarity === "legendary" && (
          <>
            <Sparkles className="absolute -top-1 -right-1 w-3 h-3 text-orange-300 animate-pulse z-10" />
            <Sparkles className="absolute top-1 right-1 w-2 h-2 text-yellow-300 animate-pulse animation-delay-300 z-10" />
          </>
        )}
      </div>
    </div>
  );
};

export const CartPreview = ({ onClose }: { onClose: () => void }) => {
  const { items, updateQuantity, removeFromCart, clearCart } = useCart();
  const [itemToRemove, setItemToRemove] = useState<string | null>(null);
  const [showCheckout, setShowCheckout] = useState(false);
  const cartItems = items;
  const pathname = usePathname();

  useEffect(() => {
    console.log("Cart items:", cartItems);
  }, [cartItems]);

  useEffect(() => {
    const originalStyle = window.getComputedStyle(document.body).overflow;
    
    document.body.style.overflow = 'hidden';
    
    return () => {
      document.body.style.overflow = originalStyle;
    };
  }, []);

  const cartTotal = cartItems.reduce((total, cartItem) => {
    return total + (cartItem.price || 0) * cartItem.quantity;
  }, 0);

  const handleQuantityChange = (id: string, newQuantity: number) => {
    if (newQuantity === 0) {
      setItemToRemove(id);
    } else {
      updateQuantity(id, newQuantity);
    }
  };

  const handleConfirmRemove = () => {
    if (itemToRemove) {
      removeFromCart(itemToRemove);
      setItemToRemove(null);
    }
  };

  const handleCheckoutComplete = (formData: { name: string; email: string }) => {
    setShowCheckout(false);
    clearCart();
    onClose();
    console.log("Checkout complete:", formData);
  };

  if (pathname.startsWith("/adopt/checkout")) return null;

  if (showCheckout) {
    return (
      <CheckoutPage
        items={cartItems}
        onBack={() => setShowCheckout(false)}
        onComplete={handleCheckoutComplete}
      />
    );
  }

  return (
    <>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50"
        onClick={onClose}
      />

      <motion.div
        initial={{ opacity: 0, x: 300 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: 300 }}
        className="fixed right-0 top-0 h-full w-full max-w-md bg-slate-900 border-l border-slate-700/50 animate-slide-in-right z-50"
      >
        <div className="flex justify-between items-center p-6 border-b border-slate-700/50">
          <h2 className="text-xl font-bold text-white font-love-ya">Your Cart</h2>
          <button
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-white transition-colors duration-200"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-4 max-h-96">
          {cartItems.length === 0 ? (
            <div className="text-center py-12">
              <div className="text-6xl mb-4 opacity-50">🛒</div>
              <p className="text-slate-400">Your cart is empty</p>
            </div>
          ) : (
            cartItems.map((item) => (
              <div
                key={item.id}
                className="flex items-center space-x-4 bg-slate-800/50 rounded-xl p-4 border border-slate-700/50"
              >
                {item.rarity ? (
                  <EggIcon rarity={item.rarity} />
                ) : (
                  <div className="w-12 h-12 rounded-full overflow-hidden relative">
                    <Image src={item.image} alt={item.name} fill className="object-cover rounded-full" />
                  </div>
                )}
                <div className="flex-1">
                  <h4 className="text-white font-medium">{item.name}</h4>
                  <p className="text-sm text-slate-400">
                    ${item.price} each
                  </p>
                </div>
                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => handleQuantityChange(item.id, item.quantity - 1)}
                    className="w-8 h-8 bg-slate-700 rounded-full flex items-center justify-center text-slate-300 hover:bg-slate-600 transition-colors duration-200"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="text-white font-medium w-8 text-center">
                    {item.quantity}
                  </span>
                  <button
                    onClick={() => handleQuantityChange(item.id, item.quantity + 1)}
                    className="w-8 h-8 bg-slate-700 rounded-full flex items-center justify-center text-slate-300 hover:bg-slate-600 transition-colors duration-200"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
                <button
                  onClick={() => setItemToRemove(item.id)}
                  className="text-slate-400 hover:text-coral-400 transition-colors duration-200"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))
          )}
        </div>

        {cartItems.length > 0 && (
          <div className="border-t border-slate-700/50 p-6 space-y-4">
            <div className="flex items-center justify-between text-xl font-bold text-white">
              <span>Total</span>
              <span>${cartTotal.toFixed(2)}</span>
            </div>

            <Link
              href="/adopt/checkout"
              className="w-full flex items-center justify-center space-x-2 py-4 bg-gradient-to-r from-teal-500 to-blue-600 text-white font-semibold rounded-full hover:scale-105 transition-all duration-200 hover:shadow-lg"
            >
              <CreditCard className="w-5 h-5" />
              <span onClick={onClose}>Proceed to Checkout</span>
              <ArrowRight className="w-5 h-5" />
            </Link>

          </div>
        )}
      </motion.div>

      <AlertDialog.Root
        open={!!itemToRemove}
        onOpenChange={() => setItemToRemove(null)}
      >
        <AlertDialog.Portal>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.2 }}
          >
            <AlertDialog.Overlay className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[60]" />
            <AlertDialog.Content
              className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2
                max-w-md w-[90vw] bg-slate-900 rounded-2xl p-6 z-[60]
                border border-slate-700/50"
            >
              <div className="flex items-center gap-3 text-red-400 mb-4">
                <AlertTriangle className="w-6 h-6" />
                <AlertDialog.Title className="text-lg font-medium font-love-ya">
                  Remove Item
                </AlertDialog.Title>
              </div>
              <AlertDialog.Description className="text-slate-400 mb-6">
                Are you sure you want to remove this item from your cart?
              </AlertDialog.Description>
              <div className="flex justify-end gap-3">
                <AlertDialog.Cancel asChild>
                  <button
                    className="px-4 py-2 bg-slate-700 text-white rounded-lg
                      hover:bg-slate-600 transition-colors"
                  >
                    Cancel
                  </button>
                </AlertDialog.Cancel>
                <AlertDialog.Action asChild>
                  <button
                    onClick={handleConfirmRemove}
                    className="px-4 py-2 bg-red-500 text-white rounded-lg
                      hover:bg-red-600 transition-colors"
                  >
                    Remove
                  </button>
                </AlertDialog.Action>
              </div>
            </AlertDialog.Content>
          </motion.div>
        </AlertDialog.Portal>
      </AlertDialog.Root>
    </>
  );
};
