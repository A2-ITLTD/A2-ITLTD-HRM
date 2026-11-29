"use client";

import React, { useEffect, useState } from "react";
import { useAuth } from "@/context/AuthContext";
import {
  ArrowDown,
  ArrowUp,
  Eye,
  EyeOff,
  Pencil,
  Plus,
  Save,
  Trash2,
  X,
} from "lucide-react";
import toast from "react-hot-toast";
import {
  Badge,
  Button,
  Card,
  EmptyState,
  Input,
  PageHeader,
} from "@/components/dashboard/ui";

const API = process.env.NEXT_PUBLIC_API_URL;
const EMPTY = { question: "", answer: "" };

export default function ChatbotPage() {
  const { token, isAdmin, isModerator } = useAuth();
  const [faqs, setFaqs] = useState([]);
  const [form, setForm] = useState(EMPTY);
  const [editing, setEditing] = useState(null);
  const [editForm, setEditForm] = useState(EMPTY);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const headers = () => ({
    "Content-Type": "application/json",
    Authorization: `Bearer ${token}`,
  });

  const fetchFaqs = async () => {
    try {
      const response = await fetch(`${API}/api/chatbot-faqs/admin/all`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!response.ok) throw new Error("Could not load chatbot questions");
      const data = await response.json();
      setFaqs(Array.isArray(data.faqs) ? data.faqs : []);
    } catch (error) {
      toast.error(error.message || "Could not load chatbot questions");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (token && (isAdmin || isModerator)) {
      Promise.resolve().then(fetchFaqs);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token, isAdmin, isModerator]);

  const handleAdd = async () => {
    if (!form.question.trim() || !form.answer.trim()) {
      toast.error("Add both a question and an answer");
      return;
    }
    setSaving(true);
    try {
      const response = await fetch(`${API}/api/chatbot-faqs`, {
        method: "POST",
        headers: headers(),
        body: JSON.stringify({ ...form, order: faqs.length }),
      });
      if (!response.ok) throw new Error("Could not save the question");
      setForm(EMPTY);
      toast.success("Question added.");
      await fetchFaqs();
    } catch (error) {
      toast.error(error.message || "Could not save the question");
    } finally {
      setSaving(false);
    }
  };

  const handleSaveEdit = async (faq) => {
    if (!editForm.question.trim() || !editForm.answer.trim()) {
      toast.error("Add both a question and an answer");
      return;
    }
    setSaving(true);
    try {
      const response = await fetch(`${API}/api/chatbot-faqs/${faq._id}`, {
        method: "PUT",
        headers: headers(),
        body: JSON.stringify(editForm),
      });
      if (!response.ok) throw new Error("Could not update the question");
      setEditing(null);
      toast.success("Question updated.");
      await fetchFaqs();
    } catch (error) {
      toast.error(error.message || "Could not update the question");
    } finally {
      setSaving(false);
    }
  };

  const handleToggle = async (faq) => {
    try {
      const response = await fetch(`${API}/api/chatbot-faqs/${faq._id}`, {
        method: "PUT",
        headers: headers(),
        body: JSON.stringify({ isActive: !faq.isActive }),
      });
      if (!response.ok) throw new Error("Could not update visibility");
      await fetchFaqs();
    } catch (error) {
      toast.error(error.message || "Could not update visibility");
    }
  };

  const handleDelete = async (faq) => {
    if (!window.confirm("Delete this chatbot question?")) return;
    try {
      const response = await fetch(`${API}/api/chatbot-faqs/${faq._id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!response.ok) throw new Error("Could not delete the question");
      toast.success("Question deleted.");
      await fetchFaqs();
    } catch (error) {
      toast.error(error.message || "Could not delete the question");
    }
  };

  const handleMove = async (index, direction) => {
    const target = index + direction;
    if (target < 0 || target >= faqs.length) return;
    const reordered = [...faqs];
    [reordered[index], reordered[target]] = [reordered[target], reordered[index]];
    setFaqs(reordered);
    await Promise.all(
      reordered.map((faq, position) =>
        fetch(`${API}/api/chatbot-faqs/${faq._id}`, {
          method: "PUT",
          headers: headers(),
          body: JSON.stringify({ order: position }),
        }),
      ),
    );
  };

  const answerClass =
    "w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-[#2563eb] focus:ring-2 focus:ring-blue-500/15";

  return (
    <>
      <PageHeader
        title="Chatbot"
        description="Add the questions and answers the floating chat assistant uses. The order below is also the order of the quick-reply buttons."
      />

      <Card
        title="Add a question"
        description="Write the question as visitors might ask it, then give a short, clear answer."
      >
        <div className="grid gap-4">
          <Input
            id="chatbot-question"
            label="Question"
            value={form.question}
            onChange={(event) => setForm({ ...form, question: event.target.value })}
            placeholder="e.g. Do you build eCommerce websites?"
          />
          <div>
            <label
              htmlFor="chatbot-answer"
              className="mb-1.5 block text-sm font-medium text-slate-700"
            >
              Answer
            </label>
            <textarea
              id="chatbot-answer"
              rows={3}
              value={form.answer}
              onChange={(event) => setForm({ ...form, answer: event.target.value })}
              className={answerClass}
              placeholder="Yes, we build Shopify, Magento and custom online stores."
            />
          </div>
          <div>
            <Button icon={Plus} onClick={handleAdd} disabled={saving}>
              {saving ? "Saving..." : "Add question"}
            </Button>
          </div>
        </div>
      </Card>

      <Card
        title="Questions"
        description="Hide a question to remove it from the chat without deleting it."
        actions={
          <>
            <Badge tone="blue">{faqs.filter((faq) => faq.isActive).length} visible</Badge>
            <Badge tone="slate">{faqs.length} total</Badge>
          </>
        }
      >
        {loading ? (
          <p className="py-10 text-center text-sm text-slate-500">Loading…</p>
        ) : faqs.length === 0 ? (
          <EmptyState
            title="No questions yet"
            description="Add a question above to teach the chat assistant."
          />
        ) : (
          <div className="space-y-3">
            {faqs.map((faq, index) => (
              <div
                key={faq._id}
                className={`rounded-xl border p-4 ${
                  faq.isActive
                    ? "border-slate-200 bg-white"
                    : "border-slate-200 bg-slate-50 opacity-70"
                }`}
              >
                {editing === faq._id ? (
                  <div className="grid gap-3">
                    <Input
                      id={`edit-q-${faq._id}`}
                      label="Question"
                      value={editForm.question}
                      onChange={(event) =>
                        setEditForm({ ...editForm, question: event.target.value })
                      }
                    />
                    <textarea
                      rows={3}
                      value={editForm.answer}
                      onChange={(event) =>
                        setEditForm({ ...editForm, answer: event.target.value })
                      }
                      className={answerClass}
                    />
                    <div className="flex flex-wrap gap-2">
                      <Button
                        icon={Save}
                        size="sm"
                        onClick={() => handleSaveEdit(faq)}
                        disabled={saving}
                      >
                        Save
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        icon={X}
                        onClick={() => setEditing(null)}
                      >
                        Cancel
                      </Button>
                    </div>
                  </div>
                ) : (
                  <>
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-slate-900">
                          {faq.question}
                        </p>
                        <p className="mt-1 whitespace-pre-line text-sm text-slate-600">
                          {faq.answer}
                        </p>
                      </div>
                      <Badge tone={faq.isActive ? "blue" : "slate"}>
                        {faq.isActive ? "Visible" : "Hidden"}
                      </Badge>
                    </div>
                    <div className="mt-3 flex flex-wrap gap-2">
                      <Button
                        variant="secondary"
                        size="sm"
                        icon={Pencil}
                        onClick={() => {
                          setEditing(faq._id);
                          setEditForm({ question: faq.question, answer: faq.answer });
                        }}
                      >
                        Edit
                      </Button>
                      <Button
                        variant="secondary"
                        size="sm"
                        icon={faq.isActive ? EyeOff : Eye}
                        onClick={() => handleToggle(faq)}
                      >
                        {faq.isActive ? "Hide" : "Show"}
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        icon={ArrowUp}
                        onClick={() => handleMove(index, -1)}
                        disabled={index === 0}
                        aria-label="Move up"
                      />
                      <Button
                        variant="ghost"
                        size="sm"
                        icon={ArrowDown}
                        onClick={() => handleMove(index, 1)}
                        disabled={index === faqs.length - 1}
                        aria-label="Move down"
                      />
                      <Button
                        variant="ghost"
                        size="sm"
                        icon={Trash2}
                        onClick={() => handleDelete(faq)}
                        aria-label="Delete"
                      />
                    </div>
                  </>
                )}
              </div>
            ))}
          </div>
        )}
      </Card>
    </>
  );
}
