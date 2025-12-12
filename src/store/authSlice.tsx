import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit';
import { baseGetRequest } from '../api/baseRequest';
import { StringObject } from '../entities/BaseTypes';
import { RootState } from '.';

export const userLogin: any = createAsyncThunk(
	'user/userLogin',
	async (params: StringObject) => {
		return await baseGetRequest('/auth', params);
	}
);
interface UserState {
	status: string;
	error: string;
	access_token: string;
}

const initialState: UserState = {
	access_token: '',
	status: 'idle',
	error: '',
};

const userSlice = createSlice({
	name: 'user',
	initialState,
	reducers: {
		addToken(state) {
			const token = localStorage.getItem('acess_token');
			state.status = 'idle';
		},
	},
	extraReducers: (builder) => {
		builder
			.addCase(userLogin.pending, (state) => {
				state.status = 'loading';
				state.error = '';
			})
			.addCase(
				userLogin.fulfilled,
				(state: any, action: PayloadAction<string>) => {
					state.status = 'resolve';
					localStorage.setItem('access_token', action.payload);
					state.access_token = action.payload;
				}
			)
			.addCase(userLogin.rejected, (state: any) => {
				state.status = 'rejected';
				localStorage.removeItem('access_token');
				state.access_token = null;
			});
	},
});
export const getToken = (state: RootState) => state.authSlice.access_token;
export const getAuthStatus = (state: RootState) => state.authSlice.status;

export const { addToken } = userSlice.actions;
export default userSlice.reducer;
