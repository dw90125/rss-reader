import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import Home from "./pages/Home/Home";
import Settings from "./pages/Settings/Settings";
import { FeedProvider } from "./context/FeedProvider";

const App = () => {
  return (
    <FeedProvider>
      <BrowserRouter>
        <Layout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/settings" element={<Settings />} />
          </Routes>
        </Layout>
      </BrowserRouter>
    </FeedProvider>
  );
};

export default App;
