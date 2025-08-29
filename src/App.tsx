import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { LibraryProvider } from './context/LibraryContext';
import { SidebarProvider } from './context/SidebarContext';
import { Layout } from './components/Layout';
import { Dashboard } from './pages/Dashboard';
import { Books } from './pages/Books';
import { Users } from './pages/Users';
import { Borrowing } from './pages/Borrowing';
import { Notifications } from './components/Notifications';
import { InitialDataLoader } from './components/InitialDataLoader';
import './App.css';

function App() {
  return (
    <SidebarProvider>
      <LibraryProvider>
        <Router>
          <div className="app">
            <InitialDataLoader />
            <Layout>
              <Routes>
                <Route path="/" element={<Dashboard />} />
                <Route path="/books" element={<Books />} />
                <Route path="/users" element={<Users />} />
                <Route path="/borrow" element={<Borrowing />} />
              </Routes>
            </Layout>
            <Notifications />
          </div>
        </Router>
      </LibraryProvider>
    </SidebarProvider>
  );
}

export default App;
