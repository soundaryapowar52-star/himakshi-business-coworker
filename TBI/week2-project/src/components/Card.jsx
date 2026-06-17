export default function Card({ title, text }) {
  return (
    <div style={{
      border: "1px solid #ccc",
      borderRadius: "8px",
      padding: "1rem",
      margin: "1rem",
      width: "250px"
    }}>
      <h3>{title}</h3>
      <p>{text}</p>
    </div>
  );
}
