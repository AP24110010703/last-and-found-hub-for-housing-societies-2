import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useContext } from 'react';
import { AuthContext } from './context/AuthContext';

// Pages
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import CreatePost from './pages/CreatePost';
import PostDetails from './pages/PostDetails';
import MyMessages from './pages/MyMessages';
import AdminDashboard from './pages/AdminDashboard';

// Components
import Navbar from './components/Navbar';

function App() {
  const { userInfo } = useContext(AuthContext);

  return (
    <Router>
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={!userInfo ? <Login /> : (userInfo.isAdmin ? <Navigate to="/admin" /> : <Navigate to="/dashboard" />)} />
            <Route path="/register" element={!userInfo ? <Register /> : (userInfo.isAdmin ? <Navigate to="/admin" /> : <Navigate to="/dashboard" />)} />
            
            {/* Protected Routes */}
            <Route path="/dashboard" element={userInfo ? <Dashboard /> : <Navigate to="/login" />} />
            <Route path="/create-post" element={userInfo ? <CreatePost /> : <Navigate to="/login" />} />
            <Route path="/post/:id" element={<PostDetails />} />
            <Route path="/messages" element={userInfo ? <MyMessages /> : <Navigate to="/login" />} />
            
            {/* Admin Route */}
            <Route path="/admin" element={userInfo && userInfo.isAdmin ? <AdminDashboard /> : <Navigate to="/" />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
