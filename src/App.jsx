import React from 'react';
import { Toaster } from 'react-hot-toast';
import ChatbotButton from './components/Chatbot/ChatbotButton.jsx';
import ISSSpeedChart from './components/ISS/ISSSpeedChart.jsx';
import ISSTracker from './components/ISS/ISSTracker.jsx';
import PeopleInSpace from './components/ISS/PeopleInSpace.jsx';
import NewsChart from './components/News/NewsChart.jsx';
import NewsSection from './components/News/NewsSection.jsx';
import Navbar from './components/UI/Navbar.jsx';
import { DashboardProvider } from './context/DashboardContext.jsx';
import { ThemeProvider } from './context/ThemeContext.jsx';

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div style={{ padding: '2rem', color: 'red' }}>
          <h2>Something went wrong</h2>
          <pre>{this.state.error?.message}</pre>
          <button onClick={() => this.setState({ hasError: false })}>Retry</button>
        </div>
      );
    }
    return this.props.children;
  }
}

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider>
        <DashboardProvider>
          <div className="min-h-screen bg-white text-gray-900 dark:bg-gray-950 dark:text-white">
            <Navbar />
            <main className="container mx-auto px-4 py-6">
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
                <div className="space-y-6 lg:col-span-2">
                  <ISSTracker />
                  <NewsSection />
                </div>
                <div className="space-y-6">
                  <ISSSpeedChart />
                  <NewsChart />
                  <PeopleInSpace />
                </div>
              </div>
            </main>
            <ChatbotButton />
            <Toaster position="bottom-left" />
          </div>
        </DashboardProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
