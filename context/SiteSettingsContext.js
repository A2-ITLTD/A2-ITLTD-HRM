"use client";

import React, { createContext, useContext } from "react";
import {
  DEFAULT_SITE_SETTINGS,
  withSiteDefaults,
} from "@/lib/api/siteSettings";
import { cachedFetchJson, useCachedData } from "@/lib/useCachedData";

const SiteSettingsContext = createContext(DEFAULT_SITE_SETTINGS);

/**
 * Provides site-wide settings (logo, favicon, contact info, social links) to
 * client components. Seeds with `initial` (fetched on the server in the root
 * layout) so there is no flash of default content, then refreshes on mount.
 */
export const SiteSettingsProvider = ({ children, initial }) => {
  const { data: settings } = useCachedData(
    "site-settings",
    async () => {
      const data = await cachedFetchJson(
        `${process.env.NEXT_PUBLIC_API_URL}/api/site-settings`,
      );
      return data?.settings ? withSiteDefaults(data.settings) : null;
    },
    initial ? withSiteDefaults(initial) : DEFAULT_SITE_SETTINGS,
  );

  return (
    <SiteSettingsContext.Provider value={settings}>
      {children}
    </SiteSettingsContext.Provider>
  );
};

export const useSiteSettings = () => useContext(SiteSettingsContext);
