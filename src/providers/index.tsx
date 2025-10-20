import MainRouter from "./routes/index.tsx";
import QueryProvider from "./reactQuery/index.tsx";

const AppProviders = () => {
  return (
    <QueryProvider>
      <MainRouter />
    </QueryProvider>
  );
};

export default AppProviders;
