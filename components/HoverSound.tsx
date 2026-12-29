"use client";

import { useEffect } from "react";
import { withBasePath } from "@/lib/basePath";

const VOLUME = 0.18;

// keys.wav holds six recorded key presses, one every 0.2 seconds.
const KEYS = 6;
const KEY_LENGTH = 0.2;

/** Plays a recorded key press when the mouse enters a link or button. */
export function HoverSound() {
  useEffect(() => {
    // Runs straight away where the browser allows it. Most keep it suspended
    // until the visitor clicks or presses a key, which unlock() then picks up.
    const audio = new AudioContext();
    const out = audio.createGain();
    out.gain.value = VOLUME;
    out.connect(audio.destination);

    let keys: AudioBuffer | undefined;
    let last = 0;

    fetch(withBasePath("/sounds/keys.wav"))
      .then((response) => response.arrayBuffer())
      .then((data) => audio.decodeAudioData(data))
      .then((buffer) => {
        keys = buffer;
      })
      .catch(() => {
        // The sound is an extra: without it the page simply stays silent.
      });

    function unlock() {
      if (audio.state !== "running") audio.resume().catch(() => {});
    }

    function onOver(event: PointerEvent) {
      if (!keys || event.pointerType !== "mouse" || audio.state !== "running") return;
      const target = (event.target as Element).closest("a, button");
      // Ignore moves between children of the same link or button.
      if (!target || target.contains(event.relatedTarget as Node | null)) return;

      // Any key except the last one, so no press is heard twice in a row.
      last = (last + 1 + Math.floor(Math.random() * (KEYS - 1))) % KEYS;
      const source = audio.createBufferSource();
      source.buffer = keys;
      source.connect(out);
      source.start(0, last * KEY_LENGTH, KEY_LENGTH);
    }

    document.addEventListener("pointerdown", unlock);
    document.addEventListener("keydown", unlock);
    document.addEventListener("pointerover", onOver);
    return () => {
      document.removeEventListener("pointerdown", unlock);
      document.removeEventListener("keydown", unlock);
      document.removeEventListener("pointerover", onOver);
      audio.close();
    };
  }, []);

  return null;
}
