import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";

function App() {
  const [search, setSearch] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);
  const [data, setData] = useState<any[]>([]);

  const fetchingData = () => {
    setLoading(true);
    // Simulate an API call or data fetching
    fetch("https://dummyjson.com/products/search?q=phone")
      .then((res) => res.json())
      .then((item) => {
        console.log;
        setData(item);
        setLoading(false);
      });
  };

  const handleSearch = () => {
    const delay = 300; // Delay in milliseconds (e.g., 300ms)
    let timeoutId;

    return () => {
      clearTimeout(timeoutId);
      timeoutId = setTimeout(() => {
        console.log("Searching for:", search);
        fetchingData();
        // Perform the search operation here
      }, delay);
    };
  };

  return (
    <>
      <form action="" onSubmit={() => handleSearch()}>
        <input
          type="text"
          placeholder="Search..."
          onChange={(e) => setSearch(e.target.value)}
        />
        {loading && <p>Loading...</p>}
        {data && (
          <div>
            {data.map((item) => (
              <p key={item.id}>{item.title}</p>
            ))}
          </div>
        )}
        <button type="submit">Search</button>
      </form>
    </>
  );
}

export default App;
