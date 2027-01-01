import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router";
import { useAuth } from "../../auth/hooks/useAuth";
import {
  downloadDocument,
  getDocuments,
  uploadDocument,
} from "../services/documents.api";
import "./documents.scss";

function formatFileSize(size) {
  if (size < 1024 * 1024) {
    return `${Math.max(1, Math.round(size / 1024))} KB`;
  }
  return `${(size / (1024 * 1024)).toFixed(1)} MB`;
}

function getErrorMessage(error, fallback) {
  return error.response?.data?.message || fallback;
}

export default function Documents() {
  const { user, handleLogout } = useAuth();
  const navigate = useNavigate();
  const fileInput = useRef(null);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [file, setFile] = useState(null);
  const [documents, setDocuments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [downloadingId, setDownloadingId] = useState(null);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    let active = true;

    getDocuments()
      .then((items) => {
        if (active) setDocuments(items);
      })
      .catch((requestError) => {
        if (active) {
          setError(getErrorMessage(requestError, "Could not load your PDFs."));
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setSuccess("");

    if (!file) {
      setError("Choose a PDF file before saving.");
      return;
    }

    setSaving(true);
    try {
      const savedDocument = await uploadDocument({ title, description, file });
      setDocuments((currentDocuments) => [savedDocument, ...currentDocuments]);
      setTitle("");
      setDescription("");
      setFile(null);
      if (fileInput.current) fileInput.current.value = "";
      setSuccess("Your PDF and information have been saved.");
    } catch (requestError) {
      setError(getErrorMessage(requestError, "Could not save your PDF."));
    } finally {
      setSaving(false);
    }
  }

  async function handleDownload(document) {
    const documentId = document.id || document._id;
    setError("");
    setDownloadingId(documentId);
    try {
      await downloadDocument(documentId, document.fileName);
    } catch (requestError) {
      setError(getErrorMessage(requestError, "Could not download this PDF."));
    } finally {
      setDownloadingId(null);
    }
  }

  async function handleSignOut() {
    await handleLogout();
    navigate("/login");
  }

  return (
    <main className="documents-page">
      <header className="documents-header">
        <a className="documents-brand" href="/documents">
          <span aria-hidden="true">✦</span> imagine
        </a>
        <div className="documents-account">
          <span>{user?.username || "Your library"}</span>
          <button type="button" onClick={handleSignOut}>
            Sign out
          </button>
        </div>
      </header>

      <div className="documents-main">
        <section className="documents-intro">
          <span className="documents-eyebrow">YOUR PRIVATE LIBRARY</span>
          <h1>Keep your important PDFs close.</h1>
          <p>
            Add a document with a title and notes. Your files are saved to your
            account and only visible to you.
          </p>
        </section>

        <section className="documents-layout">
          <form className="document-form" onSubmit={handleSubmit}>
            <div className="document-section-heading">
              <span className="document-icon" aria-hidden="true">＋</span>
              <div>
                <h2>Add a PDF</h2>
                <p>Save a file and a little context for later.</p>
              </div>
            </div>

            <label className="document-field">
              <span>Title</span>
              <input
                type="text"
                value={title}
                onChange={(event) => setTitle(event.target.value)}
                placeholder="e.g. Product research"
                maxLength={120}
                required
              />
            </label>

            <label className="document-field">
              <span>Notes <small>Optional</small></span>
              <textarea
                value={description}
                onChange={(event) => setDescription(event.target.value)}
                placeholder="What should you remember about this document?"
                maxLength={2000}
                rows={4}
              />
            </label>

            <label className={`document-dropzone${file ? " has-file" : ""}`}>
              <input
                ref={fileInput}
                type="file"
                accept="application/pdf,.pdf"
                onChange={(event) => {
                  setFile(event.target.files?.[0] || null);
                  setError("");
                }}
              />
              <span className="upload-symbol" aria-hidden="true">↑</span>
              <strong>{file ? file.name : "Choose a PDF to upload"}</strong>
              <span>
                {file
                  ? `${formatFileSize(file.size)} · Click to change`
                  : "PDF format · Up to 10 MB"}
              </span>
            </label>

            {error && <p className="document-message error" role="alert">{error}</p>}
            {success && (
              <p className="document-message success" role="status">{success}</p>
            )}

            <button
              className="document-submit"
              type="submit"
              disabled={saving}
            >
              {saving ? "Saving PDF..." : "Save to my library"}
              {!saving && <span aria-hidden="true">→</span>}
            </button>
          </form>

          <section className="document-library" aria-labelledby="library-title">
            <div className="library-heading">
              <div>
                <span className="documents-eyebrow">SAVED DOCUMENTS</span>
                <h2 id="library-title">Your library</h2>
              </div>
              <span className="document-count">{documents.length}</span>
            </div>

            {loading ? (
              <p className="library-state">Loading your PDFs...</p>
            ) : documents.length === 0 ? (
              <div className="library-empty">
                <span aria-hidden="true">▤</span>
                <strong>Your library is empty</strong>
                <p>Upload your first PDF and it will appear here.</p>
              </div>
            ) : (
              <ul className="document-list">
                {documents.map((document) => (
                  <li
                    className="document-item"
                    key={document.id || document._id}
                  >
                    <span className="pdf-badge" aria-hidden="true">PDF</span>
                    <div className="document-info">
                      <h3>{document.title}</h3>
                      {document.description && <p>{document.description}</p>}
                      <span>
                        {formatFileSize(document.fileSize)} ·{" "}
                        {new Date(document.createdAt).toLocaleDateString()}
                      </span>
                    </div>
                    <button
                      className="document-download"
                      type="button"
                      onClick={() => handleDownload(document)}
                      disabled={downloadingId === (document.id || document._id)}
                      aria-label={`Download ${document.title}`}
                    >
                      {downloadingId === (document.id || document._id)
                        ? "..."
                        : "↓"}
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </section>
        </section>
      </div>
    </main>
  );
}
