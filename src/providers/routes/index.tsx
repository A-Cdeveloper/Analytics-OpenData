import { RouterProvider } from "react-router";
import { routes } from "./routerConfig";

const MainRouter = () => {
  return <RouterProvider router={routes} />;
};

export default MainRouter;
