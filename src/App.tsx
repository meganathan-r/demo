import { useAuthConfig } from "./hooks/use-auth-config";
import AppRouter from "./router/AppRouter";

function App() {
  useAuthConfig();
  return <AppRouter />;
}

export default App;
