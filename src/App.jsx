import "./App.css";
import Sidebar from "./components/Sidebar/Sidebar";
import Header from "./components/Header/Header";

function App() {
    return (
        <div id="app-container" className="h-screen w-screen">
            <Header />
            <Sidebar />
        </div>
    );
}

export default App;
