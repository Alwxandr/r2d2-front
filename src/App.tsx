import React from 'react';
import { Route, Routes } from 'react-router-dom';
import MainPage from './pages/MainPage/MainPage';
import LoginPage from './pages/LoginPage/LoginPage';
import CallbackAuth from './pages/CallbackPage/Callback';
import { RequireAuth } from './hoc/RequireAuth';
import { Navbar } from './pages/Navbar/Navbar';
import { ExpensesPage } from './pages/Expenses/ExpensesPage';
import { AllExpenses } from './pages/Expenses/AllExpenses';
// import './style/index.scss';
function App() {
	return (
		<div className='App'>
			<h1>My Wallet Controller</h1>

			<Routes>
				<Route
					path='/'
					element={
						<RequireAuth>
							<Navbar />
						</RequireAuth>
					}
				>
					<Route index element={<MainPage />} />
					<Route path='about' element={<ExpensesPage />} />
					<Route path='allExp' element={<AllExpenses />} />
				</Route>
				<Route path='/login' element={<LoginPage />} />
				<Route path='/callback' element={<CallbackAuth />} />
			</Routes>
		</div>
	);
}

export default App;
