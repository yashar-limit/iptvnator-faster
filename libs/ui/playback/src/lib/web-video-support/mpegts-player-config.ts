import type mpegts from 'mpegts.js';

/**
 * mpegts.js defaults transmux on the UI thread with a 384 KB stash buffer.
 * At Full HD bitrates that is well under a second of jitter buffer, so any
 * network hiccup or main-thread work freezes the picture. Transmux in a
 * dedicated worker and hold ~4 MiB before feeding the transmuxer instead.
 */
export const MPEGTS_PLAYER_CONFIG: Parameters<
    typeof mpegts.createPlayer
>[1] = {
    enableWorker: true,
    enableStashBuffer: true,
    stashInitialSize: 4 * 1024 * 1024,
};
