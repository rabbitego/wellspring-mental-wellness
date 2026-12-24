import React, { useEffect } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { MotionConfig } from 'framer-motion';

import { fetchCurrentUser, logout } from './store/slices/authSlice';
import { setUnauthorizedHandler } from './api/axios';
import ProtectedRoute from './components/ProtectedRoute';
import AppShell from './components/AppShell';

import LandingPage from './pages/LandingPage';
import AuthPage from './pages/AuthPage';
import DashboardPage from './pages/DashboardPage';
import ChatPage from './pages/ChatPage';
import MoodPage from './pages/MoodPage';
import JournalPage from './pages/JournalPage';
import ResourcesPage from './pages/ResourcesPage';
import CommunityPage from './pages/CommunityPage';
import SettingsPage from './pages/SettingsPage';

function WithShell({ children }) {
  return (
    <ProtectedRoute>
      <AppShell>{children}</AppShell>
    </ProtectedRoute>
  );
}

export default function App() {
  const dispatch = useDispatch();
  const { token } = useSelector((state) => state.auth);

  useEffect(() => {
    setUnauthorizedHandler(() => {
      dispatch(logout());
    });
  }, [dispatch]);

  useEffect(() => {
    if (token) {
      dispatch(fetchCurrentUser());
    }
  }, [token, dispatch]);

  return (
    <MotionConfig reducedMotion="user">
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<AuthPage mode="login" />} />
        <Route path="/register" element={<AuthPage mode="register" />} />

        <Route
          path="/dashboard"
          element={
            <WithShell>
              <DashboardPage />
            </WithShell>
          }
        />
        <Route
          path="/chat"
          element={
            <WithShell>
              <ChatPage />
            </WithShell>
          }
        />
        <Route
          path="/mood"
          element={
            <WithShell>
              <MoodPage />
            </WithShell>
          }
        />
        <Route
          path="/journal"
          element={
            <WithShell>
              <JournalPage />
            </WithShell>
          }
        />
        <Route
          path="/resources"
          element={
            <WithShell>
              <ResourcesPage />
            </WithShell>
          }
        />
        <Route
          path="/community"
          element={
            <WithShell>
              <CommunityPage />
            </WithShell>
          }
        />
        <Route
          path="/settings"
          element={
            <WithShell>
              <SettingsPage />
            </WithShell>
          }
        />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </MotionConfig>
  );
}
