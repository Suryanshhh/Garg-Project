'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import axios from 'axios';

export interface CartItem {
  productId: string;
  variantId?: string;
  quantity: number;
  priceAtTime: number;
  product: {
    _id: string;
    name: string;
    images: string[];
    slug: string;
    unit: string;
    price: number;
    discountPrice?: number;
  };
  variant?: {
    _id: string;
    variantName: string;
    unit: string;
    price: number;
    discountPrice?: number;
    stock: number;
  };
}

export interface Address {
  fullName: string;
  phone: string;
  flatHouseNo: string;
  streetArea: string;
  landmark?: string;
  city: string;
  state: string;
  pincode: string;
  latitude?: number;
  longitude?: number;
  isDefault: boolean;
}

export interface Coupon {
  code: string;
  discountType: 'flat' | 'percentage';
  discountValue: number;
  minimumOrderValue: number;
  maximumDiscount?: number;
}

interface CartContextType {
  cartItems: CartItem[];
  cartCount: number;
  cartSubtotal: number;
  cartTotal: number;
  handlingFee: number;
  deliveryCharge: number;
  isServiceable: boolean;
  coupon: Coupon | null;
  couponDiscount: number;
  checkoutAddress: Address | null;
  user: any | null;
  loading: boolean;
  addToCart: (product: any, variant?: any, qty?: number) => void;
  removeFromCart: (productId: string, variantId?: string) => void;
  updateQuantity: (productId: string, variantId: string | undefined, quantity: number) => void;
  clearCart: () => void;
  applyCouponCode: (code: string) => Promise<{ success: boolean; message: string }>;
  removeCouponCode: () => void;
  setCheckoutAddress: (address: Address | null) => void;
  calculateFees: (address: Address) => Promise<{ charge: number; isServiceable: boolean }>;
  refreshUser: () => Promise<void>;
  logoutUser: () => Promise<void>;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [coupon, setCoupon] = useState<Coupon | null>(null);
  const [deliveryCharge, setDeliveryCharge] = useState<number>(0);
  const [isServiceable, setIsServiceable] = useState<boolean>(true);
  const [handlingFee, setHandlingFee] = useState<number>(5); // default placeholder
  const [checkoutAddress, setCheckoutAddressState] = useState<Address | null>(null);
  const [user, setUser] = useState<any | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  // 1. Fetch current user session on mount
  const refreshUser = async () => {
    try {
      const response = await axios.get('/api/auth/me');
      if (response.data?.success && response.data?.user) {
        setUser(response.data.user);
        // Set default address if it exists
        const defaultAddr = response.data.user.addresses?.find((addr: any) => addr.isDefault);
        if (defaultAddr) {
          setCheckoutAddressState(defaultAddr);
        }
      } else {
        setUser(null);
      }
    } catch (error) {
      setUser(null);
    }
  };

  const logoutUser = async () => {
    try {
      await axios.post('/api/auth/logout'); // if logout api exists, or we just clear client state
      setUser(null);
      setCheckoutAddressState(null);
      // document.cookie token clear
      document.cookie = 'token=; Max-Age=0; path=/';
      window.location.href = '/login';
    } catch (e) {
      setUser(null);
      setCheckoutAddressState(null);
    }
  };

  // Load cart on initial mount
  useEffect(() => {
    const initCartAndUser = async () => {
      await refreshUser();
      
      // Load local cart
      const storedCart = localStorage.getItem('garg_cart');
      if (storedCart) {
        try {
          setCartItems(JSON.parse(storedCart));
        } catch (e) {
          console.error('Failed to parse cart items', e);
        }
      }
      setLoading(false);
    };

    initCartAndUser();
  }, []);

  // Save cart to localstorage whenever it changes
  useEffect(() => {
    if (!loading) {
      localStorage.setItem('garg_cart', JSON.stringify(cartItems));
      // Optional: if logged in, sync with API (can trigger async request without blocking)
      if (user) {
        axios.post('/api/cart', { items: cartItems }).catch((err) => {
          console.warn('Failed to sync cart to database:', err);
        });
      }
    }
  }, [cartItems, user, loading]);

  // Derived Values
  const cartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);
  
  const cartSubtotal = cartItems.reduce((acc, item) => {
    const itemPrice = item.variant 
      ? (item.variant.discountPrice ?? item.variant.price) 
      : (item.product.discountPrice ?? item.product.price);
    return acc + (itemPrice * item.quantity);
  }, 0);

  // Calculate Coupon Discount
  const couponDiscount = React.useMemo(() => {
    if (!coupon || cartSubtotal < coupon.minimumOrderValue) return 0;
    
    if (coupon.discountType === 'flat') {
      const discount = coupon.discountValue;
      return Math.min(discount, cartSubtotal);
    } else {
      const discount = Math.round(cartSubtotal * (coupon.discountValue / 100));
      return coupon.maximumDiscount 
        ? Math.min(discount, coupon.maximumDiscount) 
        : discount;
    }
  }, [coupon, cartSubtotal]);

  const cartTotal = Math.max(0, cartSubtotal - couponDiscount + deliveryCharge + handlingFee);

  // Cart Operations
  const addToCart = (product: any, variant?: any, qty = 1) => {
    setCartItems((prevItems) => {
      const variantId = variant?._id;
      const existingItemIndex = prevItems.findIndex(
        (item) => item.productId === product._id && item.variantId === variantId
      );

      const price = variant 
        ? (variant.discountPrice ?? variant.price) 
        : (product.discountPrice ?? product.price);

      if (existingItemIndex > -1) {
        const newItems = [...prevItems];
        newItems[existingItemIndex].quantity += qty;
        return newItems;
      } else {
        const newItem: CartItem = {
          productId: product._id,
          variantId,
          quantity: qty,
          priceAtTime: price,
          product: {
            _id: product._id,
            name: product.name,
            images: product.images,
            slug: product.slug,
            unit: product.unit,
            price: product.price,
            discountPrice: product.discountPrice,
          },
          variant: variant ? {
            _id: variant._id,
            variantName: variant.variantName,
            unit: variant.unit,
            price: variant.price,
            discountPrice: variant.discountPrice,
            stock: variant.stock ?? 10
          } : undefined
        };
        return [...prevItems, newItem];
      }
    });
  };

  const removeFromCart = (productId: string, variantId?: string) => {
    setCartItems((prevItems) => 
      prevItems.filter((item) => !(item.productId === productId && item.variantId === variantId))
    );
  };

  const updateQuantity = (productId: string, variantId: string | undefined, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId, variantId);
      return;
    }

    setCartItems((prevItems) => {
      const index = prevItems.findIndex(
        (item) => item.productId === productId && item.variantId === variantId
      );
      if (index > -1) {
        const newItems = [...prevItems];
        newItems[index].quantity = quantity;
        return newItems;
      }
      return prevItems;
    });
  };

  const clearCart = () => {
    setCartItems([]);
    setCoupon(null);
  };

  // Coupons
  const applyCouponCode = async (code: string) => {
    try {
      const response = await axios.post('/api/coupons/validate', {
        code,
        orderValue: cartSubtotal
      });

      if (response.data?.success) {
        setCoupon(response.data.coupon);
        return { success: true, message: 'Coupon applied successfully!' };
      } else {
        return { success: false, message: response.data?.error || 'Invalid coupon' };
      }
    } catch (error: any) {
      return { 
        success: false, 
        message: error.response?.data?.error || 'Error validating coupon' 
      };
    }
  };

  const removeCouponCode = () => {
    setCoupon(null);
  };

  // Address and Delivery
  const setCheckoutAddress = (address: Address | null) => {
    setCheckoutAddressState(address);
    if (address) {
      calculateFees(address);
    } else {
      setDeliveryCharge(0);
      setIsServiceable(true);
    }
  };

  const calculateFees = async (address: Address) => {
    try {
      const response = await axios.post('/api/delivery/calculate', {
        address
      });
      if (response.data?.success) {
        setDeliveryCharge(response.data.deliveryCharge);
        setIsServiceable(response.data.isServiceable);
        setHandlingFee(response.data.handlingFee ?? 5);
        return { charge: response.data.deliveryCharge, isServiceable: response.data.isServiceable };
      } else {
        setIsServiceable(false);
        setDeliveryCharge(0);
        return { charge: 0, isServiceable: false };
      }
    } catch (error) {
      console.error('Error calculating delivery fees:', error);
      setIsServiceable(false);
      setDeliveryCharge(0);
      return { charge: 0, isServiceable: false };
    }
  };

  return (
    <CartContext.Provider
      value={{
        cartItems,
        cartCount,
        cartSubtotal,
        cartTotal,
        handlingFee,
        deliveryCharge,
        isServiceable,
        coupon,
        couponDiscount,
        checkoutAddress,
        user,
        loading,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        applyCouponCode,
        removeCouponCode,
        setCheckoutAddress,
        calculateFees,
        refreshUser,
        logoutUser,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};
