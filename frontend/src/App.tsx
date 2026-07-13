import { BrowserRouter, Routes, Route } from "react-router-dom";
import StudyGroupPage from "./pages/StudyGroupPage";
import LandingPage from "./pages/LandingPage";
function App() {
  return (
    <BrowserRouter>
      <Routes>
          <Route path="/" element={<LandingPage />} />
        <Route path="/groups/:id" element={<StudyGroupPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;