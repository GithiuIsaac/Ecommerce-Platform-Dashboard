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
      // console.log(data);
      return fulfillWithValue(data);
    } catch (error) {
      // console.log(error.response.data);
      return rejectWithValue(error.response.data);
    }
  }
);

export const get_category = createAsyncThunk(
  "category/get-category",
  async (
    { perPage, page, searchValue },
    { rejectWithValue, fulfillWithValue }
  ) => {
    try {
      const { data } = await api.get(
        `/get-category?page=${page}&&searchValue=${searchValue}&&perPage=${perPage}`,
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

export const update_category = createAsyncThunk(
  "category/update-category",
  async (
    { categoryId, category_name, image },
    { rejectWithValue, fulfillWithValue }
  ) => {
    try {
      const formData = new FormData();
      formData.append("category_name", category_name);
      if (image) {
        formData.append("image", image);
      }
      const { data } = await api.put(
        `/update-category/${categoryId}`,
        formData,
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

export const delete_category = createAsyncThunk(
  "category/delete-category",
  async (categoryId, { rejectWithValue }) => {
    try {
      const response = await api.delete(`/delete-category/${categoryId}`);
      return response;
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
    totalCategories: 0,
  },
  reducers: {
    messageClear: (state, _) => {
      state.errorMessage = "";
      state.successMessage = "";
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
      })
      .addCase(add_category.fulfilled, (state, { payload }) => {
        state.loader = false;
        state.successMessage = payload.message;
        state.categories = [...state.categories, payload.category];
      })
      .addCase(get_category.fulfilled, (state, { payload }) => {
        // Store the totalCategories and categories values in the category state store
        state.totalCategories = payload.totalCategories;
        state.categories = payload.categories;
      })
      .addCase(update_category.fulfilled, (state, { payload }) => {
        state.loader = false;
        state.successMessage = payload.message;
        const index = state.categories.findIndex(
          (cat) => cat._id === payload.category._id
        );
        if (index !== -1) {
          state.categories[index] = payload.category;
        }
      })
      .addCase(update_category.rejected, (state, { payload }) => {
        state.loader = false;
        state.errorMessage = payload.error;
      })
      .addCase(delete_category.fulfilled, (state, action) => {
        state.categories = state.categories.filter(
          (category) => category._id !== action.meta.arg
        );
        state.successMessage = action.payload.data.message;
      })
      .addCase(delete_category.rejected, (state, action) => {
        state.errorMessage = action.payload.data.error;
      });
  },
});

export const { messageClear } = categoryReducer.actions;

export default categoryReducer.reducer;
