import { useRef } from "react";

export default function UncontrolledForm() {
  const nameRef = useRef();
  const emailRef = useRef();

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(
      `Uncontrolled Form Submitted:\nName: ${nameRef.current.value}\nEmail: ${emailRef.current.value}`
    );
  };

  return (
    <div>
      <h2>Uncontrolled Form</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter name"
          ref={nameRef}
          style={{ marginRight: "10px", padding: "6px" }}
        />
        <input
          type="email"
          placeholder="Enter email"
          ref={emailRef}
          style={{ marginRight: "10px", padding: "6px" }}
        />
        <button type="submit" style={{ padding: "6px 12px" }}>Submit</button>
      </form>
    </div>
  );
}
