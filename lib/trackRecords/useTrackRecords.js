"use client";

import { useEffect, useState } from "react";
import {
  defaultTrackRecords,
  normalizeTrackRecord,
} from "@/lib/api/trackRecords";

export function useTrackRecords() {
  const [records, setRecords] = useState(defaultTrackRecords());

  useEffect(() => {
    let active = true;

    fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/track-records`)
      .then((response) => (response.ok ? response.json() : null))
      .then((data) => {
        if (
          !active ||
          !data ||
          !Array.isArray(data.records) ||
          data.records.length === 0
        ) {
          return;
        }
        setRecords(data.records.map(normalizeTrackRecord));
      })
      .catch(() => {});

    return () => {
      active = false;
    };
  }, []);

  return records;
}
