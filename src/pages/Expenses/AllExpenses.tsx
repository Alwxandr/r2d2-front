import { useEffect, useRef } from 'react';
import { useAppDispatch } from '../../hook/dispatch';
import { Expenses } from './ExpensesTypes';
import { useSelector } from 'react-redux';
import {
	allExpenses,
	allExpensesStatus,
	getAllExpenses,
	delExpenses,
} from '../../store/expensesSlice';
import { Button, Table } from 'react-bootstrap';
import moment from 'moment';
export const AllExpenses = () => {
	const dispatch = useAppDispatch();
	const hasFetched = useRef(false);
	const expStatus = useSelector(allExpensesStatus);
	const expenses = useSelector(allExpenses);

	useEffect(() => {
		if (!hasFetched.current && expStatus === 'idle') {
			hasFetched.current = true;
			dispatch(getAllExpenses());
		}
	}, [dispatch]);
	const deleteExp = async (id: number) => {
		await dispatch(delExpenses(id));
		await dispatch(getAllExpenses());
	};
	return (
		<div className='m-2'>
			<Table striped bordered hover>
				<thead>
					<tr>
						<th>#</th>
						<th>Название</th>
						<th>Дата </th>
						<th>Сумма</th>
						<th></th>
					</tr>
				</thead>
				<tbody>
					{expenses &&
						expenses.map((v: Expenses, index) => {
							return (
								<tr key={index}>
									<td>{index}</td>
									<td>{v.name}</td>
									<td>{moment(v.exp_date).format('DD/MM/YYYY')}</td>
									<td>{v.summ}</td>
									<td>
										<Button
											onClick={() => deleteExp(Number(v.id))}
											size='sm'
											variant='danger'
										>
											x
										</Button>
									</td>
								</tr>
							);
						})}
				</tbody>
			</Table>
		</div>
	);
};
