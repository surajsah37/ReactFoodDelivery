import { createContext, useState, useEffect } from "react";
import { food_list } from "../../assets/assets";

export const StoreContext = createContext(null);

const StoreContextProvider = (props) => {
  const [cartItem, setCartItem] = useState({});  // ✅ consistent naming (capital I)

  const addToCart = (itemId) => {
    if (!cartItem[itemId]) {
      setCartItem((prev) => ({ ...prev, [itemId]: 1 }));
    } else {
      setCartItem((prev) => ({ ...prev, [itemId]: prev[itemId] + 1 }));
    }
  };

  const removeFromCart = (itemId) => {
    setCartItem((prev) => ({ ...prev, [itemId]: prev[itemId] - 1 })); // ❌ logic same as tumne diya hai
  };

 const getTotalcartAmount=()=>{
  let totalAmount=0;
  for(const item in cartItem){
    if(cartItem[item]>0){

   
    let itemInfo=food_list.find((product)=>product._id===item)
    totalAmount+=itemInfo.price*cartItem[item];
     }
  }
  return totalAmount;
 }



  const contextValue = {
    food_list,
    cartItem,
    setCartItem,
    addToCart,
    removeFromCart,
    getTotalcartAmount
  };

  return (
    <StoreContext.Provider value={contextValue}>
      {props.children}
    </StoreContext.Provider>
  );
};

export default StoreContextProvider;
