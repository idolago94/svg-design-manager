import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Upload from './pages/Upload';
import DesignsList from './pages/DesignsList';
import DesignDetails from './pages/DesignDetails';

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/upload" element={<Upload />} />
          <Route path="/designs" element={<DesignsList />} />
          <Route path="/designs/:id" element={<DesignDetails />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;
