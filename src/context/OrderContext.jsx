import React, { createContext, useContext, useState, useEffect } from 'react';

const OrderContext = createContext();

// eslint-disable-next-line react-refresh/only-export-components
export const useOrder = () => useContext(OrderContext);

export const OrderProvider = ({ children }) => {
  const [cart, setCart] = useState([]);
  
  // Data Layanan Lengkap
  const [services, setServices] = useState([]);

  // Data Categories
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    const fetchServices = async () => {
      try {
        // Fetch services
        const servicesRes = await fetch('/api/services');
        const servicesData = await servicesRes.json();
        setServices(servicesData);

        // Fetch categories 
        const categoriesRes = await fetch('/api/services/categories');
        const categoriesData = await categoriesRes.json();
        setCategories(categoriesData);
      } catch (error) {
        console.error('Failed to fetch data:', error);
      }
    };
    fetchServices();
  }, []);

  const addToCart = (service) => {
    setCart((prevCart) => {
      const existing = prevCart.find((item) => item.id === service.id);
      if (existing) {
        return prevCart.map((item) =>
          item.id === service.id ? { ...item, qty: item.qty + 1 } : item
        );
      }
      return [...prevCart, { ...service, qty: 1 }];
    });
  };

  const removeFromCart = (id) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== id));
  };

  const updateQty = (id, delta) => {
    setCart((prevCart) =>
      prevCart.map((item) => {
        if (item.id === id) {
          const newQty = Math.max(1, item.qty + delta);
          return { ...item, qty: newQty };
        }
        return item;
      })
    );
  };

  const clearCart = () => setCart([]);

  const totalAmount = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  return (
    <OrderContext.Provider value={{ 
      services, 
      categories,
      cart, 
      addToCart, 
      removeFromCart, 
      updateQty, 
      clearCart,
      totalAmount 
    }}>
      {children}
    </OrderContext.Provider>
  );
};
