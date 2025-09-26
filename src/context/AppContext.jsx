import React, { createContext, useEffect, useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom'; 
import { dummyProducts } from '../assets/data';
import { useUser } from '@clerk/clerk-react'; 
import { toast } from 'react-hot-toast';

const AppContext = createContext();

export const AppContextProvider = ({ children }) => {
  const [products, setProducts] = useState([]);
  const[searchQuery,setSearchQuery]=useState("")
  const [cartItems,setCartItems]=useState({})
  const [method,setMethod]=useState("COD")
  const currency = import.meta.env.VITE_CURRENCY
  const delivery_charges = 10
  const navigate = useNavigate()
  //clerk
  const {user}=useUser()

  const fetchProducts = () => {
    setProducts(dummyProducts);
  };
  //add products to cart
  const addToCart = (itemId,size) => {
    if(!size)return toast.error("Please select a size first")
      let cartData=structuredClone(cartItems)
    cartData[itemId]=cartData[itemId]||{}
    cartData[itemId][size]=(cartData[itemId][size]||0)+1
    setCartItems(cartData)
  }
  // get cart count
  const getCartCount = () => {
    let count = 0
    for(const itemId in cartItems){
      for(const size in cartItems[itemId]){
        count+=cartItems[itemId][size]
      }
    }
    return count
  }
  //update Cart Quantity
  const updateQuantity = (itemId,size,quantity) => {
    let cartData=structuredClone(cartItems)
    cartData[itemId][size]=quantity
    setCartItems(cartData)
  }

  //get cart amount
  const getCartAmount=()=>{
    let total=0
    for(const itemId in cartItems){
    const product=products.find((p)=>p._id === itemId)
    if(!product)continue
    for(const size in cartItems[itemId]){
      total+=product.price[size]*cartItems[itemId][size]
    }
    }
    return total;
  }
  useEffect(() => {
    fetchProducts();
  }, []);

  const value = {
    user,
    products,
    fetchProducts,
    currency,
    navigate,
    delivery_charges,
    searchQuery,
    setSearchQuery,
    cartItems,
    addToCart,
    getCartCount,
    updateQuantity,
    getCartAmount,
    method,
    setMethod
  };

  return (
    <AppContext.Provider value={value}>{children}</AppContext.Provider>
  );
};

export const useAppContext = () => useContext(AppContext)
