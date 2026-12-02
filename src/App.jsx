import Header from "./components/layouts/Header";
import Footer from "./components/layouts/Footer";
import Home from "./pages/Home";

function App() {
  return (
    <div className="flex min-h-screen flex-col overflow-hidden bg-bg text-fg transition-colors duration-300">
      <Header />

      <main className="flex-1">
        <Home />
      </main>

      <Footer />
    </div>
  );
}

export default App;