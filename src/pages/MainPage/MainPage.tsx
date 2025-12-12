import { useEffect, useRef } from 'react';
import { useAppDispatch } from '../../hook/dispatch';
import {
	UserProfile,
	UserProfileStatus,
	getProfile,
} from '../../store/profileSlice';
import { useSelector } from 'react-redux';

const MainPage = () => {
	const dispatch = useAppDispatch();
	const profileStatus = useSelector(UserProfileStatus);

	const hasFetched = useRef(false);
	useEffect(() => {
		if (!hasFetched.current && profileStatus === 'idle') {
			hasFetched.current = true;
			dispatch(getProfile());
		}
	}, [profileStatus, dispatch]);
	const profile = useSelector(UserProfile);

	return (
		<div>
			<h1>Main page</h1>
			<div>Привет {profile.userProfile.real_name}</div>
		</div>
	);
};

export default MainPage;
