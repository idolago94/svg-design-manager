import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Upload from './pages/Upload';
import DesignsList from './pages/DesignsList';

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/upload" element={<Upload />} />
          <Route path="/designs" element={<DesignsList />} />
          <Route
            path="/designs/:id"
            element={
              <div className="text-center">
                <h1 className="text-3xl font-bold text-gray-900">Design Details</h1>
                <p className="text-gray-600 mt-4">Coming soon</p>
              </div>
            }
          />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;
