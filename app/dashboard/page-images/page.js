"use client";

import React, { useEffect, useState } from "react";
import { useAuth } from "@/context/AuthContext";
import toast from "react-hot-toast";
import { Button, Card, PageHeader } from "@/components/dashboard/ui";
import ImageUploadFactory from "../components/forms/ImageUploadFactory";
import { DEFAULT_PAGE_IMAGES } from "@/lib/api/pageImages";

const API = process.env.NEXT_PUBLIC_API_URL;

const FIELDS = [
  {
    key: "careersHero",
    label: "Careers hero banner",
    hint: "Wide image used on the right side of the hero (desktop) and above the text (mobile). Right-weighted subjects work best.",
  },
  {
    key: "careersSharedProgress",
    label: "Careers — Different skills. Shared progress.",
    hint: "Used in the 'Life at A2IT' section. A roughly 4:3 image works best.",
  },
  {
    key: "aboutHero",
    label: "About hero banner",
    hint: "Full-width banner. Keep the subject right of centre because the left side is covered by a gradient.",
  },
  {
    key: "aboutTeamPortrait",
    label: "About left-side team image",
    hint: "Shown beside our mission. A near-square image works best.",
  },
  {
    key: "homeWhoWeAreImage",
    label: "Home — Who we are image",
    hint: "Single image shown on the left of the 'Who we are' section. Landscape works best.",
  },
];

const emptyForm = FIELDS.reduce(
  (acc, field) => ({
    ...acc,
    [field.key]: "",
    [`${field.key}PublicId`]: "",
  }),
  {},
);

export default function PageImagesPage() {
  const { token, isAdmin, isModerator } = useAuth();
  const [form, setForm] = useState(emptyForm);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    let active = true;
    fetch(`${API}/api/page-images`)
      .then((response) => (response.ok ? response.json() : null))
      .then((data) => {
        if (!active) return;
        if (data?.images) {
          setForm((current) => ({ ...current, ...data.images }));
        }
      })
      .catch(() => {})
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const setField = (key, value) =>
    setForm((current) => ({ ...current, [key]: value }));

  const handleSave = async (event) => {
    event.preventDefault();
    setSaving(true);
    try {
      const response = await fetch(`${API}/api/page-images`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(form),
      });
      if (!response.ok) throw new Error("Failed to save page images");
      toast.success("Page images saved.");
    } catch (error) {
      toast.error("Could not save page images.");
    } finally {
      setSaving(false);
    }
  };

  if (!isAdmin && !isModerator) {
    return (
      <Card>
        <p className="py-10 text-center text-sm text-slate-600">
          Access denied. Admin or moderator only.
        </p>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      <PageHeader
        breadcrumb={["Dashboard", "Site", "Page Images"]}
        title="Page Images"
        description="Replace banner and section images used on the Home, Careers and About pages."
      />

      {loading ? (
        <Card>
          <p className="py-10 text-center text-sm text-slate-500">Loading…</p>
        </Card>
      ) : (
        <form className="space-y-5" onSubmit={handleSave}>
          {FIELDS.map((field) => (
            <Card
              key={field.key}
              title={field.label}
              description={field.hint}
            >
              <ImageUploadFactory
                type="pages"
                label={`${field.label} image`}
                currentImage={form[field.key] || DEFAULT_PAGE_IMAGES[field.key]}
                onUploaded={(data) => {
                  setField(field.key, data.url);
                  setField(`${field.key}PublicId`, data.publicId);
                }}
                onImageUploaded={(url) => setField(field.key, url)}
              />
              {form[field.key] ? (
                <p className="mt-3 break-all text-xs text-slate-500">
                  {form[field.key]}
                </p>
              ) : null}
            </Card>
          ))}

          <div className="flex flex-wrap gap-2">
            <Button type="submit" disabled={saving}>
              {saving ? "Saving…" : "Save changes"}
            </Button>
          </div>
        </form>
      )}
    </div>
  );
}
