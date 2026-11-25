"use client";

import React, { useState } from "react";
import {
  ChevronDown,
  ChevronUp,
  Plus,
  Trash2,
  Upload,
} from "lucide-react";
import { useAuth } from "@/context/AuthContext";

const inputClass =
  "w-full px-4 py-3 bg-white border border-slate-200 rounded-xl text-slate-900 shadow-sm focus:border-cyan-400 focus:ring-2 focus:ring-cyan-100 outline-none transition";

const blankItem = (fields) =>
  fields.reduce((acc, field) => ({ ...acc, [field.key]: "" }), {});

export default function ServiceContentFields({ fields = [], content = {}, setContent }) {
  const { token } = useAuth();
  const [uploadingKey, setUploadingKey] = useState(null);

  const setField = (key, value) => setContent({ ...content, [key]: value });

  const setListItem = (fieldKey, index, subKey, value) => {
    const list = [...(content[fieldKey] || [])];
    list[index] = { ...list[index], [subKey]: value };
    setContent({ ...content, [fieldKey]: list });
  };

  const addListItem = (field) =>
    setContent({
      ...content,
      [field.key]: [...(content[field.key] || []), blankItem(field.fields)],
    });

  const removeListItem = (fieldKey, index) =>
    setContent({
      ...content,
      [fieldKey]: (content[fieldKey] || []).filter((_, i) => i !== index),
    });

  const moveListItem = (fieldKey, index, direction) => {
    const list = [...(content[fieldKey] || [])];
    const target = index + direction;
    if (target < 0 || target >= list.length) return;
    [list[index], list[target]] = [list[target], list[index]];
    setContent({ ...content, [fieldKey]: list });
  };

  const handleUpload = async (fieldKey, file, onDone) => {
    if (!file) return;
    try {
      setUploadingKey(fieldKey);
      const body = new FormData();
      body.append("image", file);
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/upload/services`,
        { method: "POST", headers: { Authorization: `Bearer ${token}` }, body },
      );
      const data = await response.json();
      if (response.ok && data.url) onDone(data.url);
    } catch (error) {
      console.error("Upload failed:", error);
    } finally {
      setUploadingKey(null);
    }
  };

  const renderScalar = (field, value, onChange, uploadKey) => {
    if (field.type === "toggle") {
      const enabled = Boolean(value);
      return (
        <button
          type="button"
          onClick={() => onChange(!enabled)}
          aria-pressed={enabled}
          className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition ${
            enabled
              ? "bg-blue-600 text-white hover:bg-blue-700"
              : "bg-slate-200 text-slate-600 hover:bg-slate-300"
          }`}
        >
          <span
            className={`h-2 w-2 rounded-full ${
              enabled ? "bg-white" : "bg-slate-500"
            }`}
          />
          {enabled ? "Visible on page" : "Hidden — click to show"}
        </button>
      );
    }

    if (field.type === "textarea") {
      return (
        <textarea
          rows={3}
          value={value || ""}
          onChange={(event) => onChange(event.target.value)}
          className={inputClass}
        />
      );
    }

    if (field.type === "image") {
      return (
        <div className="flex items-center gap-3">
          {value ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={value}
              alt="preview"
              className="h-20 w-20 rounded-lg border border-slate-200 object-cover"
            />
          ) : (
            <div className="h-20 w-20 rounded-lg border border-slate-200 bg-slate-100" />
          )}
          <div className="flex-1 space-y-2">
            <input
              type="text"
              placeholder="Image URL"
              value={value || ""}
              onChange={(event) => onChange(event.target.value)}
              className={inputClass}
            />
            <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-dashed border-slate-300 px-3 py-2 text-sm text-slate-600 hover:border-[#0066ff]">
              <Upload className="h-4 w-4" />
              {uploadingKey === uploadKey ? "Uploading..." : "Upload"}
              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(event) =>
                  handleUpload(uploadKey, event.target.files?.[0], onChange)
                }
              />
            </label>
          </div>
        </div>
      );
    }

    if (field.type === "badge") {
      return (
        <div className="flex flex-wrap gap-2">
          {(field.options || []).map((option) => {
            const active = value === option.value;
            return (
              <button
                key={option.value}
                type="button"
                aria-pressed={active}
                onClick={() => onChange(active ? "" : option.value)}
                className={`rounded-full border px-4 py-2 text-sm font-medium transition ${
                  active
                    ? "border-blue-600 bg-blue-600 text-white"
                    : "border-slate-200 bg-white text-slate-600 hover:border-blue-300 hover:text-blue-700"
                }`}
              >
                {option.label}
              </button>
            );
          })}
        </div>
      );
    }

    if (field.type === "select") {
      return (
        <select
          value={value || ""}
          onChange={(event) => onChange(event.target.value)}
          className={inputClass}
        >
          <option value="">Select currency</option>
          {(field.options || []).map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      );
    }

    return (
      <input
        type="text"
        value={value || ""}
        onChange={(event) => onChange(event.target.value)}
        className={inputClass}
      />
    );
  };

  return (
    <div className="space-y-4">
      {fields.map((field) => (
        <div
          key={field.key}
          className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
        >
          <label className="mb-3 block text-sm font-semibold text-slate-700">
            {field.label}
          </label>

          {field.type === "list" ? (
            <div className="space-y-4">
              {(content[field.key] || []).map((item, index) => (
                <div
                  key={index}
                  className="rounded-xl border border-slate-200 bg-slate-50 p-4"
                >
                  <div className="mb-3 flex items-center justify-between">
                    <span className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                      {field.itemLabel || "Item"} {index + 1}
                    </span>
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => moveListItem(field.key, index, -1)}
                        className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-200"
                        title="Move up"
                      >
                        <ChevronUp className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => moveListItem(field.key, index, 1)}
                        className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-200"
                        title="Move down"
                      >
                        <ChevronDown className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => removeListItem(field.key, index)}
                        className="rounded-lg p-1.5 text-red-500 hover:bg-red-100"
                        title="Remove"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                  <div className="space-y-3">
                    {field.fields.map((sub) => (
                      <div key={sub.key}>
                        <label className="mb-1 block text-xs font-medium text-slate-500">
                          {sub.label}
                        </label>
                        {renderScalar(
                          sub,
                          item[sub.key],
                          (value) => setListItem(field.key, index, sub.key, value),
                          `${field.key}.${index}.${sub.key}`,
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
              <button
                type="button"
                onClick={() => addListItem(field)}
                className="inline-flex items-center gap-2 rounded-xl border border-dashed border-slate-300 px-4 py-2 text-sm font-medium text-slate-600 hover:border-[#0066ff] hover:text-[#0066ff]"
              >
                <Plus className="h-4 w-4" /> Add {field.itemLabel || "item"}
              </button>
            </div>
          ) : (
            renderScalar(
              field,
              content[field.key],
              (value) => setField(field.key, value),
              field.key,
            )
          )}
        </div>
      ))}
    </div>
  );
}
