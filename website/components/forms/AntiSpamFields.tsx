"use client";

import { useState } from "react";

/** Honeypot + time-trap fields — invisible to real users, catches most bots. */
export function AntiSpamFields() {
  const [renderedAt] = useState(() => Date.now());
  return (
    <>
      <input type="hidden" name="formRenderedAt" value={renderedAt} />
      <div aria-hidden className="absolute left-[-9999px] top-auto h-0 w-0 overflow-hidden">
        <label>
          Leave this field empty
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
    </>
  );
}
