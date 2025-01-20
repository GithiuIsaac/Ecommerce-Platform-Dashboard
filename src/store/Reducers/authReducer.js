import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import api from "../../api/api";

export const admin_login = createAsyncThunk(
  "auth/admin-login",
  async (info) => {
    console.log(info);
    try {
      const { data } = await api.post("/admin-login", info, {
        withCredentials: true,
      });
      console.log(data);
    } catch (error) {
      console.log(error.response.data);
    }
  }
);

export const authReducer = createSlice({
  name: "auth",
  initialState: {
    successMessage: "",
    errorMessage: "",
    loader: false,
    userInfo: "",
  },
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(admin_login.pending, (state, { payload }) => {
      state.loader = true;
    });
    // .addCase(admin_login.fulfilled, (state, action) => {
    //   state.loader = false;
    //   state.successMessage = action.payload.message;
    //   state.userInfo = action.payload.userInfo;
    // })
    // .addCase(admin_login.rejected, (state, action) => {
    //   state.loader = false;
    //   state.errorMessage = action.payload.message;
    // });
  },
});

export default authReducer.reducer;
