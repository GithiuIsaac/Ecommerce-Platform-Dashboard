import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import api from "../../api/api";

export const get_seller_requests = createAsyncThunk(
  "seller/get-seller-requests",
  async (
    { perPage, page, searchValue },
    { rejectWithValue, fulfillWithValue }
  ) => {
    try {
      const { data } = await api.get(
        `/get-seller-requests?page=${page}&&searchValue=${searchValue}&&perPage=${perPage}`,
        {
          withCredentials: true,
        }
      );
      console.log(data);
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
      console.log(data);
      return fulfillWithValue(data);
    } catch (error) {
      // console.log(error.response.data);
      return rejectWithValue(error.response.data);
    }
  }
);

// export const update_seller_request = createAsyncThunk(
//   "seller/update-seller-request",
//   async (seller, { rejectWithValue, fulfillWithValue }) => {
//     try {
//       const { data } = await api.post("/update-seller-request", seller, {
//         withCredentials: true,
//       });
//       console.log(data);
//       return fulfillWithValue(data);
//     } catch (error) {
//       // console.log(error.response.data);
//       return rejectWithValue(error.response.data);
//     }
//   }
// );

export const sellerReducer = createSlice({
  name: "seller",
  initialState: {
    successMessage: "",
    errorMessage: "",
    loader: false,
    sellers: [],
    seller: "",
    totalSellers: 0,
  },
  reducers: {
    messageClear: (state, _) => {
      state.errorMessage = "";
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(get_seller_requests.fulfilled, (state, { payload }) => {
        // Store the totalSellers and sellers values in the seller state store
        state.totalSellers = payload.totalSellers;
        state.sellers = payload.sellers;
      })
      .addCase(get_seller.fulfilled, (state, { payload }) => {
        // Store the seller details in the seller state store
        state.seller = payload.seller;
      });
  },
});

export const { messageClear } = sellerReducer.actions;

export default sellerReducer.reducer;
