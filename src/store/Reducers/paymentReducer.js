import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import api from "../../api/api";

export const get_seller_payment_details = createAsyncThunk(
  "seller/get-seller-payment-details",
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

// Get specific seller details
export const get_seller = createAsyncThunk(
  "seller/get-seller",
  async (sellerId, { rejectWithValue, fulfillWithValue }) => {
    try {
      const { data } = await api.get(`/get-seller/${sellerId}`, {
        withCredentials: true,
      });
      return fulfillWithValue(data);
    } catch (error) {
      // console.log(error.response.data);
      return rejectWithValue(error.response.data);
    }
  }
);

export const update_seller_status = createAsyncThunk(
  "seller/update-seller-status",
  async (sellerInfo, { rejectWithValue, fulfillWithValue }) => {
    try {
      const { data } = await api.post("/update-seller-status", sellerInfo, {
        withCredentials: true,
      });
      console.log(data);
      return fulfillWithValue(data);
    } catch (error) {
      // console.log(error.response.data);
      return rejectWithValue(error.response.data);
    }
  }
);

// Called from the admin dashboard sellers page
export const get_active_sellers = createAsyncThunk(
  "seller/get-active-sellers",
  async (
    { perPage, page, searchValue },
    { rejectWithValue, fulfillWithValue }
  ) => {
    try {
      const { data } = await api.get(
        `/get-active-sellers?page=${page}&&searchValue=${searchValue}&&perPage=${perPage}`,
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
    //
    totalWithdrawals: 0,
    totalPendingWithdrawals: 0,
    totalSuccessfulWithdrawals: 0,
    totalPendingWithdrawalsAmount: 0,
    totalSuccessfulWithdrawalsAmount: 0,
  },
  reducers: {
    messageClear: (state, _) => {
      state.errorMessage = "";
      state.successMessage = "";
    },
  },
  extraReducers: (builder) => {
    // builder
    //   .addCase(get_seller_requests.fulfilled, (state, { payload }) => {
    //     // Store the totalSellers and sellers values in the seller state store
    //     state.totalSellers = payload.totalSellers;
    //     state.sellers = payload.sellers;
    //   })
    //   .addCase(get_seller.fulfilled, (state, { payload }) => {
    //     // Store the seller details in the seller state store
    //     state.seller = payload.seller;
    //   })
    //   .addCase(update_seller_status.pending, (state, { payload }) => {
    //     state.loader = true;
    //   })
    //   .addCase(update_seller_status.rejected, (state, { payload }) => {
    //     state.loader = false;
    //     state.errorMessage = payload.error;
    //   })
    //   .addCase(update_seller_status.fulfilled, (state, { payload }) => {
    //     state.loader = false;
    //     // Store the success message in the seller state store
    //     state.successMessage = payload.message;
    //     // Store the seller details in the seller state store
    //     state.seller = payload.seller;
    //   })
    //   .addCase(get_active_sellers.fulfilled, (state, { payload }) => {
    //     // Store the totalSellers and sellers values in the seller state store
    //     state.totalSellers = payload.totalSellers;
    //     state.sellers = payload.sellers;
    //   })
    //   .addCase(get_inactive_sellers.fulfilled, (state, { payload }) => {
    //     // Store the totalSellers and sellers values in the seller state store
    //     state.totalSellers = payload.totalSellers;
    //     state.sellers = payload.sellers;
    //   })
    //   .addCase(enable_payment_account.pending, (state, { payload }) => {
    //     state.loader = true;
    //   })
    //   .addCase(enable_payment_account.rejected, (state, { payload }) => {
    //     state.loader = false;
    //     state.errorMessage = payload.error;
    //   })
    //   .addCase(enable_payment_account.fulfilled, (state, { payload }) => {
    //     state.loader = false;
    //     state.successMessage = payload.message;
    //   });
  },
});

export const { messageClear } = paymentReducer.actions;

export default paymentReducer.reducer;
