# YouTube UA Search Guard (MVP)

Minimal browser extension that blocks YouTube / YouTube Kids search results when:

- Search query contains `українськ...`
- Video title contains:
  - Latin letters (`A-Z`, `a-z`), or
  - Non-Ukrainian Cyrillic markers (`ы`, `э`, `ё`, `ъ`)

## Load in Chrome

1. Open `chrome://extensions`
2. Enable **Developer mode**
3. Click **Load unpacked**
4. Select folder: `youtube-ua-filter`

## Current limitations

- Very basic regex heuristic only (as requested)
- Might block true Ukrainian titles with mixed symbols
- Does not use dictionaries yet
