import path from "path";
import { promises as fs } from "fs";
import puppeteer, { Browser, Page, PDFOptions } from "puppeteer";

// ============================================================================
// LOGGER IMPORTS
// ============================================================================
import { logger } from "../../core/logger/logger.service";

interface PdfGenerationConfig {
  htmlContent: string;
  fileName: string;
  outputDir?: string;
  saveToFile?: boolean;
  pdfOptions?: Partial<PDFOptions>;
  browserTimeout?: number;
  pageTimeout?: number;
}

interface PdfGenerationResult {
  buffer: Buffer;
  filePath?: string;
  fileSize: number;
  generationTime: number;
}

class PdfGenerationError extends Error {
  constructor(
    message: string,
    public readonly cause?: Error,
    public readonly stage?:
      | "browser_launch"
      | "page_creation"
      | "content_load"
      | "pdf_generation"
      | "file_save",
  ) {
    super(message);
    this.name = "PdfGenerationError";
  }
}

class PdfGeneratorService {
  // BALANCED TIMEOUTS - Reasonable but not excessive
  private static readonly DEFAULT_BROWSER_TIMEOUT = 30000; // 30 seconds
  private static readonly DEFAULT_PAGE_TIMEOUT = 60000; // 60 seconds (more time for images)
  private static readonly DEFAULT_OUTPUT_DIR = "./generated-pdfs";

  /**
   * Default PDF options for generation
   * These options are optimized for most use cases
   * - A4 format
   * - Landscape orientation
   * - Print background enabled
   * - Margins set for better readability
   * - Prefer CSS page size disabled (for better performance)
   * - Header/footer disabled (unless needed)
   */
  private static readonly DEFAULT_PDF_OPTIONS: PDFOptions = {
    format: "A4",
    landscape: true,
    printBackground: true,
    margin: {
      top: "2cm",
      bottom: "0.5cm",
      left: "1cm",
      right: "1cm",
    },
    preferCSSPageSize: false,
    displayHeaderFooter: false,
  };

  // OPTIMIZED BROWSER ARGS - Keep essential ones, remove blocking flags
  private static readonly BROWSER_ARGS = [
    "--no-sandbox",
    "--disable-setuid-sandbox",
    "--disable-dev-shm-usage",
    "--disable-gpu",
    "--disable-web-security",
    "--disable-background-timer-throttling",
    "--disable-backgrounding-occluded-windows",
    "--disable-renderer-backgrounding",
    "--no-first-run",
    "--no-default-browser-check",
    "--disable-default-apps",
    "--disable-extensions",
    "--disable-plugins",
    "--disable-sync",
    "--disable-background-networking",
    "--disable-background-downloads",
    "--disable-add-to-shelf",
    "--disable-translate",
    // Enable faster image loading
    "--aggressive-cache-discard",
    "--memory-pressure-off",
  ];

  // SINGLETON BROWSER INSTANCE for better performance
  private static browserInstance: Browser | null = null;
  private static browserPromise: Promise<Browser> | null = null;

  /**
   * Get or create browser instance (singleton pattern)
   */
  private static async getBrowser(): Promise<Browser> {
    if (this.browserInstance && this.browserInstance.connected) {
      return this.browserInstance;
    }

    if (this.browserPromise) {
      return this.browserPromise;
    }

    this.browserPromise = this.launchBrowser();
    this.browserInstance = await this.browserPromise;
    this.browserPromise = null;

    return this.browserInstance;
  }

  /**
   * FAST PDF generation with image support
   * This method generates a PDF from HTML content with optimized settings:
   * @param config - Configuration object with HTML content, filename, and options
   * @returns - Promise resolving to PDF generation result
   */
  public static async generatePdf(config: PdfGenerationConfig): Promise<PdfGenerationResult> {
    const startTime = Date.now();
    let page: Page | null = null;

    try {
      // Validate input parameters
      this.validateConfig(config);

      // Prepare file paths if saving to disk
      const { resolvedFileName, fullPath } =
        config.saveToFile !== false
          ? this.prepareFilePaths(config.fileName, config.outputDir)
          : { resolvedFileName: config.fileName, fullPath: undefined };

      // Get browser instance (reuse existing or create new)
      const browser = await this.getBrowser();

      // Create new page with optimized settings
      page = await this.createOptimizedPage(browser);

      // Load HTML content with IMAGE-OPTIMIZED settings
      await this.loadContentWithImages(page, config.htmlContent, config.pageTimeout);

      // Generate PDF with merged options
      const pdfOptions = { ...this.DEFAULT_PDF_OPTIONS, ...config.pdfOptions };
      const pdfBuffer = await this.generatePdfBuffer(page, pdfOptions);

      // Save to file system if requested
      if (config.saveToFile !== false && fullPath) {
        await this.savePdfToFile(pdfBuffer, fullPath);
      }

      const generationTime = Date.now() - startTime;

      return {
        buffer: pdfBuffer,
        filePath: fullPath,
        fileSize: pdfBuffer.length,
        generationTime,
      };
    } catch (error) {
      logger.error("❌ PDF generation failed:", error);
      throw new PdfGenerationError(
        `PDF generation failed: ${error instanceof Error ? error.message : "Unknown error"}`,
        error instanceof Error ? error : undefined,
      );
    } finally {
      // Only close the page, keep browser alive for reuse
      if (page && !page.isClosed()) {
        await page.close().catch(logger.warn);
      }
    }
  }

  /**
   * Legacy method for backward compatibility
   */
  public static async pdfGenerate(props: {
    htmlContent: string;
    fileName: string;
  }): Promise<Buffer> {
    const result = await this.generatePdf({
      htmlContent: props.htmlContent,
      fileName: props.fileName,
      saveToFile: false,
    });

    return result.buffer;
  }

  private static validateConfig(config: PdfGenerationConfig): void {
    if (!config.htmlContent?.trim()) {
      throw new PdfGenerationError("HTML content cannot be empty", undefined, "content_load");
    }

    if (!config.fileName?.trim()) {
      throw new PdfGenerationError("Filename cannot be empty", undefined, "file_save");
    }

    // Validate filename for security (prevent path traversal)
    const sanitizedFileName = path.basename(config.fileName);
    if (sanitizedFileName !== config.fileName.replace(/[\\\/]/g, "")) {
      throw new PdfGenerationError(
        "Invalid filename: path traversal detected",
        undefined,
        "file_save",
      );
    }
  }

  private static prepareFilePaths(
    fileName: string,
    outputDir?: string,
  ): { resolvedFileName: string; fullPath: string } {
    const resolvedOutputDir = outputDir || this.DEFAULT_OUTPUT_DIR;
    const resolvedFileName = fileName.endsWith(".pdf") ? fileName : `${fileName}.pdf`;
    const fullPath = path.resolve(resolvedOutputDir, resolvedFileName);

    return { resolvedFileName, fullPath };
  }

  private static async launchBrowser(): Promise<Browser> {
    try {
      return await puppeteer.launch({
        args: this.BROWSER_ARGS,
        timeout: this.DEFAULT_BROWSER_TIMEOUT,
        headless: true,
        devtools: false,
        handleSIGINT: false,
        handleSIGTERM: false,
        handleSIGHUP: false,
      });
    } catch (error) {
      throw new PdfGenerationError(
        "Failed to launch browser",
        error instanceof Error ? error : undefined,
        "browser_launch",
      );
    }
  }

  private static async createOptimizedPage(browser: Browser): Promise<Page> {
    try {
      const page = await browser.newPage();

      // Optimize viewport - not too large to avoid memory issues
      await page.setViewport({ width: 1280, height: 720 });

      // SMART REQUEST INTERCEPTION - Allow images but block unnecessary resources
      await page.setRequestInterception(true);
      page.on("request", (req) => {
        const resourceType = req.resourceType();
        const url = req.url();

        // Allow essential resources for PDF generation
        if (resourceType === "document") {
          req.continue();
        } else if (resourceType === "stylesheet") {
          req.continue();
        } else if (resourceType === "image") {
          // Allow images but with optimization
          req.continue();
        } else if (resourceType === "font") {
          // Allow fonts for better text rendering
          req.continue();
        } else if (resourceType === "script") {
          // Allow scripts but only if they're essential (you might want to block these)
          // Skip tracking scripts, analytics, etc.
          if (
            url.includes("google-analytics") ||
            url.includes("facebook") ||
            url.includes("twitter") ||
            url.includes("gtag") ||
            url.includes("analytics")
          ) {
            req.abort();
          } else {
            req.continue();
          }
        } else {
          // Block everything else (websockets, media, etc.)
          req.abort();
        }
      });

      return page;
    } catch (error) {
      throw new PdfGenerationError(
        "Failed to create browser page",
        error instanceof Error ? error : undefined,
        "page_creation",
      );
    }
  }

  private static async loadContentWithImages(
    page: Page,
    htmlContent: string,
    timeout?: number,
  ): Promise<void> {
    try {
      // OPTIMIZED LOADING - Use networkidle2 instead of networkidle0
      // networkidle2 waits for 500ms with <=2 network requests (faster than networkidle0)
      await page.setContent(htmlContent, {
        waitUntil: ["load", "networkidle2"], // Better balance of speed and completeness
        timeout: timeout || this.DEFAULT_PAGE_TIMEOUT,
      });

      // Wait for images to load specifically
      await page.evaluate(() => {
        return new Promise<void>((resolve) => {
          const images = Array.from(document.querySelectorAll("img"));
          if (images.length === 0) {
            resolve();
            return;
          }

          let loadedCount = 0;
          const totalImages = images.length;

          const checkAllLoaded = () => {
            loadedCount++;
            if (loadedCount >= totalImages) {
              resolve();
            }
          };

          images.forEach((img) => {
            if (img.complete) {
              checkAllLoaded();
            } else {
              img.addEventListener("load", checkAllLoaded);
              img.addEventListener("error", checkAllLoaded); // Count errors as "loaded"
            }
          });

          // Fallback timeout for image loading
          setTimeout(resolve, 10000); // 10 seconds max wait for images
        });
      });
    } catch (error) {
      throw new PdfGenerationError(
        "Failed to load HTML content",
        error instanceof Error ? error : undefined,
        "content_load",
      );
    }
  }

  private static async generatePdfBuffer(page: Page, options: PDFOptions): Promise<Buffer> {
    try {
      const pdfUint8Array = await page.pdf(options);
      return Buffer.from(pdfUint8Array);
    } catch (error) {
      throw new PdfGenerationError(
        "Failed to generate PDF",
        error instanceof Error ? error : undefined,
        "pdf_generation",
      );
    }
  }

  private static async savePdfToFile(buffer: Buffer, filePath: string): Promise<void> {
    try {
      const directory = path.dirname(filePath);
      await fs.mkdir(directory, { recursive: true });

      const tempPath = `${filePath}.tmp`;
      await fs.writeFile(tempPath, buffer);
      await fs.rename(tempPath, filePath);
    } catch (error) {
      throw new PdfGenerationError(
        `Failed to save PDF to ${filePath}`,
        error instanceof Error ? error : undefined,
        "file_save",
      );
    }
  }

  /**
   * Clean up browser instance (call this when your app shuts down)
   */
  public static async cleanup(): Promise<void> {
    if (this.browserInstance && this.browserInstance.connected) {
      await this.browserInstance.close().catch(logger.warn);
      this.browserInstance = null;
    }
  }
}

export { PdfGeneratorService, PdfGenerationError };
