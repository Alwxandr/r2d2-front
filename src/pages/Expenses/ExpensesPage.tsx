import React, {
	ChangeEvent,
	ReactElement,
	useEffect,
	useRef,
	useState,
} from 'react';
import { useAppDispatch } from '../../hook/dispatch';
import {
	allExpensesType,
	allExpensesTypeStatus,
	expensesTypeSlice,
	getExpensesType,
} from '../../store/expensesTypeSlice';
import { useSelector } from 'react-redux';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import './Expenses.scss';
import Form from 'react-bootstrap/Form';
import { Button } from 'react-bootstrap';
import DatePicker from 'react-datepicker';

import 'react-datepicker/dist/react-datepicker.css';
import { Expenses, ExpensesType } from './ExpensesTypes';
import { addExpenses, addExpensesStatus } from '../../store/expensesSlice';
export const ExpensesPage = () => {
	const dispatch = useAppDispatch();
	const [startDate, setStartDate] = useState(new Date());
	const [expName, setExpName] = useState<string>('');
	const [description, setDescription] = useState<string>('');
	const [reqExp, setReqExp] = useState<string>('0');
	const [expType, setExpType] = useState<string>('0');
	const [summ, setSumm] = useState<number | ''>('');
	const hasFetched = useRef(false);
	const addStatus = useSelector(addExpensesStatus);
	const send = async () => {
		const expension: Expenses = {
			date: startDate,
			name: expName,
			description,
			reqExp,
			expType,
			summ,
		};
		const res = await dispatch(addExpenses(expension));

		if (res.error) {
			alert('Ошибка добавления');
		} else {
			alert('Успешно добавлена');
		}
	};
	const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		const value = e.target.value;

		if (value === '') {
			setSumm('');
		} else {
			const parsedValue = parseFloat(value);

			if (!isNaN(parsedValue)) {
				setSumm(parsedValue);
			}
		}
	};
	const expTypes = useSelector(allExpensesType);
	const expTypesStatus = useSelector(allExpensesTypeStatus);

	useEffect(() => {
		if (!hasFetched.current && expTypesStatus === 'idle') {
			hasFetched.current = true;
			dispatch(getExpensesType());
		}
		setExpType(expTypes.expensesType[0].id);
	}, [expTypesStatus, dispatch]);

	return (
		<>
			<div className='exp'>
				<h3>Добавление расхода</h3>
				<Container>
					<Row>
						<Col>
							<Form.Control
								type='text'
								value={expName}
								onChange={(e: ChangeEvent<HTMLInputElement>) => {
									setExpName(e.target.value);
								}}
								placeholder='Название'
							/>
						</Col>
					</Row>
					<Row>
						<Col className=' text-center mt-4 '>
							<h6>Выберете дату</h6>
							<DatePicker
								timeInputLabel='Time:'
								dateFormat='MM/dd/yyyy'
								showTimeInput
								selected={startDate}
								onChange={(date: any) => setStartDate(date)}
							/>
						</Col>
					</Row>

					<Row className='mt-4'>
						<Col>
							<b>Тип расхода:</b>
							<Form.Select
								aria-label='Default select example'
								value={expType}
								onChange={(e: ChangeEvent<HTMLSelectElement>) => {
									setExpType(e.target.value);
								}}
							>
								{expTypes.expensesType.map((exp: ExpensesType, i) => (
									<option key={i} value={exp.id}>
										{exp.name}
									</option>
								))}
							</Form.Select>
						</Col>
						<Col>
							<b>Обязательность:</b>
							<Form.Select
								aria-label='Default select example'
								value={reqExp}
								onChange={(e: ChangeEvent<HTMLSelectElement>) => {
									setReqExp(e.target.value);
								}}
							>
								<option value='1'>Да</option>
								<option value='0'>Нет</option>
							</Form.Select>
						</Col>
					</Row>
					<Row>
						<Col className=' text-center mt-3 '>
							<Form.Group
								className='mb-3'
								controlId='exampleForm.ControlTextarea1'
							>
								<Form.Label>
									<b>Дополнительное описание:</b>
								</Form.Label>
								<Form.Control
									value={description}
									onChange={(e: ChangeEvent<HTMLInputElement>) => {
										setDescription(e.target.value);
									}}
									as='textarea'
									rows={4}
								/>
							</Form.Group>
						</Col>
					</Row>
					<Row>
						<Col className=' text-center mt-3 '>
							<Form.Control
								type='number'
								value={summ}
								onChange={handleChange}
								placeholder='Сумма'
							/>
						</Col>
					</Row>
					<Row className='justify-content-md-center'>
						<Col className=' text-center '>
							<Button
								disabled={!expName || typeof summ === 'string'}
								onClick={() => {
									send();
								}}
								variant='success'
							>
								Добавить
							</Button>
						</Col>
					</Row>
				</Container>
			</div>
		</>
	);
};
