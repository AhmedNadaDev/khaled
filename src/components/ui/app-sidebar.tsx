import { Clock } from "lucide-react";

const sidebarItems = [
  {
    label: "Activity Log",
    href: "/dashboard/activity-log",
    icon: <Clock className="w-5 h-5" />,
  },
];

const AppSidebar = () => {
  return (
    <div className="w-64 bg-gray-100 p-4">
      <h2 className="text-lg font-semibold mb-4">Dashboard</h2>
      <nav>
        <ul>
          {sidebarItems.map((item) => (
            <li key={item.href} className="mb-2">
              <a
                href={item.href}
                className="flex items-center p-2 rounded-md text-gray-700 hover:bg-gray-200"
              >
                {item.icon}
                <span className="ml-2">{item.label}</span>
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
};

export default AppSidebar; 