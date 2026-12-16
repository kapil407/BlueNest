import Body from "./Components/Body";
import { Toaster } from "react-hot-toast";
import { useSelector } from "react-redux";

function App() {
  // The persisted "light" value selects the dark palette throughout BlueNest.
  const isDark = useSelector((store) => store.theme.theme === "light");
  return (
    <div className={isDark ? "min-h-screen bg-slate-950 text-slate-100" : "min-h-screen light-canvas"}>
      <Body />

      <Toaster />
    </div>
  );
}

export default App;
