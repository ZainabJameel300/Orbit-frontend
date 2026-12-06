import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import { useAuth } from "../context/AuthContext";
import api from "../services/api";
import "../styles/InterestPage.css";

function InterestsPage() {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [topics, setTopics] = useState([]);
  const [selectedIds, setSelectedIds] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    async function loadTopics() {
      try {
        const response = await api.get("/post/intrests", {
          signal: controller.signal,
        });
        setTopics(response.data);
      } catch {
        if (!controller.signal.aborted) {
          setError("Could not load topics. Refresh to try again.");
        }
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }

    loadTopics();
    return () => controller.abort();
  }, []);

  function toggleTopic(id) {
    setSelectedIds((current) =>
      current.includes(id)
        ? current.filter((selectedId) => selectedId !== id)
        : [...current, id]
    );
  }

  async function handleContinue(event) {
    event.preventDefault();
    if (selectedIds.length < 3 || saving) return;

    setError("");
    setSaving(true);

    try {
      // Save topic IDs on the profile so the For You feed can use them.
      await api.put(`/profile/${user._id}`, { interests: selectedIds });
      navigate("/", { replace: true });
    } catch {
      setError("Could not save your interests. Try again.");
      setSaving(false);
    }
  }

  return (
    <main className="interests-page">
      <h1>Select Your Interests</h1>
      <p>Pick the topics you want to see on Orbit.</p>

      <form onSubmit={handleContinue}>
        <div className="interests-summary">
          <span id="topic-instructions">Select at least 3 topics</span>
          <span aria-live="polite">{selectedIds.length} selected</span>
        </div>

        {loading && <p role="status">Loading topics…</p>}
        {!loading && !error && topics.length === 0 && <p>No topics available yet.</p>}

        <div className="interests-grid" role="group" aria-labelledby="topic-instructions">
          {topics.map((topic) => (
            <button
              key={topic._id}
              type="button"
              dir="auto"
              aria-pressed={selectedIds.includes(topic._id)}
              disabled={saving}
              onClick={() => toggleTopic(topic._id)}
            >
              {topic.name}
            </button>
          ))}
        </div>

        {error && <p role="alert">{error}</p>}

        <button
          className="interests-continue"
          type="submit"
          disabled={selectedIds.length < 3 || saving}
        >
          {saving ? "Saving…" : "Continue"}
        </button>
      </form>
    </main>
  );
}

export default InterestsPage;