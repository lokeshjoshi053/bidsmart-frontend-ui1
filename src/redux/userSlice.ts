import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";

interface AddSwapAccessToken {
  swapAccessToken: string;
  swapUserId: number;
}

export interface UserState {
  accessToken: string;
  swapAccessToken: string;
  swapUserId: number;
  packageIndex: number;
}

const initialState: UserState = {
  accessToken: "",
  swapAccessToken: "",
  swapUserId: 0,
  packageIndex: 0,
};

export const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    addAccessToken: (state, action: PayloadAction<string>) => {
      state.accessToken = action.payload;
    },
    addSwapAccessToken: (state, action: PayloadAction<AddSwapAccessToken>) => {
      state.swapAccessToken = action.payload.swapAccessToken;
      state.swapUserId = action.payload.swapUserId;
    },
    setPackageIndex: (state, action: PayloadAction<number>) => {
      state.packageIndex = action.payload;
    },
  },
});

// Action creators are generated for each case reducer function
export const { addAccessToken, setPackageIndex, addSwapAccessToken } =
  userSlice.actions;

export default userSlice.reducer;
