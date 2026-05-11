import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Createpost } from "./pages/Createpost";
import Feed from "./pages/Feed";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/create-post" element={<Createpost/>} />
        <Route path="/feed" element={<Feed/>} />
      </Routes>
    </Router>
  );
}

export default App;
