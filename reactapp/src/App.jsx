import React from "react";
import Header from "./components/Header";
import ClubForm from "./components/ClubForm";
import ClubList from "./components/ClubList";
import * as api from "./services/api";

const App = () => {
  const [clubs, setClubs] = React.useState([]);
  const [error, setError] = React.useState("");

  const fetchClubs = async () => {
    try {
      const data = await api.getAllClubs();
      setClubs(data || []);
    } catch (err) {
      setError("Failed to fetch clubs.");
    }
  };

  React.useEffect(() => {
    fetchClubs();
  }, []);

  return (
    <div className="app-root">
      <Header />
      <main className="container">
        {error && <div className="error">{error}</div>}
        <ClubList clubs={clubs} onChange={fetchClubs} />
        <ClubForm onAdd={fetchClubs} setError={setError} />
      </main>
    </div>
  );
};

export default App;
