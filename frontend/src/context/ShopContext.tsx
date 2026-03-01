"use client";
import React, { createContext, useContext, useState, useEffect } from "react";

export type ShopItem = {
    id: string | number;
    name: string;
    price: number;
    image: string;
    category: string;
    color?: string;
};

type ShopContextType = {
    cartItems: ShopItem[];
    wishlistItems: ShopItem[];
    addToCart: (item: ShopItem) => void;
    removeFromCart: (index: number) => void; // Using index for duplicates
    addToWishlist: (item: ShopItem) => void;
    removeFromWishlist: (index: number) => void;
    cartTotal: number;
};

const ShopContext = createContext<ShopContextType | undefined>(undefined);

export function ShopProvider({ children }: { children: React.ReactNode }) {
    const [cartItems, setCartItems] = useState<ShopItem[]>([]);
    const [wishlistItems, setWishlistItems] = useState<ShopItem[]>([]);
    const [isLoaded, setIsLoaded] = useState(false);

    useEffect(() => {
        const timer = setTimeout(() => {
            // Load from local storage if exists
            const savedCart = localStorage.getItem("porsche_cart");
            if (savedCart) setCartItems(JSON.parse(savedCart));

            const savedWishlist = localStorage.getItem("porsche_wishlist");
            if (savedWishlist) setWishlistItems(JSON.parse(savedWishlist));

            setIsLoaded(true);
        }, 0);
        return () => clearTimeout(timer);
    }, []);

    useEffect(() => {
        if (isLoaded) {
            localStorage.setItem("porsche_cart", JSON.stringify(cartItems));
        }
    }, [cartItems, isLoaded]);

    useEffect(() => {
        if (isLoaded) {
            localStorage.setItem("porsche_wishlist", JSON.stringify(wishlistItems));
        }
    }, [wishlistItems, isLoaded]);

    const addToCart = (item: ShopItem) => {
        setCartItems(prev => [...prev, item]);
    };

    const removeFromCart = (index: number) => {
        setCartItems(prev => {
            const newArray = [...prev];
            newArray.splice(index, 1);
            return newArray;
        });
    };

    const addToWishlist = (item: ShopItem) => {
        // Prevent exact duplicates in wishlist if preferred, but simple approach is fine
        if (!wishlistItems.find(i => i.id === item.id)) {
            setWishlistItems(prev => [...prev, item]);
        }
    };

    const removeFromWishlist = (index: number) => {
        setWishlistItems(prev => {
            const newArray = [...prev];
            newArray.splice(index, 1);
            return newArray;
        });
    };

    const cartTotal = cartItems.reduce((acc, curr) => acc + curr.price, 0);

    return (
        <ShopContext.Provider value={{ cartItems, wishlistItems, addToCart, removeFromCart, addToWishlist, removeFromWishlist, cartTotal }}>
            {children}
        </ShopContext.Provider>
    );
}

export const useShop = () => {
    const context = useContext(ShopContext);
    if (context === undefined) {
        throw new Error("useShop must be used within a ShopProvider");
    }
    return context;
};
