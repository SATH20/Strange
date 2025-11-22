import { NavbarDemo } from "@/components/resizable-navbar-demo";
import Hero from "./components/Hero";
import Footer from "./components/Footer";

const App = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <NavbarDemo />

      <main className="grow pt-4"> {/* Adjusted padding */}
        <Hero />
      </main>

      <Footer />
    </div>
  );
};

export default App;