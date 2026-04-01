import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchPosts = async () => {
    setLoading(true);
    setError(null);

    try {
      const response = await fetch("https://jsonplaceholder.typicode.com/posts");

      if (!response.ok) {
        throw new Error("Erro na API");
      }

      const data = await response.json();
      setPosts(data);
    } catch (err) {
      setError("Erro ao carregar dados");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  return (
    <div>
      <h1>Lista de Posts</h1>

      <button onClick={fetchPosts}>Recarregar dados</button>

      {loading && <p>Carregando...</p>}
      {error && <p>{error}</p>}

      {!loading &&
        posts.slice(0, 5).map((post) => (
          <div key={post.id} className="post">
            <h3>{post.id} - {post.title}</h3>
            <p>{post.body}</p>
          </div>
        ))}
    </div>
  );
}

export default App;