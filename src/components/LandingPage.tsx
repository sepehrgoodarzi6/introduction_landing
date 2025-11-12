import { useState } from "react";

interface LandingPageProps {
  onShowContent: () => void;
}

export default function LandingPage({ onShowContent }: LandingPageProps){
  const [showContent, setShowContent] = useState(false);

  const handleShow = () => {
    if (!showContent) {
      setShowContent(true);
      onShowContent(); 
    }
  };

  return (
    <div
      onMouseMove={handleShow}
      className="w-full h-screen bg-gradient-to-r from-blue-500  to-black flex items-center justify-center text-white transition-all duration-700"
    >
      {!showContent ? (
        <div className="flex flex-col items-center justify-center">
          <img
            src="src/pics/logo.png"
            alt="CodeArea Logo"
            className="w-1/2"
          />
        </div>
      ) : (
        <div className="flex min-h-screen items-center justify-center text-center">
          <img
            src="src/pics/laptop.png"
            alt="Laptop"
            className="w-1/2 max-w-sm"
          />
          <div className="w-1/2 text-center px-4">
            <h2 className="text-4xl font-bold text-blue-400 mb-4">
              CodeArea چیه؟
            </h2>
            <p className="text-gray-300 mb-6 leading-relaxed">
              ما با عشق به تکنولوژی و تمرکز بر جزئیات پروژه‌هایی می‌سازیم که مرز بین خلاقیت و
              فناوری رو از بین می‌برن. تیم ما باور داره هر خط کد می‌تونه تغییری ایجاد کنه —
              تغییری که تجربه‌ی دیجیتال رو هوشمندتر، زیباتر و مؤثرتر می‌کنه.
            </p>
            <button className="bg-gradient-to-r from-blue-500  to-black px-6 py-2 rounded-full font-bold hover:opacity-90 transition-all">
              بیشتر
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

 