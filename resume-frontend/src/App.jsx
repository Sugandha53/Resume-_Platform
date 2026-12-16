import { useEffect, useMemo, useState } from "react";
import { FilePlus2, FileText, LogOut, Pencil, Plus, Trash2, Download, Eye } from "lucide-react";
import { jsPDF } from "jspdf";
import { apiRequest } from "./api";
import "./App.css";

const emptyResume = () => ({
  title: "My Resume",
  fullName: "",
  email: "",
  phone: "",
  summary: "",
  education: [{ institution: "", degree: "", startYear: "", endYear: "" }],
  experience: [{ company: "", role: "", startDate: "", endDate: "", description: "" }],
  skills: []
});

function AuthScreen({ onAuth }) {
  const [mode, setMode] = useState("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(event) {
    event.preventDefault();
    setError("");
    setBusy(true);
    try {
      const data = await apiRequest(`/auth/${mode}`, {
        method: "POST",
        body: JSON.stringify({ name, email, password })
      });
      onAuth(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="auth-page">
      <section className="auth-card">
        <div className="brand-mark"><FileText size={25} /></div>
        <p className="eyebrow">CAREER DOCUMENTS, SIMPLIFIED</p>
        <h1>{mode === "login" ? "Welcome back" : "Create your account"}</h1>
        <p className="muted">Build a polished resume and keep every version in one place.</p>
        <form onSubmit={submit} className="stack">
          {mode === "signup" && (
            <label>Full name<input value={name} onChange={e => setName(e.target.value)} required placeholder="Your name" /></label>
          )}
          <label>Email address<input type="email" value={email} onChange={e => setEmail(e.target.value)} required placeholder="you@example.com" /></label>
          <label>Password<input type="password" value={password} onChange={e => setPassword(e.target.value)} required minLength={8} placeholder="At least 8 characters" /></label>
          {error && <p className="error">{error}</p>}
          <button className="primary wide" disabled={busy}>{busy ? "Please wait..." : mode === "login" ? "Log in" : "Create account"}</button>
        </form>
        <p className="switch-auth">
          {mode === "login" ? "New here?" : "Already have an account?"}{" "}
          <button className="text-button" onClick={() => { setMode(mode === "login" ? "signup" : "login"); setError(""); }}>
            {mode === "login" ? "Create an account" : "Log in"}
          </button>
        </p>
      </section>
    </main>
  );
}

function ResumeForm({ initial, onSave, onCancel, saving }) {
  const [form, setForm] = useState(() => ({
    ...emptyResume(),
    ...initial,
    education: initial?.education?.length ? initial.education : emptyResume().education,
    experience: initial?.experience?.length ? initial.experience : emptyResume().experience,
    skillsText: (initial?.skills || []).join(", ")
  }));
  const [error, setError] = useState("");

  function update(field, value) {
    setForm(current => ({ ...current, [field]: value }));
  }
  function updateRow(section, index, field, value) {
    setForm(current => ({
      ...current,
      [section]: current[section].map((row, i) => i === index ? { ...row, [field]: value } : row)
    }));
  }
  function addRow(section) {
    const blank = section === "education"
      ? { institution: "", degree: "", startYear: "", endYear: "" }
      : { company: "", role: "", startDate: "", endDate: "", description: "" };
    setForm(current => ({ ...current, [section]: [...current[section], blank] }));
  }
  function removeRow(section, index) {
    setForm(current => ({ ...current, [section]: current[section].filter((_, i) => i !== index) }));
  }
  function submit(event) {
    event.preventDefault();
    if (!form.fullName.trim() || !form.email.trim()) {
      setError("Full name and email are required.");
      return;
    }
    const { skillsText, ...data } = form;
    data.skills = skillsText.split(",").map(s => s.trim()).filter(Boolean);
    onSave(data);
  }

  return (
    <form className="editor" onSubmit={submit}>
      <div className="editor-heading">
        <div><p className="eyebrow">RESUME EDITOR</p><h2>{initial?._id ? "Edit resume" : "Create a resume"}</h2></div>
        <button type="button" className="secondary" onClick={onCancel}>Back to dashboard</button>
      </div>
      {error && <p className="error">{error}</p>}
      <section className="form-section">
        <h3>Basic information</h3>
        <div className="field-grid">
          <label>Resume title<input value={form.title} onChange={e => update("title", e.target.value)} placeholder="e.g. Software Engineer Resume" /></label>
          <label>Full name *<input value={form.fullName} onChange={e => update("fullName", e.target.value)} required /></label>
          <label>Email *<input type="email" value={form.email} onChange={e => update("email", e.target.value)} required /></label>
          <label>Phone<input value={form.phone} onChange={e => update("phone", e.target.value)} /></label>
        </div>
        <label>Professional summary<textarea rows="4" value={form.summary} onChange={e => update("summary", e.target.value)} placeholder="A short introduction about your experience and strengths..." /></label>
      </section>

      <section className="form-section">
        <div className="section-title"><h3>Education</h3><button type="button" className="small secondary" onClick={() => addRow("education")}><Plus size={15}/> Add education</button></div>
        {form.education.map((item, index) => (
          <div className="repeat-card" key={index}>
            <div className="repeat-head"><strong>Education {index + 1}</strong>{form.education.length > 1 && <button type="button" className="icon-button" onClick={() => removeRow("education", index)}><Trash2 size={16}/></button>}</div>
            <div className="field-grid">
              <label>Institution<input value={item.institution || ""} onChange={e => updateRow("education", index, "institution", e.target.value)} /></label>
              <label>Degree<input value={item.degree || ""} onChange={e => updateRow("education", index, "degree", e.target.value)} /></label>
              <label>Start year<input value={item.startYear || ""} onChange={e => updateRow("education", index, "startYear", e.target.value)} /></label>
              <label>End year<input value={item.endYear || ""} onChange={e => updateRow("education", index, "endYear", e.target.value)} /></label>
            </div>
          </div>
        ))}
      </section>

      <section className="form-section">
        <div className="section-title"><h3>Experience</h3><button type="button" className="small secondary" onClick={() => addRow("experience")}><Plus size={15}/> Add experience</button></div>
        {form.experience.map((item, index) => (
          <div className="repeat-card" key={index}>
            <div className="repeat-head"><strong>Experience {index + 1}</strong>{form.experience.length > 1 && <button type="button" className="icon-button" onClick={() => removeRow("experience", index)}><Trash2 size={16}/></button>}</div>
            <div className="field-grid">
              <label>Company<input value={item.company || ""} onChange={e => updateRow("experience", index, "company", e.target.value)} /></label>
              <label>Job role<input value={item.role || ""} onChange={e => updateRow("experience", index, "role", e.target.value)} /></label>
              <label>Start date<input value={item.startDate || ""} onChange={e => updateRow("experience", index, "startDate", e.target.value)} /></label>
              <label>End date<input value={item.endDate || ""} onChange={e => updateRow("experience", index, "endDate", e.target.value)} /></label>
            </div>
            <label>Description<textarea rows="3" value={item.description || ""} onChange={e => updateRow("experience", index, "description", e.target.value)} /></label>
          </div>
        ))}
      </section>

      <section className="form-section">
        <h3>Skills</h3>
        <label>Skills (separate with commas)<textarea rows="3" value={form.skillsText} onChange={e => update("skillsText", e.target.value)} placeholder="Linux, AWS, Docker, Git, CI/CD" /></label>
      </section>
      <div className="form-actions">
        <button type="button" className="secondary" onClick={onCancel}>Cancel</button>
        <button className="primary" disabled={saving}>{saving ? "Saving..." : "Save resume"}</button>
      </div>
    </form>
  );
}

function ResumePreview({ resume, onClose }) {
  function downloadPdf() {
    const pdf = new jsPDF();
    let y = 18;
    const pageWidth = pdf.internal.pageSize.getWidth();
    const margin = 18;
    const maxWidth = pageWidth - margin * 2;

    function heading(text) {
      if (y > 265) { pdf.addPage(); y = 18; }
      pdf.setFont("helvetica", "bold");
      pdf.setFontSize(12);
      pdf.text(text.toUpperCase(), margin, y);
      y += 7;
      pdf.setDrawColor(190);
      pdf.line(margin, y - 3, pageWidth - margin, y - 3);
    }
    function paragraph(text, size = 10) {
      if (!text) return;
      pdf.setFont("helvetica", "normal");
      pdf.setFontSize(size);
      const lines = pdf.splitTextToSize(String(text), maxWidth);
      if (y + lines.length * 5 > 280) { pdf.addPage(); y = 18; }
      pdf.text(lines, margin, y);
      y += lines.length * 5 + 3;
    }

    pdf.setFont("helvetica", "bold");
    pdf.setFontSize(20);
    pdf.text(resume.fullName || "Your Name", margin, y);
    y += 9;
    paragraph([resume.email, resume.phone].filter(Boolean).join(" | "), 9);
    if (resume.summary) { heading("Profile"); paragraph(resume.summary); }
    if (resume.education?.some(e => e.institution || e.degree)) {
      heading("Education");
      resume.education.forEach(e => paragraph([e.degree, e.institution, [e.startYear, e.endYear].filter(Boolean).join(" - ")].filter(Boolean).join(" | ")));
    }
    if (resume.experience?.some(e => e.company || e.role || e.description)) {
      heading("Experience");
      resume.experience.forEach(e => {
        paragraph([e.role, e.company, [e.startDate, e.endDate].filter(Boolean).join(" - ")].filter(Boolean).join(" | "));
        paragraph(e.description);
      });
    }
    if (resume.skills?.length) { heading("Skills"); paragraph(resume.skills.join(", ")); }
    pdf.save(`${(resume.fullName || "resume").replace(/[^a-z0-9_-]/gi, "_")}_resume.pdf`);
  }

  return (
    <div className="preview-wrap">
      <div className="preview-toolbar">
        <button className="secondary" onClick={onClose}>Close preview</button>
        <button className="primary" onClick={downloadPdf}><Download size={16}/> Download PDF</button>
      </div>
      <article className="paper">
        <header className="paper-header">
          <h1>{resume.fullName || "Your Name"}</h1>
          <p>{[resume.email, resume.phone].filter(Boolean).join("  •  ")}</p>
        </header>
        {resume.summary && <section><h3>Profile</h3><p>{resume.summary}</p></section>}
        <section><h3>Education</h3>{resume.education?.map((e, i) => <div className="paper-item" key={i}><strong>{e.degree}</strong><p>{e.institution}</p><small>{[e.startYear, e.endYear].filter(Boolean).join(" - ")}</small></div>)}</section>
        <section><h3>Experience</h3>{resume.experience?.map((e, i) => <div className="paper-item" key={i}><strong>{e.role}</strong><p>{e.company} {e.startDate || e.endDate ? `· ${[e.startDate, e.endDate].filter(Boolean).join(" - ")}` : ""}</p><p>{e.description}</p></div>)}</section>
        <section><h3>Skills</h3><p>{resume.skills?.join(" • ")}</p></section>
      </article>
    </div>
  );
}

export default function App() {
  const [session, setSession] = useState(() => {
    try { return JSON.parse(localStorage.getItem("resumeSession")) || null; }
    catch { return null; }
  });
  const [resumes, setResumes] = useState([]);
  const [view, setView] = useState("dashboard");
  const [editing, setEditing] = useState(null);
  const [previewing, setPreviewing] = useState(null);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const token = session?.token;

  async function loadResumes() {
    if (!token) return;
    try {
      const data = await apiRequest("/resume", { token });
      setResumes(data);
      setError("");
    } catch (err) {
      setError(err.message);
    }
  }

  useEffect(() => {
    if (token) loadResumes();
  }, [token]);

  function handleAuth(data) {
    localStorage.setItem("resumeSession", JSON.stringify(data));
    setSession(data);
    setView("dashboard");
  }

  function logout() {
    localStorage.removeItem("resumeSession");
    setSession(null);
    setResumes([]);
    setEditing(null);
    setPreviewing(null);
  }

  async function saveResume(data) {
    setBusy(true);
    setError("");
    setMessage("");
    try {
      const isEditing = Boolean(editing?._id);
      const saved = await apiRequest(isEditing ? `/resume/${editing._id}` : "/resume", {
        token,
        method: isEditing ? "PUT" : "POST",
        body: JSON.stringify(data)
      });
      setMessage(isEditing ? "Resume updated." : "Resume created.");
      setEditing(null);
      setView("dashboard");
      await loadResumes();
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  async function deleteResume(id) {
    if (!window.confirm("Delete this resume? This cannot be undone.")) return;
    try {
      await apiRequest(`/resume/${id}`, { token, method: "DELETE" });
      setMessage("Resume deleted.");
      await loadResumes();
    } catch (err) {
      setError(err.message);
    }
  }

  if (!session) return <AuthScreen onAuth={handleAuth} />;

  if (previewing) {
    return <div className="app-shell"><ResumePreview resume={previewing} onClose={() => setPreviewing(null)} /></div>;
  }

  return (
    <div className="app-shell">
      <header className="topbar">
        <a className="brand" href="#" onClick={e => { e.preventDefault(); setView("dashboard"); setEditing(null); }}><span className="brand-mark"><FileText size={20}/></span> Resume Studio</a>
        <div className="topbar-right"><span className="user-name">{session.user?.name}</span><button className="logout-button" onClick={logout}><LogOut size={16}/> Log out</button></div>
      </header>

      <main className="main-content">
        {view === "editor" ? (
          <ResumeForm initial={editing} onSave={saveResume} onCancel={() => { setView("dashboard"); setEditing(null); }} saving={busy} />
        ) : (
          <>
            <div className="dashboard-heading">
              <div><p className="eyebrow">YOUR WORKSPACE</p><h1>Your resumes</h1><p className="muted">Create, edit and download your career documents.</p></div>
              <button className="primary" onClick={() => { setEditing(null); setView("editor"); }}><FilePlus2 size={17}/> New resume</button>
            </div>
            {message && <p className="success">{message}</p>}
            {error && <p className="error">{error}</p>}
            {resumes.length === 0 ? (
              <div className="empty-state"><div className="empty-icon"><FileText size={28}/></div><h2>No resumes yet</h2><p className="muted">Create your first resume to get started.</p><button className="primary" onClick={() => { setEditing(null); setView("editor"); }}><Plus size={17}/> Create resume</button></div>
            ) : (
              <div className="resume-grid">
                {resumes.map(resume => (
                  <article className="resume-card" key={resume._id}>
                    <div className="resume-card-icon"><FileText size={22}/></div>
                    <h2>{resume.title || "My Resume"}</h2>
                    <p className="muted">{resume.fullName}</p>
                    <small>Updated {new Date(resume.updatedAt).toLocaleDateString()}</small>
                    <div className="card-actions">
                      <button className="secondary small" onClick={() => setPreviewing(resume)}><Eye size={15}/> Preview</button>
                      <button className="secondary small" onClick={() => { setEditing(resume); setView("editor"); }}><Pencil size={15}/> Edit</button>
                      <button className="danger small" onClick={() => deleteResume(resume._id)}><Trash2 size={15}/> Delete</button>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </>
        )}
      </main>
      <footer className="footer">Resume Studio · Built with React, Express and MongoDB</footer>
    </div>
  );
}
