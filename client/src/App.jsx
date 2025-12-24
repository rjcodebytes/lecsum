import { BrowserRouter } from "react-router-dom";
import MainRoutes from "./routes/Mainroutes";
import UserRoutes from "./routes/Userroutes";
function App() {
  return (
    <BrowserRouter>
      <MainRoutes />
      <UserRoutes />
    </BrowserRouter>
  );
}

export default App;
