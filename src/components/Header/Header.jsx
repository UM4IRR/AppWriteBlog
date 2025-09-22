import React from 'react';
import { Container, Logo, LogoutBtn } from '../index';
import { Link, useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';

function Header() {
  const authStatus = useSelector((state) => state.auth.status);
  const navigate = useNavigate();

  const navItems = [
    { name: 'Home', slug: '/', show: true },
    { name: 'Login', slug: '/login', show: !authStatus },
    { name: 'Signup', slug: '/signup', show: !authStatus },
    { name: 'All Posts', slug: '/all-posts', show: authStatus },
    { name: 'Add Post', slug: '/add-post', show: authStatus },
  ];

  return (
    <header className="bg-gray-500 shadow py-3">
      <Container>
        <nav className="flex items-center">
          {/* Logo */}
          <Link to="/" className="mr-6 flex-shrink-0">
            <Logo width="70px" />
          </Link>

          {/* Navigation Links */}
          <ul className="flex items-center ml-auto space-x-3">
            {navItems
              .filter((item) => item.show)
              .map((item) => (
                <li key={item.name}>
                  <button
                    onClick={() => navigate(item.slug)}
                    className="px-4 py-2 rounded-full hover:bg-blue-100 transition-colors duration-200"
                  >
                    {item.name}
                  </button>
                </li>
              ))}

            {/* Logout Button */}
            {authStatus && (
              <li>
                <LogoutBtn />
              </li>
            )}
          </ul>
        </nav>
      </Container>
    </header>
  );
}

export default Header;
