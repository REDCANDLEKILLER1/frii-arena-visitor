# Avatar Studio VIII.1 · Running jumps

27 December 2026 · Standalone training room update to [Studio VIII](avatar-studio-viii.md). Only the review notes are included in this draft. The ship, user data, rig, motion bank and existing models are unchanged.

## Player review

On open floor, hold the left stick forward. Tap Run with a second thumb. When Run lights up, press Jump while steering. Keep the stick forward through landing. Tap Run again to walk. Release the stick and press Jump to jump in place. On desktop hold Shift + W and press Space.

## Implementation

Run and Jump handle pointer contact directly. The fallback activation path supports keyboard and assistive input. The free jump carries forward travel through takeoff and landing using the room collision solver. Assisted obstacles keep their existing interactions.

## Verification

Chromium touch simulation at 844 × 390 and 390 × 844 measured 4.47 m/s running and continuous forward movement through the jump. Shift + W + Space also passed. The private kit includes run-jump-test.py and the captured results. The hall regression covered all 76 moves, seven control layouts, 242 station routes and 48 cargo transfers. A clean restore rebuilt the HTML and appearance module byte for byte.

Physical phone testing remains open. Check simultaneous thumbs, standing jump, release and landing on an actual handset.
