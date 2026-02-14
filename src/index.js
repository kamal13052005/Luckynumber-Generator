import ReactDom from "react-dom/client";
import App from "./App";

var mainRoot=ReactDom.createRoot(document.getElementById("root"))

mainRoot.render(<App></App>)