import React from "react";
import { SiDiscord } from "react-icons/si";

export default function LanyardCard() {
  return (
    <a id="discord" href="https://discord.com/users/1347300034701561906">
      <SiDiscord size={18} />Discord<span id="presence" />
    </a>
  );
}
