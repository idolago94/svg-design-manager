import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route
            path="/upload"
            element={
              <div className="text-center">
                <h1 className="text-3xl font-bold text-gray-900">Upload Page</h1>
                <p className="text-gray-600 mt-4">Coming soon</p>
              </div>
            }
          />
          <Route
            path="/designs"
            element={
              <div className="text-center">
                <h1 className="text-3xl font-bold text-gray-900">Designs List</h1>
                <p className="text-gray-600 mt-4">Coming soon</p>
              </div>
            }
          />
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
