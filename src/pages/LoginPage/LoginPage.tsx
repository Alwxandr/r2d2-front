import { Button } from 'react-bootstrap';
import './LoginPage.scss';
const LoginPage = () => {
	const loginInKeycloack = async () => {
		//
		const url = process.env.REACT_APP_API_URL;

		if (url) {
			window.location.replace(
				`${process.env.REACT_APP_YANDEX_AUTH}?response_type=${process.env.REACT_APP_RESPONSE_TYPE}&client_id=${process.env.REACT_APP_CLIENT_ID}&redirect_uri=${process.env.REACT_APP_REDIRECT_URL}`
			);
		}
	};
	return (
		<>
			<div className='container h-100 container-background'>
				<div className='row  h-100'>
					<div className='col d-flex flex-column justify-content-center align-items-center h-100'>
						<h1 className=''>Вход по Yandex Id</h1>
						<div className=' '>
							<Button
								onClick={() => {
									loginInKeycloack();
								}}
								variant='success'
								size='lg'
							>
								Login
							</Button>
						</div>
					</div>
				</div>
			</div>
		</>
	);
};
export default LoginPage;
