import HeaderComponent from './_components/header-components';
import SideBarAccount from './_components/sidebar-account';

export default function Layout({
  children,
}: {
  children: React.ReactNode;
}) {

  return (
    <div className="container mx-auto my-7 w-11/12">
      {/* title */}
      <HeaderComponent />
      <div className="grid grid-cols-1 gap-6 md:min-h-screen md:grid-cols-4 md:gap-9">
      {/* sidebar */}
        <div className="col-span-1">
          <SideBarAccount />
        </div>

        {/* content */}
        <div className="col-span-1 min-w-0 bg-white md:col-span-3">
          {children}
        </div>

      </div>
    </div>
  );
}
