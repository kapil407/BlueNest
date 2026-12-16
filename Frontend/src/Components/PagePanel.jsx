import { useSelector } from "react-redux";

export default function PagePanel({ children, fixedHeight = false }) {
  const isDarkPanel = useSelector((store) => store.theme.theme === "light");

  return (
    <div
      className={`flex w-full flex-col ${
        fixedHeight ? "h-full py-1" : "min-h-full py-4"
      } ${isDarkPanel ? "bg-slate-950/90" : "bg-transparent"}`}
    >
      <div
        className={`flex-1 rounded-2xl border ${
          fixedHeight ? "flex min-h-0 flex-col" : ""
        } ${
          isDarkPanel
            ? "border-slate-700 bg-white/5 text-white"
            : "light-panel"
        }`}
      >
        {children}
      </div>
    </div>
  );
}
