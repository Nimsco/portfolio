"use client";

import { createContext, useContext, type Dispatch, type SetStateAction } from "react";

type Playback = { paused: boolean; setPaused: Dispatch<SetStateAction<boolean>> };
export const PlaybackContext = createContext<Playback>({ paused: false, setPaused: () => {} });
export function usePlayback() { return useContext(PlaybackContext); }
