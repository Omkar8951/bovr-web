import { BrowserRouter, Routes, Route } from 'react-router-dom';
import UserForm from './pages/user';
import UserSummary from './pages/UserSummary';
import { ToastContainer } from "react-toastify";
import Layout from './layouts/Layout';
import AppRoutes from "./routes/AppRoutes"
import './App.css'


function App() {
  return (
    <>
      <Layout>
        <AppRoutes />
      </Layout>

      {/* Your Routes */}

      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        closeOnClick
        pauseOnHover
        draggable
        theme="colored"
      />
    </>
  );
  /* return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<UserForm />} />
        <Route path="/userSummary" element={<UserSummary />} />
      </Routes>
    </BrowserRouter>
  ); */
}

export default App
