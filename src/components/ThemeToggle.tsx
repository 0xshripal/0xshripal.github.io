import React from "react";
import { Check, Monitor, Moon, Sun } from "lucide-react";

const modes = [
  { label: "Light", Icon: Sun },
  { label: "Dark", Icon: Moon },
  { label: "System", Icon: Monitor },
];

export default function ThemeToggle() {
  return (
    <details className="theme" hidden>
      <summary aria-label="Choose color theme" title="Choose color theme">
        <Sun size={19} /><Moon size={18} />
      </summary>
      <div role="group" aria-label="Theme">
        {modes.map(({ label, Icon }) => (
          <button type="button" key={label} value={label.toLowerCase()}>
            <Icon size={16} />{label}<Check size={15} />
          </button>
        ))}
      </div>
    </details>
  );
}
