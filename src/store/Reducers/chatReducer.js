import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import api from "../../api/api";

export const get_customers = createAsyncThunk(
  "chat/get-customers",
  async (sellerId, { rejectWithValue, fulfillWithValue }) => {
    try {
      const { data } = await api.get(`/chat/seller/get-customers/${sellerId}`, {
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

export const chatReducer = createSlice({
  name: "chat",
  initialState: {
    successMessage: "",
    errorMessage: "",
    loader: false,
    linkedCustomers: [],
    messages: [],
    sellerAdminMessages: [],
    activeCustomers: [],
    activeSellers: [],
    activeAdmin: "",
    currentCustomer: {},
    currentSeller: {},
    sellers: [],
    customers: [],
  },
  reducers: {
    messageClear: (state, _) => {
      state.errorMessage = "";
      state.successMessage = "";
    },
  },
  extraReducers: (builder) => {
    builder;
    // .addCase(admin_login.fulfilled, (state, { payload }) => {
    //   state.loader = false;
    //   state.messages = payload.messages;
    //   state.linkedCustomers = payload.linkedCustomers;
    //   state.currentCustomer = payload.currentCustomer;
    // })
  },
});

export const { messageClear } = chatReducer.actions;

export default chatReducer.reducer;
