import { Toaster } from "react-hot-toast";
import { Provider } from "react-redux";
import { lazy, Suspense } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
// import App from "./App";
import { BrowserRouter } from "react-router-dom";
import store from "./store/index";

const App = lazy(() => import("./App"));

createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <Provider store={store}>
      <Suspense>
        <App />
        <Toaster
          toastOptions={{
            position: "top-right",
            style: { background: "#283046", color: "white" },
          }}
        />
      </Suspense>
    </Provider>
  </BrowserRouter>
);
