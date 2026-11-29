# screenshot
Serverless API to take screenshots of websites with Puppeteer.

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/git/external?repository-url=https%3A%2F%2Fgithub.com%2FRemiixInc%2Fscreenshot)

### Example
https://s.vercel.app/api?url=https://google.com&width=1280&height=720

### Query parameters
| Parameter | Required | Default | Description |
| --- | --- | --- | --- |
| `url` | Yes | – | The `http`/`https` page to capture. |
| `width` | No | `1280` | Viewport width in pixels (max `3840`). |
| `height` | No | `720` | Viewport height in pixels (max `3840`). |

Screenshots are returned as PNG at 2× device scale and cached for 24 hours.

### Development
Requires Node.js 24.

```bash
npm install
npm run typecheck
npx vercel dev
```
