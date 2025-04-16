import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import api from "../../api/api";

// The get_customers function retrieves all the customers associated with a particular seller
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

// The get_customer_messages function retrieves all the messages from a particular customer, for this seller.
export const get_customer_messages = createAsyncThunk(
  "chat/get-customer-messages",
  async (customerId, { rejectWithValue, fulfillWithValue }) => {
    try {
      const { data } = await api.get(
        `/chat/seller/get-customer-messages/${customerId}`,
        {
          withCredentials: true,
        }
      );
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
    currentCustomer: null,
    currentSeller: {},
    sellers: [],
    // customers: [],
  },
  reducers: {
    messageClear: (state, _) => {
      state.errorMessage = "";
      state.successMessage = "";
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(get_customers.fulfilled, (state, { payload }) => {
        // state.loader = false;
        // state.messages = payload.messages;
        state.linkedCustomers = payload.linkedCustomers;
        // state.customers = payload.customers;
      })
      .addCase(get_customer_messages.fulfilled, (state, { payload }) => {
        state.messages = payload.messages;
        state.currentCustomer = payload.currentCustomer;
      });
  },
});

export const { messageClear } = chatReducer.actions;

export default chatReducer.reducer;
