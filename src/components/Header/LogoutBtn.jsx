import React from 'react';
import { useDispatch } from 'react-redux';
import authService from '../../appwrite/auth';
import { logout } from '../../store/authSlice';

function LogoutBtn() {
  const dispatch = useDispatch();

  const logoutHandler = async () => {
    try {
      await authService.logout();
      dispatch(logout());
    } catch (error) {
      console.error('Logout failed:', error);
      alert('Failed to logout. Please try again.');
    }
  };

  return (
    <button
      onClick={logoutHandler}
      className="px-5 py-2 rounded-full bg-red-500 text-white font-medium hover:bg-red-600 transition-colors duration-200"
    >
      Logout
    </button>
  );
}

export default LogoutBtn;
