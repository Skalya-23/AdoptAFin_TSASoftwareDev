"use client";

import { useState } from "react";
import { EggShop } from "./EggShop";
import { CartItem, Egg } from "@/lib/types";
import { useCart } from "@/lib/CartContext";
import { CartNotification } from "../CartNotification";

export const EggShopWrapper = () => {
  const { addToCart } = useCart();
  const [notifOpen, setNotifOpen] = useState(false);
  const [notifItem, setNotifItem] = useState<Egg | null>(null);
  const [notifType, setNotifType] = useState<"egg" | null>(null);

  const handleAddToCart = (item: {
    type: "egg";
    item: Egg;
    quantity: number;
  }) => {
    for (let i = 0; i < item.quantity; i++) {
      addToCart({
        id: item.item.id,
        name: item.item.name,
        type: "egg",
        price: item.item.price,
        image: item.item.image,
        rarity: item.item.rarity,
        quantity: 1,
      });
    }

    // Show the notification
    setNotifItem(item.item);
    setNotifType("egg");
    setNotifOpen(true);
  };

  // const handleHatchEgg = (egg: Egg) => {
  //   console.log("Hatching egg:", egg);
  // };

  return (
    <>
      <EggShop
        onAddToCart={handleAddToCart}
        // onHatchEgg={handleHatchEgg}
      />
      <CartNotification
        show={notifOpen}
        item={notifItem}
        type={notifType}
        onClose={() => setNotifOpen(false)}
      />
    </>
  );
};
