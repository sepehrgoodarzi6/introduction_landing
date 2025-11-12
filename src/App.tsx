import { useState } from "react";
import Header from "./components/Header";
import LandingPage from "./components/LandingPage";

function App() {
  const [showContent, setShowContent] = useState(false);

  return (
    <div className="min-h-screen bg-black">
      {showContent && <Header />}

      <LandingPage onShowContent={() => setShowContent(true)} />
    </div>
  );
}

export default App;

