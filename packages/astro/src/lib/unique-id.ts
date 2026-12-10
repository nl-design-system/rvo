/**
 * @license CC0-1.0
 * Copyright (c) 2022 Community for NL Design System
 */
let counter = 0;

/** Unique id within the build, for example to connect a copy button to its code block. */
export const uniqueId = (prefix: string): string => `${prefix}-${++counter}`;
