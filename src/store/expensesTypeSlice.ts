import { createAsyncThunk, createSlice, PayloadAction } from "@reduxjs/toolkit";
import { baseGetRequest, basePostRequest } from '../api/baseRequest';
import { RootState } from ".";
import { ExpensesType } from '../pages/Expenses/ExpensesTypes';

export const getExpensesType: any = createAsyncThunk(
    "expenses/getExpenses",
    async () => {
        return await baseGetRequest("/expenses/types");
    }
);

// export const addExpenses: any = createAsyncThunk(
//     "expenses/addExpenses",
//     async (data: ExpensesType) => {
//         const res = await basePostRequest("/expenses/types", data);
//         console.log(res, "RES")
//         return res

//     }
// );
interface ExpensesrState {
    expensesType: ExpensesType[],
    isLoading: boolean;
    error: string;
    status: string
}
const initialState: ExpensesrState = {
    expensesType: [{
        id: " ",
        name: ""
    }],
    status: "idle",
    isLoading: false,
    error: ""
}

export const expensesTypeSlice = createSlice({
    name: 'expensesType',
    initialState,
    reducers: {
        expensesTypeIdle(state) {
            state.status = "idle";
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(getExpensesType.pending, (state) => {
                state.status = 'pending';
                state.isLoading = false;
                state.error = '';
            })
            .addCase(getExpensesType.fulfilled, (state, action: PayloadAction<ExpensesType[]>) => {
                state.status = 'load';
                state.expensesType = action.payload
                state.isLoading = true

            })
            .addCase(getExpensesType.rejected, (state) => {
                state.error = "rejected";
                state.isLoading = false;
                state.status = 'rejected';
            })
    }

})

export const allExpensesType = (state: RootState) => state.expensesTypeSlice;
export const allExpensesTypeStatus = (state: RootState) => state.expensesTypeSlice.status;
export default expensesTypeSlice.reducer;