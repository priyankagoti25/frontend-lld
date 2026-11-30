import { Route, Routes } from "react-router-dom";
import AutoCompleteSearch from "./pages/AutoCompleteSearch";
import Home from "./pages/Home";
import FileExplorer from "./pages/FileExplorer";
import MainLayout from "./components/MainLayout";

function App() {
  return (
    <div className="min-h-screen m-4 p-4">
      {/* <Home /> */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/" element={<MainLayout />}>
          <Route
            path="/auto-complete-search"
            element={<AutoCompleteSearch />}
          />
          <Route path="/file-explorer" element={<FileExplorer />} />
        </Route>
      </Routes>
    </div>
  );
}

export default App;
