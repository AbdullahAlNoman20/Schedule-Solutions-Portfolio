import { Link } from "react-router-dom";

const Error = () => {
  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: "#dcf7f9",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        textAlign: "center",
        padding: "20px",
      }}
    >
      <h2
        style={{
          fontSize: "120px",
          color: "#194DB1",
          margin: "0",
          fontWeight: "bold",
          lineHeight: "1",
        }}
      >
        404
      </h2>
      <h2
        style={{
          color: "#2F8266",
          marginBottom: "10px",
          fontSize: "28px",
        }}
      >
        Page Not Found
      </h2>
      <p
        style={{
          color: "#839ED3",
          maxWidth: "500px",
          fontSize: "16px",
          marginBottom: "30px",
        }}
      >
        Sorry, the page you are looking for doesn't exist or has been moved.
        Please check the URL or return to the homepage.
      </p>

      <Link
        to="/"
        style={{
          backgroundColor: "#54B243",
          color: "white",
          padding: "12px 28px",
          borderRadius: "8px",
          textDecoration: "none",
          fontSize: "16px",
          fontWeight: "500",
          transition: "background-color 0.3s ease",
        }}
        onMouseOver={(e) => (e.target.style.backgroundColor = "#2F8266")}
        onMouseOut={(e) => (e.target.style.backgroundColor = "#54B243")}
      >
        Go Back Home
      </Link>
    </div>
  );
};

export default Error;
