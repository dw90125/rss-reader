import React, { useState } from "react";
import { Button, Form, InputGroup, Alert } from "react-bootstrap";
import { Plus, Trash2, Globe } from "lucide-react";
import { useFeeds } from "../../hooks/useFeeds";
import "./Settings.css";

const Settings = () => {
  const { feeds, addFeed, removeFeed } = useFeeds();
  const [newUrl, setNewUrl] = useState("");
  const [error, setError] = useState("");

  const handleAddFeed = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    try {
      new URL(newUrl);

      if (feeds.includes(newUrl)) {
        setError("This feed is already in your list.");
        return;
      }

      addFeed(newUrl);
      setNewUrl("");
    } catch {
      setError("Please enter a valid URL (including http/https).");
    }
  };

  return (
    <div className="py-4">
      <div className="d-flex align-items-center mb-4">
        <h2 className="mb-0 h4">Settings</h2>
      </div>

      <Form onSubmit={handleAddFeed} className="mb-5">
        <InputGroup>
          <Form.Control
            placeholder="https://example.com/rss.xml"
            value={newUrl}
            onChange={(e) => setNewUrl(e.target.value)}
          />
          <Button variant="primary" type="submit" disabled={!newUrl}>
            <Plus size={18} className="me-1" /> Add
          </Button>
        </InputGroup>
        {error && <div className="text-danger mt-2 small">{error}</div>}
      </Form>

      <h5 className="mb-3">Tracked Feeds</h5>
      {feeds.length === 0 ? (
        <Alert variant="info" className="text-center py-5">
          <Globe size={48} className="mb-3 opacity-50" />
          <p className="mb-0 text-muted">
            No feeds tracked yet. Add your first RSS URL above!
          </p>
        </Alert>
      ) : (
        <div className="d-flex flex-column gap-2">
          {feeds.map((url) => (
            <div
              key={url}
              className="d-flex justify-content-between align-items-center p-3 border rounded bg-white shadow-sm"
            >
              <span className="text-truncate me-3" title={url}>
                {url}
              </span>
              <Button
                variant="outline-danger"
                size="sm"
                onClick={() => removeFeed(url)}
                className="flex-shrink-0"
              >
                <Trash2 size={16} />
              </Button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Settings;
