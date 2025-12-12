import { createAsyncThunk, createSlice, PayloadAction } from "@reduxjs/toolkit";
import { Expenses } from '../pages/Expenses/ExpensesTypes';
import { baseDeleteRequest, baseGetRequest, basePostRequest } from '../api/baseRequest';
import { RootState } from '.';

export const addExpenses: any = createAsyncThunk(
    "expenses/addExpenses",
    async (data: Expenses) => {
        try {
            return await basePostRequest("/expenses", data);

        } catch (err: any) {
            throw new Error(err.message);
        }

    }
);
export const getAllExpenses: any = createAsyncThunk(
    "expenses/getExpenses",
    async () => {
        try {
            return await baseGetRequest("/expenses");

        } catch (err: any) {
            throw new Error(err.message);
        }

    }
);
export const delExpenses: any = createAsyncThunk(
    "expenses/delExpenses",
    async (id: number) => {
        try {
            return await baseDeleteRequest("/expenses", id);

        } catch (err: any) {
            throw new Error(err.message);
        }

    }
);

interface ExpensesrState {
    expenses: Expenses[],
    isLoading: boolean;
    error: string;
    status: string
}
const initialState: ExpensesrState = {
    expenses: [{
        date: new Date(),
        name: "",
        description: "",
        reqExp: "",
        expType: "",
        summ: ''
    }],
    status: "idle",
    isLoading: false,
    error: ""
}

export const addExpensesSlice = createSlice({
    name: 'addExpenses',
    initialState,
    reducers: {
        addExpensesIdle(state) {
            state.status = "idle";
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(addExpenses.pending, (state) => {
                state.status = 'pending';
                state.isLoading = false;
                state.error = '';
            })
            .addCase(addExpenses.fulfilled, (state) => {
                state.status = 'ok';
                state.isLoading = true

            })
            .addCase(addExpenses.rejected, (state) => {
                state.error = "rejected";
                state.isLoading = false;
                state.status = 'rejected';
            })
            .addCase(getAllExpenses.pending, (state) => {
                state.status = 'pending';
                state.isLoading = false;
                state.error = '';
            })
            .addCase(getAllExpenses.fulfilled, (state, action: PayloadAction<Expenses[]>) => {
                state.status = 'ok';
                state.expenses = action.payload
                state.isLoading = true

            })
            .addCase(getAllExpenses.rejected, (state) => {
                state.error = "rejected";
                state.isLoading = false;
                state.status = 'rejected';
            })
            .addCase(delExpenses.pending, (state) => {
                state.status = 'pending';
                state.isLoading = false;
                state.error = '';
            })
            .addCase(delExpenses.fulfilled, (state) => {
                state.status = 'ok';
                state.isLoading = true

            })
            .addCase(delExpenses.rejected, (state) => {
                state.error = "rejected";
                state.isLoading = false;
                state.status = 'rejected';
            })
    }
})

export const addExpensesStatus = (state: RootState) => state.addExpensesSlice;
export const allExpensesStatus = (state: RootState) => state.addExpensesSlice.status;
export const allExpenses = (state: RootState) => state.addExpensesSlice.expenses;
export const deleteExpensesStatus = (state: RootState) => state.addExpensesSlice.status;
export default addExpensesSlice.reducer;