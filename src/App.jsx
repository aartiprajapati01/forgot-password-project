import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import ForgotPassword from "./components/ForgotPassword";

function App() {
  return (
    <BrowserRouter>

      <Routes>

        <Route
          path="/"
          element={<Home />}
        />

        <Route
          path="/forgot-password"
          element={<ForgotPassword />}
        />

      </Routes>

    </BrowserRouter>
  );
}

export default App;