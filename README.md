# MarkEdit-highlight

Text Highlight for [MarkEdit](https://github.com/MarkEdit-app/MarkEdit) that leverages [markedit-api](https://github.com/MarkEdit-app/MarkEdit-api).

Example: `==highlighted text==`, you can simply select the text and hit `=` twice to highlight it.

## Installation

Copy [dist/markedit-highlight.js](dist/markedit-highlight.js?raw=true) to `~/Library/Containers/app.cyan.markedit/Data/Documents/scripts/`.

To build from source, use a Node.js version supported by Vite (20.19+ or 22.12+) and run `npm ci && npm run build`. This writes the bundle to `dist/`.

On macOS, `npm run install:local` builds the bundle and copies it into MarkEdit’s scripts folder.
