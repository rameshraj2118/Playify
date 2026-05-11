import { motion } from 'framer-motion';
import { Outlet } from 'react-router-dom';
import { PlayerBar } from '../player/PlayerBar.jsx';
import { Sidebar } from './Sidebar.jsx';
import { TopBar } from './TopBar.jsx';

export function AppShell({ children }) {
  return (
    <div className="h-full bg-[radial-gradient(circle_at_top_left,rgba(30,215,96,0.22),transparent_32%),linear-gradient(135deg,#05070b_0%,#0c1018_54%,#121018_100%)] text-white">
      <div className="grid h-full grid-cols-[260px_minmax(0,1fr)] grid-rows-[1fr_104px] gap-3 p-3">
        <Sidebar />
        <main className="glass min-w-0 overflow-hidden rounded-lg">
          <TopBar />
          <motion.div
            className="h-[calc(100%-72px)] overflow-y-auto px-7 pb-10"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.28 }}
          >
            {children || <Outlet />}
          </motion.div>
        </main>
        <div className="col-span-2">
          <PlayerBar />
        </div>
      </div>
    </div>
  );
}
