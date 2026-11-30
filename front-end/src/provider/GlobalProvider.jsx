// import { createContext,useContext, useEffect, useState } from "react";
// import Axios from "../utils/Axios";
// import SummaryApi from "../components/Common/SummerCommon";
// import { useDispatch, useSelector } from "react-redux";
// import { handleAddItemCart } from "../store/cartProduct";
// import AxiosToastError from "../utils/AxiosToatsError";
// import toast from "react-hot-toast";
// import { pricewithDiscount } from "../utils/PriceWithDiscount";
// import { handleAddAddress } from "../store/addressSlice";
// import { setOrder } from "../store/orderSlice";

// export const GlobalContext = createContext(null)

// export const useGlobalContext = ()=> useContext(GlobalContext)


// const GlobalProvider = ({children})=>{
//     const daspatch = useDispatch()
//     const [totalPrice,setTotalPrice] = useState(0)
//     const [notDiscountTotalPrice,SetnotDiscountTotalPrice] = useState(0)
//   const [totalQty,setTotalQty] = useState(0) 
//   const cartItem = useSelector(state => state.cartItem.cart)
//   const user = useSelector(state => state?.user)

//     const fetchCartItem = async () =>{
//         try{
//         const response = await Axios({
//           ...SummaryApi.getCartItem
//         })

//         const { data : responseData } = response
//         if(responseData.success){
//           daspatch(handleAddItemCart(responseData.data))
//           // console.log(responseData)
//         }
//         }
//         catch(error){
//           // console.log(error)
//         }
//       } 

//       const updateCartItem = async (id,qty)=>{
//         try{
//          const response = await Axios({
//           ...SummaryApi.updateCartItemQty,
//           data: {
//             _id : id,
//             qty: qty
//           }
//          })
//          const { data : responseData } = response

//          if(responseData.success){
//           // toast.success(responseData.message)
//           fetchCartItem()
//           return responseData
//          }
//         }
//         catch(error){
//           AxiosToastError(error)
//           return error
//         }
//       }

//      const deleteCartItem = async (cartId)=>{
//       try{
//       const response = await Axios({
//         ...SummaryApi.deleteCartItem,
//         data : {
//           _id : cartId
//         }
//       })
//       const {data : responseData} = response

//       if(responseData.success){
//            toast.success(responseData.message)
//            fetchCartItem()
//       }
//       }
//       catch(error){
//        AxiosToastError(error)
//       }
//      }





//      useEffect(()=>{
//   const qty = cartItem.reduce((preve,curr)=>{
//       return preve + curr.quantity
//   },0)
//   setTotalQty(qty)
//   const tPrice = cartItem.reduce((preve,curr)=>{
//     const priceAfterDiscount = pricewithDiscount(curr?.productId?.price,
//       curr?.productId?.discount)


//     return preve + (priceAfterDiscount * curr.quantity)
//   },0)
//   setTotalPrice(tPrice)


//   const notDiscountPrice = cartItem.reduce((preve,curr)=>{   
//     return preve + (curr?.productId?.price * curr.quantity)
//   },0)
//   SetnotDiscountTotalPrice(notDiscountPrice)
//  },[cartItem])




//  const handlelogoutOut = ()=>{
//   // localStorage.clear()
//   daspatch(handleAddItemCart([]))
//  }

//  const fetchAddress = async()=>{
//   try{
//     const response = await Axios({
//       ...SummaryApi.getAddress
//     })
//     const {data: responseData} = response
//     if(responseData.success){
//         daspatch(handleAddAddress(responseData.data))
//     }
//   }
//   catch(error){
//  AxiosToastError(error)
//   }
//  }

//  const fetchOrder = async ()=>{
//   try {
//     const response = await Axios({
//       ...SummaryApi.getOrderItems,

//     })
//     const { data: responseData } = response
//     if(responseData.success){
//       daspatch(setOrder(responseData.data))
//     }
//   } catch (error) {
//     // console.log(error)
//   }
//  }


// //  useEffect(()=>{
// //   fetchCartItem()
// //   handlelogoutOut()
// //   fetchAddress()

// //   },[user])



// useEffect(() => {
//   const token = localStorage.getItem("accesstoken");

//   if (token) {
//     fetchCartItem();
//     fetchAddress();
//     fetchOrder()

//   } else {
//     // console.warn("User not logged in, skipping cart and address fetch.");
//   }

//   handlelogoutOut(); // هذه الدالة قد لا تكون ضرورية هنا
// }, [user]);


// return(
//     <GlobalContext.Provider value={{
//         fetchCartItem,
//         updateCartItem,
//         deleteCartItem,
//         fetchAddress,

//         totalPrice,
//         totalQty,
//         notDiscountTotalPrice,
//         fetchOrder
//     }}>
//         {children}
//     </GlobalContext.Provider>
// )
// }


// export default GlobalProvider






import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

import Axios from "../utils/Axios";
import SummaryApi from "../components/Common/SummerCommon";
import { useDispatch, useSelector } from "react-redux";

import { handleAddItemCart } from "../store/cartProduct";
import AxiosToastError from "../utils/AxiosToatsError";
import toast from "react-hot-toast";

import { pricewithDiscount } from "../utils/PriceWithDiscount";
import { handleAddAddress } from "../store/addressSlice";
import { setOrder } from "../store/orderSlice";

export const GlobalContext = createContext(null);

export const useGlobalContext = () => useContext(GlobalContext);

const GlobalProvider = ({ children }) => {
  const dispatch = useDispatch();

  const [totalPrice, setTotalPrice] = useState(0);
  const [notDiscountTotalPrice, setNotDiscountTotalPrice] = useState(0);
  const [totalQty, setTotalQty] = useState(0);

  const cartItem = useSelector((state) => state.cartItem.cart);
  const user = useSelector((state) => state?.user);

  // Fetch Cart Items
  const fetchCartItem = async () => {
    try {
      const response = await Axios({
        ...SummaryApi.getCartItem,
      });

      const { data: responseData } = response;

      if (responseData.success) {
        dispatch(handleAddItemCart(responseData.data || []));
      }
    } catch (error) {
      console.error("Fetch cart error:", error);
    }
  };

  // Update Cart Item Quantity
  const updateCartItem = async (id, qty) => {
    try {
      const response = await Axios({
        ...SummaryApi.updateCartItemQty,
        data: {
          _id: id,
          qty,
        },
      });

      const { data: responseData } = response;

      if (responseData.success) {
        await fetchCartItem();
        return responseData;
      }

      return responseData;
    } catch (error) {
      AxiosToastError(error);
      return error;
    }
  };

  // Delete Cart Item
  const deleteCartItem = async (cartId) => {
    try {
      const response = await Axios({
        ...SummaryApi.deleteCartItem,
        data: {
          _id: cartId,
        },
      });

      const { data: responseData } = response;

      if (responseData.success) {
        toast.success(responseData.message);
        await fetchCartItem();
        return responseData;
      }

      return responseData;
    } catch (error) {
      AxiosToastError(error);
    }
  };

  // Calculate Cart Totals
  useEffect(() => {
    const qty = cartItem.reduce((prev, curr) => {
      return prev + (Number(curr.quantity) || 0);
    }, 0);

    setTotalQty(qty);

    const tPrice = cartItem.reduce((prev, curr) => {
      const price = Number(curr?.productId?.price) || 0;
      const discount = Number(curr?.productId?.discount) || 0;

      const priceAfterDiscount = pricewithDiscount(price, discount);

      return prev + priceAfterDiscount * (Number(curr.quantity) || 0);
    }, 0);

    setTotalPrice(tPrice);

    const notDiscountPrice = cartItem.reduce((prev, curr) => {
      const price = Number(curr?.productId?.price) || 0;

      return prev + price * (Number(curr.quantity) || 0);
    }, 0);

    setNotDiscountTotalPrice(notDiscountPrice);
  }, [cartItem]);

  // Fetch Address
  const fetchAddress = async () => {
    try {
      const response = await Axios({
        ...SummaryApi.getAddress,
      });

      const { data: responseData } = response;

      if (responseData.success) {
        dispatch(handleAddAddress(responseData.data || []));
      }
    } catch (error) {
      AxiosToastError(error);
    }
  };

  // Fetch Orders
  const fetchOrder = async () => {
    try {
      const response = await Axios({
        ...SummaryApi.getOrderItems,
      });

      const { data: responseData } = response;

      if (responseData.success) {
        dispatch(setOrder(responseData.data || []));
      }
    } catch (error) {
      console.error("Fetch orders error:", error);
    }
  };

  // Fetch User Data When Logged In
  useEffect(() => {
    const token = localStorage.getItem("accesstoken");

    if (token) {
      fetchCartItem();
      fetchAddress();
      fetchOrder();
    } else {
      // Clear cart only when the user is logged out
      dispatch(handleAddItemCart([]));
    }
  }, [user, dispatch]);

  return (
    <GlobalContext.Provider
      value={{
        fetchCartItem,
        updateCartItem,
        deleteCartItem,
        fetchAddress,
        totalPrice,
        totalQty,
        notDiscountTotalPrice,
        fetchOrder,
      }}
    >
      {children}
    </GlobalContext.Provider>
  );
};

export default GlobalProvider;
