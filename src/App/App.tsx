import "./App.css";
import { useEffect, useState } from "react";
import { getRandomDogImages } from "../api/dogs";

function App() {
  const [urls, setUrls] = useState<string[]>([]);

  useEffect(() => {
    (async () => {
      try {
        const imgs = await getRandomDogImages(4);
        console.log("[Dog API] Received:", imgs);
        setUrls(imgs);
      } catch (error) {
        console.error("Dog API failed:", error);
      }
    })();
  }, []);

  return (
    <>
      <h1>Doggo Memory</h1>
      <p>Fetched:{urls.length} images</p>
    </>
  );
}

export default App;
