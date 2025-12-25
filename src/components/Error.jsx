const Error = ({ message }) => {
  return (
    <div style={{ textAlign: "center", color: "red", padding: "20px" }}>
      {message || "Something went wrong"}
    </div>
  );
};

export default Error;
