import "./App.css";
import FormOne from "./FormOne";
import FormTwo from "./FormTwo";
import FormTree from "./FormTree";
import { FormFour } from "./FormFour";

function App() {
  return (
    <>
    <div style={{ display: "flex", flexDirection: "row", gap: "20px", marginBottom: "20px" }}>
      <FormOne />
      <FormTwo />
    </div>
    <div style={{ display: "flex", flexDirection: "row", gap: "20px", marginBottom: "20px" }}>
      <FormTree />
      <FormFour />
    </div>
    </>    
  )
}

export default App;
