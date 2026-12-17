import Home from "@/pages/home";

type RouteConfig = {
  path: string;
  Component: React.FC;
};

const RoutesData: RouteConfig[] = [
  {
    path: "/",
    Component: Home,
  },
];

export default RoutesData;
