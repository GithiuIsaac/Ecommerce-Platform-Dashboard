import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import api from "../../api/api";

export const add_category = createAsyncThunk(
  "category/add-category",
  async ({ category_name, image }, { rejectWithValue, fulfillWithValue }) => {
    try {
      const formData = new FormData();
      formData.append("category_name", category_name);
      formData.append("image", image);
      const { data } = await api.post("/add-category", formData, {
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

export const categoryReducer = createSlice({
  name: "category",
  initialState: {
    successMessage: "",
    errorMessage: "",
    loader: false,
    categories: [],
  },
  reducers: {
    messageClear: (state, _) => {
      state.errorMessage = "";
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(add_category.pending, (state, { payload }) => {
        state.loader = true;
      })
      .addCase(add_category.rejected, (state, { payload }) => {
        state.loader = false;
        state.errorMessage = payload.error;
      });
    // .addCase(add_category.fulfilled, (state, { payload }) => {
    //   state.loader = false;
    //   state.successMessage = payload.message;
    //   state.token = payload.token;
    //   state.role = returnRole(payload.token);
    // })
  },
});

export const { messageClear } = categoryReducer.actions;

export default categoryReducer.reducer;
