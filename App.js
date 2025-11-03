import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation, Navigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import Navbar from './components/Navbar/Navbar';
import Home from './components/Home/Home';
import Dashboard from './components/Dashboard/Dashboard';
import SavedPosts from './components/SavedPosts/SavedPosts';
import Auth from './components/Auth/Auth';
import Form from './components/Form/Form';
import WelcomeScreen from './components/Welcome/WelcomeScreen';
import { getPosts } from './actions/posts';
import Profile from './components/Profile/Profile';
import { AUTH } from './constants/actionTypes';
import FilterPosts from './components/FilterPost/FilterPost';

const AppContent = () => {
  const [currentId, setCurrentId] = useState(null);
  const dispatch = useDispatch();
  const location = useLocation();

  const user = useSelector((state) => state.auth.user?.result || state.auth.user); 
  const userRole = user?.role; // 'admin' or 'user'

  useEffect(() => {
    dispatch(getPosts()); 
    const storedProfile = localStorage.getItem('profile'); 
    if (storedProfile) {
      dispatch({ type: AUTH, payload: JSON.parse(storedProfile) });
    }
  }, [dispatch]);

  // Hide Navbar on these paths
  const hideNavbarPaths = ['/', '/auth'];

  return (
    <>
      {!hideNavbarPaths.includes(location.pathname) && <Navbar />}

      <Routes>
        {/* Public routes */}
        <Route path="/" element={<WelcomeScreen />} />

        {/* Auth route: redirect logged-in users to home */}
        <Route
          path="/auth"
          element={user ? <Navigate to="/home" /> : <Auth />}
        />

        {/* Private routes */}
        <Route path="/home" element={<Home setCurrentId={setCurrentId} />} />
        <Route
          path="/dashboard"
          element={userRole === 'admin' ? <Dashboard /> : <Navigate to="/auth" />}
        />
        <Route
          path="/saved-posts"
          element={userRole === 'user' ? <SavedPosts /> : <Navigate to="/auth" />}
        />
        <Route path="/create-post" element={<Form currentId={currentId} setCurrentId={setCurrentId} />} />
        <Route path="/profile" element={user ? <Profile /> : <Navigate to="/auth" />} />
        <Route path="/view-all-posts" element={<FilterPosts />} />
      </Routes>
    </>
  );
};

const App = () => (
  <Router>
    <AppContent />
  </Router>
);

export default App;
