import Sidebar from "./components/Sidebar";
import About from "./components/About";
import Achievements from "./components/Achievements";
import Projects from "./components/Projects";
import "./App.css";

function App() {
  return (
    <div className="container">
      <Sidebar />

      <div className="content">
        <About />
        <Achievements />
        <Projects />
      </div>
    </div>
  );
}

export default App;
