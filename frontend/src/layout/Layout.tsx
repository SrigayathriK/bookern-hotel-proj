import { ReactNode } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import Toast from "../components/Toast";
import SearchBar from "../components/SearchBar";
import Chatbot from "../components/Chatbot";

type Props = {
  children: ReactNode;
  showHero?: boolean;
  showSearch?: boolean;
};

const Layout = ({ children, showHero = false, showSearch = false }: Props) => {
  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      <Header />

      {/* Hero section */}
      {showHero && (
        <div className="bg-gradient-to-br from-blue-900 via-blue-800 to-blue-700 text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
            <h1 className="text-4xl sm:text-5xl font-extrabold mb-4 leading-tight">
              Find Your <span className="text-yellow-400">Perfect</span> Stay
            </h1>
            <p className="text-blue-200 text-lg mb-10 max-w-xl mx-auto">
              Discover thousands of hotels worldwide. Best prices, instant booking, and amazing experiences await.
            </p>
            <SearchBar />
          </div>
        </div>
      )}

      {/* Non-hero search bar */}
      {showSearch && !showHero && (
        <div className="bg-blue-700 py-4">
          <div className="max-w-7xl mx-auto px-4">
            <SearchBar />
          </div>
        </div>
      )}

      <main className="flex-1">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">{children}</div>
      </main>

      <Footer />
      <Toast />
      <Chatbot />
    </div>
  );
};

export default Layout;
