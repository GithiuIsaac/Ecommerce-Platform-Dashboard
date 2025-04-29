import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import api from "../../api/api";

// Retrieve seller payment details
export const get_seller_payment_details = createAsyncThunk(
  "payment/get-seller-payment-details",
  async (sellerId, { rejectWithValue, fulfillWithValue }) => {
    try {
      const { data } = await api.get(
        `/payment/seller-payment-details/${sellerId}`,
        {
          withCredentials: true,
        }
      );
      return fulfillWithValue(data);
    } catch (error) {
      // console.log(error.response.data);
      return rejectWithValue(error.response.data);
    }
  }
);

export const submit_payment_request = createAsyncThunk(
  "payment/submit-payment-request",
  async (info, { rejectWithValue, fulfillWithValue }) => {
    try {
      const { data } = await api.post("/payment/payment-request", info, {
        withCredentials: true,
      });
      return fulfillWithValue(data);
    } catch (error) {
      // console.log(error.response.data);
      return rejectWithValue(error.response.data);
    }
  }
);

// Admin
// Get all the pending payment requests
export const get_payment_requests = createAsyncThunk(
  "payment/get-payment-requests",
  async (_, { rejectWithValue, fulfillWithValue }) => {
    try {
      const { data } = await api.get("/payment/payment-requests", {
        withCredentials: true,
      });
      return fulfillWithValue(data);
    } catch (error) {
      // console.log(error.response.data);
      return rejectWithValue(error.response.data);
    }
  }
);

export const confirm_payment_request = createAsyncThunk(
  "payment/confirm-payment-request",
  async (paymentId, { rejectWithValue, fulfillWithValue }) => {
    try {
      const { data } = await api.post(
        "/payment/confirm-request",
        { paymentId },
        {
          withCredentials: true,
        }
      );
      return fulfillWithValue(data);
    } catch (error) {
      // console.log(error.response.data);
      return rejectWithValue(error.response.data);
    }
  }
);

export const paymentReducer = createSlice({
  name: "payment",
  initialState: {
    successMessage: "",
    errorMessage: "",
    loader: false,
    pendingWithdrawals: [],
    successfulWithdrawals: [],
    totalSalesAmount: 0,
    withdrawnAmount: 0,
    pendingAmount: 0,
    availableAmount: 0,
  },
  reducers: {
    messageClear: (state, _) => {
      state.errorMessage = "";
      state.successMessage = "";
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(get_seller_payment_details.fulfilled, (state, { payload }) => {
        // Store the backend response data in the payment state store
        state.totalSalesAmount = payload.totalSalesAmount;
        state.pendingAmount = payload.pendingAmount;
        state.withdrawnAmount = payload.withdrawnAmount;
        state.availableAmount = payload.availableAmount;
        state.pendingWithdrawals = payload.pendingWithdrawals;
        state.successfulWithdrawals = payload.successfulWithdrawals;
      })
      .addCase(submit_payment_request.pending, (state, { payload }) => {
        state.loader = true;
      })
      .addCase(submit_payment_request.rejected, (state, { payload }) => {
        state.loader = false;
        state.errorMessage = payload.error;
      })
      .addCase(submit_payment_request.fulfilled, (state, { payload }) => {
        state.loader = false;
        state.successMessage = payload.message;
        state.pendingWithdrawals = [
          ...state.pendingWithdrawals,
          payload.paymentRequest,
        ];
        state.availableAmount =
          state.availableAmount - payload.paymentRequest.amount;
        state.pendingAmount =
          state.pendingAmount + payload.paymentRequest.amount;
      })
      .addCase(get_payment_requests.fulfilled, (state, { payload }) => {
        state.pendingWithdrawals = payload.paymentRequests;
      })
      .addCase(confirm_payment_request.pending, (state, { payload }) => {
        state.loader = true;
      })
      .addCase(confirm_payment_request.rejected, (state, { payload }) => {
        state.loader = false;
        state.errorMessage = payload.error;
      })
      .addCase(confirm_payment_request.fulfilled, (state, { payload }) => {
        // Filter the pendingWithdrawals data to return all the values except that which matches the payment request Id that has been confirmed
        const updatedPendingWithdrawals = state.pendingWithdrawals.filter(
          (request) => request._id !== payload.paymentRequest._id
        );
        state.pendingWithdrawals = updatedPendingWithdrawals;
        state.loader = false;
        state.successMessage = payload.message;
      });
  },
});

export const { messageClear } = paymentReducer.actions;

export default paymentReducer.reducer;
