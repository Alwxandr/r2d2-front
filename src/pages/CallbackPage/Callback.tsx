import React, { ReactElement, useEffect, useRef } from 'react';
import { parseQuery } from '../../utils/parseQuery';
import { StringObject } from '../../entities/BaseTypes';
import { getAuthStatus, userLogin } from '../../store/authSlice';
import { useAppDispatch } from '../../hook/dispatch';
import { useNavigate } from 'react-router-dom';
import { getProfile } from '../../store/profileSlice';
import Spinner from 'react-bootstrap/Spinner';
import { useSelector } from 'react-redux';

const CallbackAuth = (): ReactElement => {
	const dispatch = useAppDispatch();
	const navigate = useNavigate();
	const authStatus = useSelector(getAuthStatus);
	const hasFetched = useRef(false);
	useEffect(() => {
		if (!hasFetched.current && authStatus === 'idle') {
			hasFetched.current = true;
			const search: StringObject = parseQuery(window.location.search);
			const params = {
				code: search.code,
			};
			(async () => {
				const res = await dispatch(userLogin(params));
				if (res.payload) {
					const profile = await dispatch(getProfile());
					navigate('/');
				}
			})();
		}
	}, [authStatus, dispatch]);

	return (
		<>
			<div className='container h-100'>
				<div className='row h-100'>
					<div className='col d-flex flex-column justify-content-center align-items-center h-100'>
						<Spinner animation='grow' variant='info' />
					</div>
				</div>
			</div>
		</>
	);
};
export default CallbackAuth;
