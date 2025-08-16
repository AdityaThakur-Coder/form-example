import ControlledForm from "./ControlledForm";
import UncontrolledForm from "./UncontrolledForm";

export default function App() {
  return (
    <div style={{ fontFamily: "sans-serif", padding: "20px" }}>
      <h1>React Forms: Controlled vs Uncontrolled</h1>
      <ControlledForm />
      <UncontrolledForm />
    </div>
  );
}
