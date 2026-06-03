import Navbar from "../components/Navbar";

const Home = () => {
  return (
    <div>

      <Navbar />

      <div
        style={{
          height: "500px",
          background: "#f3f3f3",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: "50px",
          fontWeight: "bold",
          color: "#004e1c"
        }}
      >
        Srivasudha Digitals
      </div>

    </div>
  );
};

export default Home;