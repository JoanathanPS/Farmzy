"use client";

import { useState } from "react";

export function CopyLink({ url }: { url: string }) {
  const [said, setSaid] = useState("");
  return (
    <div className="grid justify-items-start gap-2">
      <button
        type="button"
        className="btn btn-solid"
        onClick={() =>
          navigator.clipboard.writeText(url).then(
            () => setSaid("Link copied."),
            () => setSaid("Your browser blocked copying. Select the link above instead."),
          )
        }
      >
        Copy the link
      </button>
      <p role="status">{said}</p>
    </div>
  );
}
