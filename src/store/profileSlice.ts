import { createAsyncThunk, createSlice, PayloadAction } from "@reduxjs/toolkit";
import { baseGetRequest } from '../api/baseRequest';
import { RootState } from ".";

export const getProfile: any = createAsyncThunk(
    "profile/getPrifile",
    async () => {
        return await baseGetRequest("/auth/profile");
    }
);
interface UserProfile {
    id: string;
    yandex_id: string;
    real_name: string;
    default_email: string;
}
interface UserState {
    userProfile: UserProfile,
    isLoading: boolean;
    error: string;
    status: string;
}
const initialState: UserState = {
    userProfile: {
        id: "",
        yandex_id: "",
        real_name: "",
        default_email: "",
    },
    isLoading: false,
    error: "",
    status: "idle",
}

export const profileSlice = createSlice({
    name: 'profile',
    initialState,
    reducers: {
        profileLoad(state) {
            state.isLoading = true;
            state.status = "idle";
        },
    },

    extraReducers: (builder) => {
        builder
            .addCase(getProfile.pending, (state) => {
                state.isLoading = false;
                state.error = '';
                state.status = "pending";
            })
            .addCase(getProfile.fulfilled, (state, action: PayloadAction<UserProfile>) => {
                state.userProfile = action.payload
                state.isLoading = true
                state.status = "load";
            })
            .addCase(getProfile.rejected, (state) => {
                state.error = "rejected";
                state.isLoading = false;
                state.status = "rejected";
            })
    }
})

export const UserProfile = (state: RootState) => state.profileSlice;
export const UserProfileStatus = (state: RootState) => state.profileSlice.status;
export default profileSlice.reducer;