# PDF Generation

## Overview

The PDF generation service uses Puppeteer (headless Chrome) to convert HTML templates into high-quality PDF documents.

## Location

```
src/shared/services/pdf-generator.service.ts
```

## Configuration

### Default Settings

```typescript
const DEFAULT_CONFIG = {
  DEFAULT_BROWSER_TIMEOUT: 60000,    // 60 seconds
  DEFAULT_PAGE_TIMEOUT: 120000,      // 2 minutes
  DEFAULT_OUTPUT_DIR: './generated-pdfs'
};
```

### PDF Options

```typescript
const PDF_OPTIONS = {
  width: '1123px',          // A4 width
  height: '749px',          // Custom height
  landscape: true,
  printBackground: true,
  margin: { top: 0, right: 0, bottom: 0, left: 0 },
  preferCSSPageSize: false
};
```

## Usage

### Generate PDF from HTML

```typescript
import { PdfGeneratorService } from '@/shared/services/pdf-generator.service';

const { buffer, fileSize, generationTime } = await PdfGeneratorService.generatePdf({
  htmlContent: '<html>...</html>',
  fileName: 'report',
  saveToFile: false  // Return buffer only
});

// buffer: PDF as Buffer
// fileSize: Size in bytes
// generationTime: Generation time in ms
```

### Configuration Options

```typescript
interface PdfGeneratorConfig {
  htmlContent: string;           // HTML content to convert
  fileName: string;              // Output filename (without extension)
  outputDir?: string;            // Output directory (if saving to file)
  saveToFile?: boolean;          // Save to disk (default: false)
  pdfOptions?: PDFOptions;       // Puppeteer PDF options
  browserTimeout?: number;       // Browser launch timeout
  pageTimeout?: number;          // Page navigation timeout
}
```

## Features

### Browser Singleton

The service maintains a single browser instance for efficiency:

```typescript
// Browser is reused across requests
private static browser: Browser | null = null;

// Automatic cleanup on process termination
private static async ensureBrowser(): Promise<Browser> {
  if (!this.browser) {
    this.browser = await puppeteer.launch({
      headless: true,
      args: ['--no-sandbox', '--disable-setuid-sandbox']
    });
  }
  return this.browser;
}
```

### Smart Request Interception

Only essential resources are loaded:

```typescript
await page.setRequestInterception(true);
page.on('request', (request) => {
  const resourceType = request.resourceType();
  if (['image', 'font', 'stylesheet'].includes(resourceType)) {
    request.continue();
  } else if (['document', 'script'].includes(resourceType)) {
    request.continue();
  } else {
    request.abort();  // Block unnecessary resources
  }
});
```

### Image Loading

Waits for all images to load before PDF generation:

```typescript
// Wait for network idle
await page.goto(`data:text/html,${encodeURIComponent(html)}`, {
  waitUntil: ['networkidle0', 'domcontentloaded']
});

// Explicit image wait
await page.evaluate(() => {
  return Promise.all(
    Array.from(document.images)
      .filter(img => !img.complete)
      .map(img => new Promise(resolve => {
        img.onload = img.onerror = resolve;
      }))
  );
});
```

## Template Structure

### HTML Templates

```typescript
// src/assets/templates/grade9/chapter1.template.ts
export const getChapter1Template = (data: IChapter1Data): string => {
  return `
    <!DOCTYPE html>
    <html>
      <head>
        <style>${styles}</style>
      </head>
      <body>
        <div class="cover-page">
          <h1>${data.schoolName}</h1>
        </div>
        <div class="content">
          ${renderCharts(data)}
        </div>
      </body>
    </html>
  `;
};
```

### Styles

```typescript
// src/assets/styles/grade9/chapter1.style.ts
export const chapter1Styles = `
  @page {
    size: A4 landscape;
    margin: 0;
  }

  body {
    font-family: 'League Spartan', sans-serif;
    margin: 0;
    padding: 0;
  }

  .cover-page {
    width: 100%;
    height: 100vh;
    display: flex;
    align-items: center;
    justify-content: center;
  }
`;
```

## Error Handling

### Timeout Handling

```typescript
try {
  await page.goto(url, { timeout: this.pageTimeout });
} catch (error) {
  if (error.name === 'TimeoutError') {
    throw new Error('PDF generation timed out');
  }
  throw error;
}
```

### Browser Crash Recovery

```typescript
try {
  const pdf = await page.pdf(options);
} catch (error) {
  // Reset browser on crash
  this.browser = null;
  throw new Error('PDF generation failed, browser reset');
}
```

## Performance Optimization

### 1. Browser Reuse

Single browser instance handles multiple requests:

```typescript
// First request: Launch browser (~2s)
// Subsequent requests: Reuse browser (~50ms)
```

### 2. Resource Blocking

Unnecessary network requests are blocked:

```typescript
// Blocked: ads, tracking, videos
// Allowed: images, fonts, styles, scripts
```

### 3. Parallel Generation

Multiple PDFs can be generated concurrently:

```typescript
const pdfs = await Promise.all([
  PdfGeneratorService.generatePdf(config1),
  PdfGeneratorService.generatePdf(config2),
  PdfGeneratorService.generatePdf(config3)
]);
```

## Cleanup

### Graceful Shutdown

```typescript
import { PdfGeneratorService } from '@/shared/services/pdf-generator.service';

// Call during app shutdown
await PdfGeneratorService.cleanup();
```

### Automatic Cleanup

Browser is automatically closed on:
- Process exit
- Uncaught exceptions
- SIGTERM/SIGINT signals

## Docker Configuration

For Docker deployments, Chromium is pre-installed:

```dockerfile
# Install Chromium
RUN apk add --no-cache chromium

# Set Puppeteer to use installed Chromium
ENV PUPPETEER_EXECUTABLE_PATH=/usr/bin/chromium-browser
ENV PUPPETEER_SKIP_CHROMIUM_DOWNLOAD=true
```

## Troubleshooting

### Common Issues

| Issue | Solution |
|-------|----------|
| Browser launch fails | Check Chromium installation |
| Timeout errors | Increase timeout values |
| Missing fonts | Install required fonts |
| Blank pages | Check HTML content validity |
| Memory issues | Implement page pooling |
