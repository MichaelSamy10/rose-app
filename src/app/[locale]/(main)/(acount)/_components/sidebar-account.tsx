import SideBarLinks from './sidebar-links';
import Logout from './logout';

export default function SideBarAccount() {
  return (
    <div className="flex flex-col justify-between gap-2 border border-zinc-100 bg-zinc-50 p-1 md:min-h-screen">
      <SideBarLinks />
      <Logout />
    </div>
  );
}
