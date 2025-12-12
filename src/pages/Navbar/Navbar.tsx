import React, { useState, useRef, useEffect } from 'react';
import './Navbar.scss';
import { Button } from 'react-bootstrap';
import { Link, Outlet } from 'react-router-dom';
import { MdClose } from 'react-icons/md';
import { FiMenu } from 'react-icons/fi';
export const Navbar = () => {
	const [navbarOpen, setNavbarOpen] = useState(false);
	const ref = useRef<any>(null);
	useEffect(() => {
		const handler = (event: { target: any }) => {
			if (navbarOpen && ref.current && !ref.current.contains(event.target)) {
				setNavbarOpen(false);
			}
		};
		document.addEventListener('mousedown', handler);
		return () => {
			// Cleanup the event listener
			document.removeEventListener('mousedown', handler);
		};
	}, [navbarOpen]);
	return (
		<>
			<button className='toggle' onClick={() => setNavbarOpen((prev) => !prev)}>
				{navbarOpen ? (
					<MdClose style={{ width: '32px', height: '32px' }} />
				) : (
					<FiMenu
						style={{
							width: '32px',
							height: '32px',
						}}
					/>
				)}
			</button>

			<nav ref={ref} className='navbar'>
				<ul className={`menu-nav${navbarOpen ? ' show-menu' : ''}`}>
					<li>
						<Link onClick={() => setNavbarOpen((prev) => !prev)} to={'/'}>
							Главная
						</Link>
					</li>
					<li>
						<Link onClick={() => setNavbarOpen((prev) => !prev)} to={'/about'}>
							Добавить трату
						</Link>
					</li>
					<li>
						<Link onClick={() => setNavbarOpen((prev) => !prev)} to={'/allExp'}>
							Мои Расходы
						</Link>
					</li>
				</ul>
			</nav>
			<Outlet />
		</>
	);
};
