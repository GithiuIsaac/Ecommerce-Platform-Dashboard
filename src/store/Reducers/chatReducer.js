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

// The send_message function sends the message, seller and customer info to the backend.
export const send_message = createAsyncThunk(
  "chat/send-message",
  async (info, { rejectWithValue, fulfillWithValue }) => {
    try {
      const { data } = await api.post("/chat/seller/send-message", info, {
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

// Seller to Admin Chat Methods
// The get_sellers function retrieves all the sellers
export const get_sellers = createAsyncThunk(
  "chat/get-sellers",
  async (_, { rejectWithValue, fulfillWithValue }) => {
    try {
      const { data } = await api.get("/chat/admin/get-sellers", {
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

// The send_admin_message function sends the message & seller info to the backend.
// The sender here is either the admin or the seller
export const send_admin_message = createAsyncThunk(
  "chat/send-admin-message",
  async (info, { rejectWithValue, fulfillWithValue }) => {
    try {
      const { data } = await api.post("/chat/admin/send-message", info, {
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

// The get_admin_messages function retrieves all the messages for the admin for a particular seller.
export const get_admin_messages = createAsyncThunk(
  "chat/get-admin-messages",
  async (receiverId, { rejectWithValue, fulfillWithValue }) => {
    try {
      const { data } = await api.get(
        `/chat/admin/get-admin-messages/${receiverId}`,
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

// The get_seller_messages function retrieves all the messages from a particular seller for the admin.
export const get_seller_messages = createAsyncThunk(
  "chat/get-seller-messages",
  async (receiverId, { rejectWithValue, fulfillWithValue }) => {
    try {
      const { data } = await api.get("/chat/seller/get-seller-messages", {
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
    currentCustomer: null,
    currentSeller: null,
    sellers: [],
  },
  reducers: {
    messageClear: (state, _) => {
      state.errorMessage = "";
      state.successMessage = "";
    },
    updateMessage: (state, { payload }) => {
      state.messages = [...state.messages, payload];
    },
    updateAdminMessage: (state, { payload }) => {
      state.sellerAdminMessages = [...state.sellerAdminMessages, payload];
    },
    updateSellers: (state, { payload }) => {
      state.activeSellers = payload;
    },
    updateCustomers: (state, { payload }) => {
      state.activeCustomers = payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(get_customers.fulfilled, (state, { payload }) => {
        state.linkedCustomers = payload.linkedCustomers;
      })
      .addCase(get_customer_messages.fulfilled, (state, { payload }) => {
        state.messages = payload.messages;
        state.currentCustomer = payload.currentCustomer;
      })
      .addCase(send_message.fulfilled, (state, { payload }) => {
        let customers = state.linkedCustomers;
        // Update the customer chat position in real time
        let customerIndex = customers.findIndex(
          (customer) => customer.userId === payload.message.receiverId
        );
        while (customerIndex > 0) {
          let temp = customers[customerIndex];
          customers[customerIndex] = customers[customerIndex - 1];
          customers[customerIndex - 1] = temp;
          customerIndex--;
        }
        state.messages = [...state.messages, payload.message];
        state.linkedCustomers = customers;
        state.successMessage = "Message Sent!";
      })
      .addCase(get_sellers.fulfilled, (state, { payload }) => {
        state.sellers = payload.sellers;
      })
      .addCase(send_admin_message.fulfilled, (state, { payload }) => {
        state.sellerAdminMessages = [
          ...state.sellerAdminMessages,
          payload.message,
        ];
        state.successMessage = "Message Sent!";
      })
      .addCase(get_admin_messages.fulfilled, (state, { payload }) => {
        state.sellerAdminMessages = payload.sellerAdminMessages;
        state.currentSeller = payload.currentSeller;
      })
      .addCase(get_seller_messages.fulfilled, (state, { payload }) => {
        state.sellerAdminMessages = payload.sellerAdminMessages;
      });
  },
});

export const {
  messageClear,
  updateMessage,
  updateSellers,
  updateCustomers,
  updateAdminMessage,
} = chatReducer.actions;

export default chatReducer.reducer;
