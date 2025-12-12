import { configureStore } from '@reduxjs/toolkit';
import authSlice from './authSlice';
import profileSlice from './profileSlice';
import { persistReducer } from 'redux-persist';
import storage from 'redux-persist/lib/storage';
import { combineReducers } from 'redux';
import expensesTypeSlice from './expensesTypeSlice';
import addExpensesSlice from './expensesSlice';

const persistConfig = {
	key: 'MY-TEST',
	version: 1,
	storage,
};

const rootReducer = combineReducers({
	authSlice,
	profileSlice: persistReducer(persistConfig, profileSlice),
	expensesTypeSlice,
	addExpensesSlice,
});

export const initStore = () => {
	return configureStore({
		reducer: rootReducer,
		middleware: (getDefaultMiddleware) =>
			getDefaultMiddleware({
				serializableCheck: false,
			}),
		// .concat(logger),
	});
};
export type RootState = ReturnType<typeof rootReducer>;
export type AppStore = ReturnType<typeof initStore>;
export type AppDispatch = AppStore['dispatch'];
// export type RootState = ReturnType<typeof store.getState>;
// export type AppDispatch = typeof store.dispatch;
