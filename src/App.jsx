import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Footer from './components/Footer';
import Navbar from './components/Navbar';
import { AppProvider } from './context/AppContext';
import AllSchemes from './pages/AllSchemes';
import Eligibility from './pages/Eligibility';
import Home from './pages/Home';
import SchemeDetails from './pages/SchemeDetails';
import SchemeResults from './pages/SchemeResults';

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <div className="flex min-h-screen flex-col bg-white text-slate-900">
          <Navbar />
          <main className="flex-1">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/eligibility" element={<Eligibility />} />
              <Route path="/results" element={<SchemeResults />} />
              <Route path="/schemes" element={<AllSchemes />} />
              <Route path="/schemes/:id" element={<SchemeDetails />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </BrowserRouter>
    </AppProvider>
  );
}
