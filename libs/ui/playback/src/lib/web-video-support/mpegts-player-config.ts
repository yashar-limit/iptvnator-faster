import type mpegts from 'mpegts.js';

/**
 * mpegts.js defaults transmux on the UI thread. Its stash buffer is also
 * resized adaptively for live streams to measuredSpeed/8 (IOController),
 * which overrides any configured initial size within the first chunks —
 * down to ~64 KB at the bursty delivery rates of typical IPTV panels,
 * where the loader then flow-controls in dribbles and stalls after the
 * panel's initial burst drains. Disable the stash so chunks flow straight
 * to the transmuxer and the HTMLMediaElement buffer absorbs the bursts;
 * keep transmuxing in a dedicated worker off the UI thread.
 */
export const MPEGTS_PLAYER_CONFIG: Parameters<
    typeof mpegts.createPlayer
>[1] = {
    enableWorker: true,
    enableStashBuffer: false,
};
