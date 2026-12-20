import { Outlet } from "react-router";
import NavigationBar from "./components/ui/NavigationBar";
import Footer from "./components/ui/Footer";

function App() {
  return (
    <>
      <main className="flex flex-col h-screen w-screen bg-[#F8F0E3]">
        <NavigationBar />
        <Outlet />
        <Footer />
      </main>
    </>
  );
}

export default App;
