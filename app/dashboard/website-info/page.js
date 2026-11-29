"use client";

import React, { useEffect, useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { Card, Input, PageHeader, Button } from "@/components/dashboard/ui";
import toast from "react-hot-toast";
import ImageUploadFactory from "../components/forms/ImageUploadFactory";

const EMPTY = {
  siteName: "",
  description: "",
  logo: "",
  logoPublicId: "",
  favicon: "",
  faviconPublicId: "",
  email: "",
  phone: "",
  whatsapp: "",
  address: "",
  latitude: "",
  longitude: "",
  social: {
    facebook: "",
    twitter: "",
    linkedin: "",
    instagram: "",
    youtube: "",
  },
};

const SOCIAL_KEYS = Object.keys(EMPTY.social);

export default function WebsiteInfoPage() {
  const { token, isAdmin, isModerator } = useAuth();
  const [form, setForm] = useState(EMPTY);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const canEdit = isAdmin || isModerator;

  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const res = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL}/api/site-settings`,
        );
        if (res.ok) {
          const data = await res.json();
          if (active && data.settings) {
            setForm({
              ...EMPTY,
              ...data.settings,
              social: {
                ...EMPTY.social,
                ...(data.settings.social || {}),
              },
            });
          }
        }
      } catch (err) {
        console.error("Failed to load site settings:", err);
      } finally {
        if (active) setLoading(false);
      }
    })();
    return () => {
      active = false;
    };
  }, []);

  const set = (field, value) => setForm((current) => ({ ...current, [field]: value }));
  const setSocial = (field, value) =>
    setForm((current) => ({
      ...current,
      social: { ...current.social, [field]: value },
    }));

  const handleSave = async (event) => {
    event.preventDefault();

    const latitude = Number(form.latitude);
    const longitude = Number(form.longitude);
    if (
      !Number.isFinite(latitude) ||
      latitude < -90 ||
      latitude > 90 ||
      !Number.isFinite(longitude) ||
      longitude < -180 ||
      longitude > 180
    ) {
      toast.error(
        "Invalid map coordinates. Latitude must be -90 to 90, longitude -180 to 180.",
      );
      return;
    }

    setSaving(true);

    try {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/site-settings`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify(form),
        },
      );
      const data = await res.json();
      if (res.ok) {
        toast.success("Website info saved successfully.");
      } else {
        toast.error(data.message || "Failed to save");
      }
    } catch (err) {
      toast.error("Failed to save website info");
    } finally {
      setSaving(false);
    }
  };

  if (!canEdit) {
    return (
      <Card>
        <p className="py-10 text-center text-sm text-slate-600">
          Access denied. Admin or moderator only.
        </p>
      </Card>
    );
  }

  const mapUrl = form.latitude && form.longitude
    ? `https://www.google.com/maps?q=${form.latitude},${form.longitude}`
    : null;

  return (
    <form onSubmit={handleSave} className="space-y-6">
      <PageHeader
        breadcrumb={["Dashboard", "Site", "Website Info"]}
        title="Website Info"
        description="Manage your brand, contact details and social links. Changes appear across the public website."
      />

      {loading ? (
        <Card>
          <p className="py-10 text-center text-sm text-slate-500">Loading…</p>
        </Card>
      ) : (
        <>
          <Card
            title="Brand"
            description="The logo appears in the navbar and footer. The favicon appears in the browser tab."
          >
            <div className="grid gap-6 lg:grid-cols-[1fr_auto_auto]">
              <div className="space-y-4">
                <Input
                  id="site-name"
                  label="Website name"
                  value={form.siteName}
                  onChange={(event) => set("siteName", event.target.value)}
                  placeholder="A2IT Ltd"
                />
                <div>
                  <label
                    htmlFor="site-description"
                    className="mb-1.5 block text-sm font-medium text-slate-700"
                  >
                    Description
                  </label>
                  <textarea
                    id="site-description"
                    rows={3}
                    value={form.description}
                    onChange={(event) => set("description", event.target.value)}
                    className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-[#2563eb] focus:ring-2 focus:ring-blue-500/15"
                    placeholder="Transforming ideas into digital reality."
                  />
                  <p className="mt-1 text-xs text-slate-500">
                    Used in search results and the footer.
                  </p>
                </div>
              </div>
              <ImageUploadFactory
                type="settings"
                label="Logo"
                currentImage={form.logo || null}
                onImageUploaded={(url) => set("logo", url || "")}
                onUploaded={(data) =>
                  set("logoPublicId", data?.publicId || "")
                }
              />
              <ImageUploadFactory
                type="settings"
                label="Favicon"
                currentImage={form.favicon || null}
                onImageUploaded={(url) => set("favicon", url || "")}
                onUploaded={(data) =>
                  set("faviconPublicId", data?.publicId || "")
                }
              />
            </div>
          </Card>

          <Card
            title="Contact"
            description="Shown in the footer, contact sections and structured data."
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <Input
                id="site-email"
                label="Email"
                type="email"
                value={form.email}
                onChange={(event) => set("email", event.target.value)}
                placeholder="info@a2itltd.com"
              />
              <Input
                id="site-phone"
                label="Phone"
                value={form.phone}
                onChange={(event) => set("phone", event.target.value)}
                placeholder="+880 1846-937397"
              />
              <Input
                id="site-whatsapp"
                label="WhatsApp number"
                value={form.whatsapp}
                onChange={(event) => set("whatsapp", event.target.value)}
                placeholder="+880 1846-937397"
              />
              <div className="sm:col-span-2">
                <label
                  htmlFor="site-address"
                  className="mb-1.5 block text-sm font-medium text-slate-700"
                >
                  Address
                </label>
                <textarea
                  id="site-address"
                  rows={3}
                  value={form.address}
                  onChange={(event) => set("address", event.target.value)}
                  className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-[#2563eb] focus:ring-2 focus:ring-blue-500/15"
                  placeholder="House 413, Road 07, Dhaka 1216"
                />
                <p className="mt-1 text-xs text-slate-500">
                  One item per line — line breaks are preserved on the site.
                </p>
              </div>
              <Input
                id="site-latitude"
                label="Map latitude"
                type="number"
                step="any"
                min={-90}
                max={90}
                value={form.latitude}
                onChange={(event) => set("latitude", event.target.value)}
                placeholder="23.836236"
              />
              <Input
                id="site-longitude"
                label="Map longitude"
                type="number"
                step="any"
                min={-180}
                max={180}
                value={form.longitude}
                onChange={(event) => set("longitude", event.target.value)}
                placeholder="90.358672"
              />
              <p className="sm:col-span-2 -mt-2 text-xs text-slate-500">
                Positive values mean North/East; negative values mean South/West.
                Right-click a spot in Google Maps and choose “Copy coordinates”
                to get both numbers.
              </p>
            </div>
            {mapUrl ? (
              <a
                href={mapUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-4 inline-flex text-sm font-medium text-[#2563eb] hover:underline"
              >
                Preview location on Google Maps
              </a>
            ) : null}
          </Card>

          <Card
            title="Social links"
            description="Leave a field blank to hide that icon on the site."
          >
            <div className="grid gap-4 sm:grid-cols-2">
              {SOCIAL_KEYS.map((key) => (
                <Input
                  key={key}
                  id={`social-${key}`}
                  label={key.charAt(0).toUpperCase() + key.slice(1)}
                  value={form.social?.[key] || ""}
                  onChange={(event) => setSocial(key, event.target.value)}
                  placeholder={`https://${key}.com/...`}
                />
              ))}
            </div>
          </Card>

          <div>
            <Button type="submit" disabled={saving}>
              {saving ? "Saving…" : "Save changes"}
            </Button>
          </div>
        </>
      )}
    </form>
  );
}
