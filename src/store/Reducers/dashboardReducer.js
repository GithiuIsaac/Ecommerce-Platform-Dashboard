import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import api from "../../api/api";

export const get_admin_dashboard = createAsyncThunk(
  "dashboard/get-admin-dashboard",
  async (_, { rejectWithValue, fulfillWithValue }) => {
    try {
      const { data } = await api.get("/dashboard/admin/home", {
        withCredentials: true,
      });
      return fulfillWithValue(data);
    } catch (error) {
      return rejectWithValue(error.response.data);
    }
  }
);

export const get_seller_dashboard = createAsyncThunk(
  "dashboard/get-seller-dashboard",
  async (_, { rejectWithValue, fulfillWithValue }) => {
    try {
      const { data } = await api.get("/dashboard/seller/home", {
        withCredentials: true,
      });
      return fulfillWithValue(data);
    } catch (error) {
      return rejectWithValue(error.response.data);
    }
  }
);

export const dashboardReducer = createSlice({
  name: "dashboard",
  initialState: {
    successMessage: "",
    errorMessage: "",
    loader: false,
    totalSalesAmount: 0,
    totalProducts: 0,
    totalSellers: 0,
    totalOrders: 0,
    pendingOrders: 0,
    recentOrders: [],
    recentMessages: [],
  },
  reducers: {
    messageClear: (state, _) => {
      state.errorMessage = "";
      state.successMessage = "";
    },
  },
  extraReducers: (builder) => {
    builder
      //   .addCase(get_admin_dashboard.pending, (state, { payload }) => {
      //     state.loader = true;
      //   })
      //   .addCase(get_admin_dashboard.rejected, (state, { payload }) => {
      //     state.loader = false;
      //     state.errorMessage = payload.error;
      //   })
      .addCase(get_admin_dashboard.fulfilled, (state, { payload }) => {
        state.totalSalesAmount = payload.totalSalesAmount;
        state.totalProducts = payload.totalProducts;
        state.totalSellers = payload.totalSellers;
        state.totalOrders = payload.totalOrders;
        state.recentOrders = payload.recentOrders;
        state.recentMessages = payload.recentMessages;
      })
      .addCase(get_seller_dashboard.fulfilled, (state, { payload }) => {
        state.totalSalesAmount = payload.totalSalesAmount;
        state.totalProducts = payload.totalProducts;
        state.totalOrders = payload.totalOrders;
        state.pendingOrders = payload.pendingOrders;
        state.recentOrders = payload.recentOrders;
        state.recentMessages = payload.recentMessages;
      });
  },
});

export const { messageClear } = dashboardReducer.actions;

export default dashboardReducer.reducer;
