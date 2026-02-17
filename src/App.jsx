import React, { useState } from 'react';
import BottomNav from './components/BottomNav';

// Onboarding screens
import SplashScreen from './screens/SplashScreen';
import LoginScreen from './screens/LoginScreen';
import PermissionScreen from './screens/PermissionScreen';
import CreateHomeScreen from './screens/CreateHomeScreen';
import PersonalizationScreen from './screens/PersonalizationScreen';
import HealthConnectionScreen from './screens/HealthConnectionScreen';

// Main app screens
import HomeScreen from './screens/HomeScreen';
import PlanScreen from './screens/PlanScreen';
import ShoppingScreen from './screens/ShoppingScreen';
import StorageScreen from './screens/StorageScreen';
import CommunityScreen from './screens/CommunityScreen';
import ProfileScreen from './screens/ProfileScreen';

// Feature screens
import SmartScanScreen from './screens/SmartScanScreen';
import ReceiptScanScreen from './screens/ReceiptScanScreen';
import CookingModeScreen from './screens/CookingModeScreen';
import PostMealScreen from './screens/PostMealScreen';
import WeeklySummaryScreen from './screens/WeeklySummaryScreen';

function App() {
  const [appState, setAppState] = useState('splash'); // splash, login, permission-camera, permission-notification, permission-location, create-home, personalization, health, main
  const [activeTab, setActiveTab] = useState('home');
  const [showScan, setShowScan] = useState(false);
  const [showReceipt, setShowReceipt] = useState(false);
  const [showCooking, setShowCooking] = useState(false);
  const [showPostMeal, setShowPostMeal] = useState(false);
  const [showSummary, setShowSummary] = useState(false);

  // Onboarding flow
  const handleSplashComplete = () => setAppState('login');
  const handleLoginComplete = () => setAppState('permission-camera');
  const handleCameraPermission = () => setAppState('permission-notification');
  const handleNotificationPermission = () => setAppState('permission-location');
  const handleLocationPermission = () => setAppState('create-home');
  const handleCreateHome = () => setAppState('personalization');
  const handlePersonalization = () => setAppState('health');
  const handleHealthConnection = () => setAppState('main');

  // Main app navigation
  const handleTabChange = (tab) => {
    setActiveTab(tab);
  };

  // Feature flows
  const handleScanComplete = () => {
    setShowScan(false);
    setActiveTab('storage');
  };

  const handleReceiptComplete = () => {
    setShowReceipt(false);
    setActiveTab('storage');
  };

  const handleCookingComplete = () => {
    setShowCooking(false);
    setShowPostMeal(true);
  };

  const handlePostMealComplete = () => {
    setShowPostMeal(false);
    setActiveTab('home');
  };

  const handleSummaryComplete = () => {
    setShowSummary(false);
    setActiveTab('plan');
  };

  // Render current screen based on app state
  const renderScreen = () => {
    // Onboarding flow
    if (appState === 'splash') {
      return <SplashScreen onComplete={handleSplashComplete} />;
    }
    if (appState === 'login') {
      return <LoginScreen onLogin={handleLoginComplete} />;
    }
    if (appState === 'permission-camera') {
      return <PermissionScreen type="camera" onAllow={handleCameraPermission} onSkip={handleCameraPermission} />;
    }
    if (appState === 'permission-notification') {
      return <PermissionScreen type="notification" onAllow={handleNotificationPermission} onSkip={handleNotificationPermission} />;
    }
    if (appState === 'permission-location') {
      return <PermissionScreen type="location" onAllow={handleLocationPermission} onSkip={handleLocationPermission} />;
    }
    if (appState === 'create-home') {
      return <CreateHomeScreen onComplete={handleCreateHome} />;
    }
    if (appState === 'personalization') {
      return <PersonalizationScreen onComplete={handlePersonalization} />;
    }
    if (appState === 'health') {
      return <HealthConnectionScreen onComplete={handleHealthConnection} onSkip={handleHealthConnection} />;
    }

    // Main app
    if (appState === 'main') {
      return (
        <>
          {activeTab === 'home' && <HomeScreen onNavigate={handleTabChange} />}
          {activeTab === 'plan' && <PlanScreen />}
          {activeTab === 'shopping' && <ShoppingScreen />}
          {activeTab === 'storage' && <StorageScreen onScan={() => setShowScan(true)} />}
          {activeTab === 'community' && <CommunityScreen />}
          {activeTab === 'profile' && <ProfileScreen onViewSummary={() => setShowSummary(true)} />}
          
          <BottomNav active={activeTab} onNavigate={handleTabChange} />
        </>
      );
    }

    return null;
  };

  return (
    <div className="mobile-container">
      {renderScreen()}

      {/* Feature Overlays */}
      {showScan && (
        <SmartScanScreen 
          onComplete={handleScanComplete}
          onClose={() => setShowScan(false)}
        />
      )}

      {showReceipt && (
        <ReceiptScanScreen 
          onComplete={handleReceiptComplete}
        />
      )}

      {showCooking && (
        <CookingModeScreen 
          onComplete={handleCookingComplete}
        />
      )}

      {showPostMeal && (
        <PostMealScreen 
          onComplete={handlePostMealComplete}
        />
      )}

      {showSummary && (
        <WeeklySummaryScreen 
          onClose={() => setShowSummary(false)}
          onPlanNext={handleSummaryComplete}
        />
      )}
    </div>
  );
}

export default App;
