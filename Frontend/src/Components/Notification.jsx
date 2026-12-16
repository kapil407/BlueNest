import { FaLongArrowAltLeft } from "react-icons/fa";
import { MdNotificationsNone } from "react-icons/md";
import { Link } from "react-router-dom";
import PagePanel from "./PagePanel.jsx";

const NotificationComponent = () => {
  return (
    <PagePanel>
      <div className="flex min-h-[calc(100vh-2rem-2px)] flex-col border-inherit">
        <header className="flex items-center gap-3 border-b border-inherit p-4">
          <Link
            to="/"
            aria-label="Back to home"
            className="rounded-full p-2 hover:bg-sky-500/10"
          >
            <FaLongArrowAltLeft size={20} />
          </Link>
          <h1 className="text-xl font-bold">Notifications</h1>
        </header>

        <div className="flex flex-1 flex-col items-center justify-center px-6 py-10 text-center">
          <div className="mb-4 rounded-full bg-sky-500/10 p-4 text-sky-500">
            <MdNotificationsNone size={36} aria-hidden="true" />
          </div>
          <h2 className="text-2xl font-bold">No notifications yet</h2>
          <p className="mt-2 text-sm opacity-75">
            Your latest updates will appear here.
          </p>
        </div>
      </div>
    </PagePanel>
  );
};

export default NotificationComponent;
