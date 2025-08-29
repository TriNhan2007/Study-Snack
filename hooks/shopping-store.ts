import createContextHook from '@nkzw/create-context-hook';
import { useState, useCallback } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useEffect } from 'react';
import { CartItem, AdditionalPayment, FoodItem, ShoppingState } from '@/types/shopping';

const CART_STORAGE_KEY = 'shopping_cart';
const PAYMENTS_STORAGE_KEY = 'additional_payments';

export const [ShoppingProvider, useShopping] = createContextHook((): ShoppingState => {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [additionalPayments, setAdditionalPayments] = useState<AdditionalPayment[]>([]);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [cartData, paymentsData] = await Promise.all([
        AsyncStorage.getItem(CART_STORAGE_KEY),
        AsyncStorage.getItem(PAYMENTS_STORAGE_KEY)
      ]);
      
      if (cartData) {
        setCartItems(JSON.parse(cartData));
      }
      if (paymentsData) {
        setAdditionalPayments(JSON.parse(paymentsData));
      }
    } catch (error) {
      console.error('Error loading shopping data:', error);
    }
  };

  const saveCartItems = async (items: CartItem[]) => {
    try {
      await AsyncStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
    } catch (error) {
      console.error('Error saving cart items:', error);
    }
  };

  const savePayments = async (payments: AdditionalPayment[]) => {
    try {
      await AsyncStorage.setItem(PAYMENTS_STORAGE_KEY, JSON.stringify(payments));
    } catch (error) {
      console.error('Error saving payments:', error);
    }
  };

  const addToCart = useCallback((item: FoodItem, buyerName: string, buyerType: 'student' | 'teacher', notes?: string) => {
    const cartItem: CartItem = {
      ...item,
      quantity: 1,
      buyerName,
      buyerType,
      notes,
      id: `${item.id}_${Date.now()}_${Math.random()}`
    };

    const newCartItems = [...cartItems, cartItem];
    setCartItems(newCartItems);
    saveCartItems(newCartItems);
  }, [cartItems]);

  const updateCartItem = useCallback((id: string, updates: Partial<CartItem>) => {
    const newCartItems = cartItems.map(item => 
      item.id === id ? { ...item, ...updates } : item
    );
    setCartItems(newCartItems);
    saveCartItems(newCartItems);
  }, [cartItems]);

  const removeFromCart = useCallback((id: string) => {
    const newCartItems = cartItems.filter(item => item.id !== id);
    setCartItems(newCartItems);
    saveCartItems(newCartItems);
  }, [cartItems]);

  const addAdditionalPayment = useCallback((payment: Omit<AdditionalPayment, 'id'>) => {
    const newPayment: AdditionalPayment = {
      ...payment,
      id: `payment_${Date.now()}_${Math.random()}`
    };
    const newPayments = [...additionalPayments, newPayment];
    setAdditionalPayments(newPayments);
    savePayments(newPayments);
  }, [additionalPayments]);

  const removeAdditionalPayment = useCallback((id: string) => {
    const newPayments = additionalPayments.filter(payment => payment.id !== id);
    setAdditionalPayments(newPayments);
    savePayments(newPayments);
  }, [additionalPayments]);

  const getTotalAmount = useCallback(() => {
    const cartTotal = cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);
    const paymentsTotal = additionalPayments.reduce((total, payment) => total + payment.amount, 0);
    return cartTotal + paymentsTotal;
  }, [cartItems, additionalPayments]);

  const getTotalItems = useCallback(() => {
    return cartItems.reduce((total, item) => total + item.quantity, 0);
  }, [cartItems]);

  return {
    cartItems,
    additionalPayments,
    addToCart,
    updateCartItem,
    removeFromCart,
    addAdditionalPayment,
    removeAdditionalPayment,
    getTotalAmount,
    getTotalItems
  };
});