const Display = ({ value }) => {
  return (
    <div
      style={{
        height: "80px",
        background: "#1e1e1e",
        color: "#00ff8c",
        fontSize: "36px",
        display: "flex",
        justifyContent: "flex-end",
        alignItems: "center",
        padding: "15px",
        borderRadius: "15px",
        border: "3px solid #333",
        marginBottom: "15px",
        boxShadow: "0 4px 12px rgba(0,0,0,0.3)",
      }}
    >
      {value}
    </div>
  );
};

export default Display;
