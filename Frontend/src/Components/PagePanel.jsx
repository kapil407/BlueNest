import { useSelector } from "react-redux";

export default function PagePanel({ children }) {
  const isDarkPanel = useSelector((store) => store.theme.theme === "light");

  return (
    <div className={`flex min-h-full w-full flex-col py-4 ${isDarkPanel ? "bg-slate-950/90" : "bg-white/80"}`}>
      <div
        className={`flex-1 rounded-2xl border ${
          isDarkPanel
            ? "border-slate-700 bg-white/5 text-white"
            : "border-slate-200 bg-white text-slate-950"
        }`}
      >
        {children}
      </div>
    </div>
  );
}
