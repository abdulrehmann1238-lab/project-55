"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { Product, mockProducts } from "../data/mockData";

export interface CartItem {
  product: Product;
  quantity: number;
  selectedColor?: string;
  selectedSize?: string;
}

export interface Order {
  id: string;
  date: string;
  items: CartItem[];
  subtotal: number;
  total: number;
  discount: number;
  shipping: number;
  giftWrapping: boolean;
  status: "Processing" | "Dispatched" | "Out for Delivery" | "Delivered";
  trackingNumber: string;
  address: {
    fullName: string;
    street: string;
    city: string;
    postalCode: string;
    country: string;
  };
}

export interface UserProfile {
  name: string;
  email: string;
  points: number;
  orders: Order[];
  addresses: {
    id: string;
    label: string;
    fullName: string;
    street: string;
    city: string;
    postalCode: string;
    country: string;
    isDefault: boolean;
  }[];
}

interface AppContextType {
  cart: CartItem[];
  wishlist: string[];
  compareList: Product[];
  cartOpen: boolean;
  setCartOpen: (open: boolean) => void;
  searchOpen: boolean;
  setSearchOpen: (open: boolean) => void;
  user: UserProfile | null;
  setUser: (user: UserProfile | null) => void;
  addToCart: (product: Product, quantity?: number, color?: string, size?: string) => void;
  removeFromCart: (productId: string, color?: string, size?: string) => void;
  updateCartQuantity: (productId: string, quantity: number, color?: string, size?: string) => void;
  clearCart: () => void;
  toggleWishlist: (productId: string) => void;
  toggleCompare: (product: Product) => void;
  isProductInWishlist: (productId: string) => boolean;
  isProductInCompare: (productId: string) => boolean;
  couponApplied: string | null;
  applyCoupon: (code: string) => boolean;
  removeCoupon: () => void;
  giftWrapping: boolean;
  setGiftWrapping: (wrap: boolean) => void;
  giftMessage: string;
  setGiftMessage: (msg: string) => void;
  activeOrder: Order | null;
  setActiveOrder: (order: Order | null) => void;
  addOrder: (order: Omit<Order, "id" | "date" | "status" | "trackingNumber">) => Order;
  recentlyViewed: string[];
  addRecentlyViewed: (productId: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [compareList, setCompareList] = useState<Product[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [couponApplied, setCouponApplied] = useState<string | null>(null);
  const [giftWrapping, setGiftWrapping] = useState(false);
  const [giftMessage, setGiftMessage] = useState("");
  const [activeOrder, setActiveOrder] = useState<Order | null>(null);
  const [recentlyViewed, setRecentlyViewed] = useState<string[]>([]);

  // Set up default user profile with fake metrics
  const [user, setUser] = useState<UserProfile | null>({
    name: "Sophie Bennett",
    email: "sophie.b@pomyfamily.com",
    points: 1250,
    addresses: [
      {
        id: "addr-1",
        label: "Home (Default)",
        fullName: "Sophie Bennett",
        street: "Bredgade 24, Flat 3B",
        city: "Copenhagen",
        postalCode: "1260",
        country: "Denmark",
        isDefault: true,
      },
      {
        id: "addr-2",
        label: "Grandparents",
        fullName: "Arthur Bennett",
        street: "Lindenweg 14",
        city: "Berlin",
        postalCode: "10115",
        country: "Germany",
        isDefault: false,
      }
    ],
    orders: [
      {
        id: "POMY-9481",
        date: "May 10, 2026",
        items: [
          {
            product: mockProducts[0], // Wooden blocks
            quantity: 1,
            selectedColor: "Sage",
            selectedSize: "Standard (16 Pcs)"
          }
        ],
        subtotal: 39,
        total: 44,
        discount: 0,
        shipping: 5,
        giftWrapping: false,
        status: "Delivered",
        trackingNumber: "TRK-981249A",
        address: {
          fullName: "Sophie Bennett",
          street: "Bredgade 24, Flat 3B",
          city: "Copenhagen",
          postalCode: "1260",
          country: "Denmark"
        }
      }
    ]
  });

  // Load cart/wishlist from local storage if window is defined
  useEffect(() => {
    if (typeof window !== "undefined") {
      const storedCart = localStorage.getItem("pomy_cart");
      if (storedCart) setCart(JSON.parse(storedCart));
      const storedWishlist = localStorage.getItem("pomy_wishlist");
      if (storedWishlist) setWishlist(JSON.parse(storedWishlist));
      const storedRecent = localStorage.getItem("pomy_recently_viewed");
      if (storedRecent) setRecentlyViewed(JSON.parse(storedRecent));
    }
  }, []);

  // Save changes to local storage
  const saveCart = (newCart: CartItem[]) => {
    setCart(newCart);
    localStorage.setItem("pomy_cart", JSON.stringify(newCart));
  };

  const saveWishlist = (newWishlist: string[]) => {
    setWishlist(newWishlist);
    localStorage.setItem("pomy_wishlist", JSON.stringify(newWishlist));
  };

  const addToCart = (product: Product, quantity = 1, color?: string, size?: string) => {
    const existingIndex = cart.findIndex(
      (item) =>
        item.product.id === product.id &&
        item.selectedColor === color &&
        item.selectedSize === size
    );

    if (existingIndex > -1) {
      const newCart = [...cart];
      newCart[existingIndex].quantity += quantity;
      saveCart(newCart);
    } else {
      saveCart([...cart, { product, quantity, selectedColor: color, selectedSize: size }]);
    }
    // Auto open cart for confirmation
    setCartOpen(true);
  };

  const removeFromCart = (productId: string, color?: string, size?: string) => {
    const newCart = cart.filter(
      (item) =>
        !(
          item.product.id === productId &&
          item.selectedColor === color &&
          item.selectedSize === size
        )
    );
    saveCart(newCart);
  };

  const updateCartQuantity = (productId: string, quantity: number, color?: string, size?: string) => {
    if (quantity <= 0) {
      removeFromCart(productId, color, size);
      return;
    }
    const newCart = cart.map((item) => {
      if (
        item.product.id === productId &&
        item.selectedColor === color &&
        item.selectedSize === size
      ) {
        return { ...item, quantity };
      }
      return item;
    });
    saveCart(newCart);
  };

  const clearCart = () => {
    saveCart([]);
    setCouponApplied(null);
    setGiftWrapping(false);
    setGiftMessage("");
  };

  const toggleWishlist = (productId: string) => {
    let newWishlist: string[];
    if (wishlist.includes(productId)) {
      newWishlist = wishlist.filter((id) => id !== productId);
    } else {
      newWishlist = [...wishlist, productId];
    }
    saveWishlist(newWishlist);
  };

  const isProductInWishlist = (productId: string) => wishlist.includes(productId);

  const toggleCompare = (product: Product) => {
    const exists = compareList.find((item) => item.id === product.id);
    if (exists) {
      setCompareList(compareList.filter((item) => item.id !== product.id));
    } else {
      if (compareList.length >= 3) {
        // Swap last one or reject
        setCompareList([...compareList.slice(1), product]);
      } else {
        setCompareList([...compareList, product]);
      }
    }
  };

  const isProductInCompare = (productId: string) =>
    compareList.some((item) => item.id === productId);

  const applyCoupon = (code: string) => {
    const uppercaseCode = code.toUpperCase();
    if (uppercaseCode === "POMY10" || uppercaseCode === "POMYSTARS" || uppercaseCode === "WELCOME") {
      setCouponApplied(uppercaseCode);
      return true;
    }
    return false;
  };

  const removeCoupon = () => {
    setCouponApplied(null);
  };

  const addOrder = (orderData: Omit<Order, "id" | "date" | "status" | "trackingNumber">) => {
    const orderId = `POMY-${Math.floor(1000 + Math.random() * 9000)}`;
    const trackingNumber = `TRK-${Math.floor(1000000 + Math.random() * 9000000)}A`;
    const today = new Date();
    const formattedDate = today.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });

    const newOrder: Order = {
      ...orderData,
      id: orderId,
      date: formattedDate,
      status: "Processing",
      trackingNumber,
    };

    if (user) {
      // Award loyalty points: 10 points per dollar spent
      const earnedPoints = Math.round(orderData.total * 10);
      const updatedUser: UserProfile = {
        ...user,
        points: user.points + earnedPoints,
        orders: [newOrder, ...user.orders],
      };
      setUser(updatedUser);
    }

    setActiveOrder(newOrder);
    return newOrder;
  };

  const addRecentlyViewed = (productId: string) => {
    let nextRecent = [productId, ...recentlyViewed.filter((id) => id !== productId)];
    if (nextRecent.length > 5) nextRecent = nextRecent.slice(0, 5);
    setRecentlyViewed(nextRecent);
    localStorage.setItem("pomy_recently_viewed", JSON.stringify(nextRecent));
  };

  return (
    <AppContext.Provider
      value={{
        cart,
        wishlist,
        compareList,
        cartOpen,
        setCartOpen,
        searchOpen,
        setSearchOpen,
        user,
        setUser,
        addToCart,
        removeFromCart,
        updateCartQuantity,
        clearCart,
        toggleWishlist,
        toggleCompare,
        isProductInWishlist,
        isProductInCompare,
        couponApplied,
        applyCoupon,
        removeCoupon,
        giftWrapping,
        setGiftWrapping,
        giftMessage,
        setGiftMessage,
        activeOrder,
        setActiveOrder,
        addOrder,
        recentlyViewed,
        addRecentlyViewed,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error("useApp must be used within an AppProvider");
  return context;
};
