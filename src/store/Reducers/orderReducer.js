import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import api from "../../api/api";

// Retrieve all orders for the admin dashboard.
// Admins can see all orders, while sellers can only see their orders.
export const get_admin_orders = createAsyncThunk(
  "order/get-admin-orders",
  async (
    { perPage, page, searchValue },
    { rejectWithValue, fulfillWithValue }
  ) => {
    try {
      const { data } = await api.get(
        `/dashboard/admin/get-orders?page=${page}&&searchValue=${searchValue}&&perPage=${perPage}`,
        {
          withCredentials: true,
        }
      );
      return fulfillWithValue(data);
    } catch (error) {
      return rejectWithValue(error.response.data);
    }
  }
);

export const add_product = createAsyncThunk(
  "order/add-product",
  async (product, { rejectWithValue, fulfillWithValue }) => {
    try {
      const { data } = await api.post("/add-product", product, {
        withCredentials: true,
      });
      // console.log(data);
      return fulfillWithValue(data);
    } catch (error) {
      // console.log(error.response.data);
      return rejectWithValue(error.response.data);
    }
  }
);

export const get_admin_order = createAsyncThunk(
  "order/get-admin-order",
  async (orderId, { rejectWithValue, fulfillWithValue }) => {
    try {
      const { data } = await api.get(`/dashboard/admin/get-order/${orderId}`, {
        withCredentials: true,
      });
      return fulfillWithValue(data);
    } catch (error) {
      // console.log(error.response.data);
      return rejectWithValue(error.response.data);
    }
  }
);

export const orderReducer = createSlice({
  name: "order",
  initialState: {
    successMessage: "",
    errorMessage: "",
    orders: [],
    currentOrder: {},
    totalOrders: 0,
  },
  reducers: {
    messageClear: (state, _) => {
      state.errorMessage = "";
      state.successMessage = "";
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(get_admin_orders.fulfilled, (state, { payload }) => {
        // Store the totalOrders and orders values in the order state store
        state.totalOrders = payload.totalOrders;
        state.orders = payload.orders;
      })
      .addCase(get_admin_order.fulfilled, (state, { payload }) => {
        // Store order data in the order state store
        state.currentOrder = payload.currentOrder;
      });
    //   .addCase(add_product.fulfilled, (state, { payload }) => {
    //     state.loader = false;
    //     state.successMessage = payload.message;
    //     // state.orders = [...state.orders, payload.order];
    //   })
  },
});

export const { messageClear } = orderReducer.actions;

export default orderReducer.reducer;
