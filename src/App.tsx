import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useAccount } from 'wagmi';
import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';
import { Landing } from './pages/Landing';
import { Dashboard } from './pages/Dashboard';
import { Assets } from './pages/Assets';
import { Swap } from './pages/Swap';
import { Transactions } from './pages/Transactions';
import { Settings } from './pages/Settings';

function App() {
  const { isConnected } = useAccount();

  return (
    <Router>
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Landing />} />
            <Route
              path="/dashboard"
              element={isConnected ? <Dashboard /> : <Navigate to="/" replace />}
            />
            <Route
              path="/assets"
              element={isConnected ? <Assets /> : <Navigate to="/" replace />}
            />
            <Route
              path="/swap"
              element={isConnected ? <Swap /> : <Navigate to="/" replace />}
            />
            <Route
              path="/transactions"
              element={isConnected ? <Transactions /> : <Navigate to="/" replace />}
            />
            <Route path="/settings" element={<Settings />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
