"use client";

import { createContext, useContext, useEffect, useState, type PropsWithChildren } from "react";

type WishlistContextValue = {
  items: string[];
  toggleWishlist: (productId: string) => void;
  isWishlisted: (productId: string) => boolean;
};

const WishlistContext = createContext<WishlistContextValue | null>(null);
const STORAGE_KEY = "velora-wishlist";

export function WishlistProvider({ children }: PropsWithChildren) {
  const [items, setItems] = useState<string[]>([]);

  useEffect(() => {
    const savedItems = window.localStorage.getItem(STORAGE_KEY);

    if (savedItems) {
      setItems(JSON.parse(savedItems));
    }
  }, []);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }, [items]);

  function toggleWishlist(productId: string) {
    setItems((currentItems) =>
      currentItems.includes(productId)
        ? currentItems.filter((item) => item !== productId)
        : [...currentItems, productId],
    );
  }

  function isWishlisted(productId: string) {
    return items.includes(productId);
  }

  return (
    <WishlistContext.Provider value={{ items, toggleWishlist, isWishlisted }}>
      {children}
    </WishlistContext.Provider>
  );
}

export function useWishlist() {
  const context = useContext(WishlistContext);

  if (!context) {
    throw new Error("useWishlist must be used inside WishlistProvider");
  }

  return context;
}
