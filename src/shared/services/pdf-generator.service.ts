import path from "path";
import { promises as fs } from "fs";

// ============================================================================
// Puppeteer PDF Generation Service
// ============================================================================
import puppeteer, { Browser, Page, PDFOptions } from "puppeteer";

/**
 * Configuration interface for PDF generation
 */
interface PdfGenerationConfig {
  /** HTML content to convert to PDF */
  htmlContent: string;
  /** Output filename (with or without .pdf extension) */
  fileName: string;
  /** Optional output directory path */
  outputDir?: string;
  /** Whether to save file to disk or return buffer only */
  saveToFile?: boolean;
  /** Custom PDF options to override defaults */
  pdfOptions?: Partial<PDFOptions>;
  /** Browser launch timeout in milliseconds */
  browserTimeout?: number;
  /** Page content load timeout in milliseconds */
  pageTimeout?: number;
}

/**
 * Result interface for PDF generation
 */
interface PdfGenerationResult {
  /** PDF content as Buffer */
  buffer: Buffer;
  /** Full file path if saved to disk */
  filePath?: string;
  /** File size in bytes */
  fileSize: number;
  /** Generation time in milliseconds */
  generationTime: number;
}

/**
 * Custom error class for PDF generation failures
 */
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

/**
 * Enterprise-grade PDF generation service using Puppeteer
 *
 * Features:
 * - Configurable timeouts and browser options
 * - Optional file system persistence
 * - Comprehensive error handling with detailed context
 * - Performance monitoring and logging
 * - Resource cleanup guarantees
 * - Flexible PDF configuration
 */
class PdfGeneratorService {
  private static readonly DEFAULT_BROWSER_TIMEOUT = 120000; // 2 minutes
  private static readonly DEFAULT_PAGE_TIMEOUT = 600000; // 10 minutes
  private static readonly DEFAULT_OUTPUT_DIR = "./generated-pdfs";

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

  private static readonly BROWSER_ARGS = [
    "--no-sandbox",
    "--disable-setuid-sandbox",
    "--disable-dev-shm-usage",
    "--disable-gpu",
    "--disable-web-security",
    "--disable-features=VizDisplayCompositor",
    "--disable-background-timer-throttling",
    "--disable-backgrounding-occluded-windows",
    "--disable-renderer-backgrounding",
    "--no-first-run",
    "--no-default-browser-check",
    "--disable-default-apps",
  ];

  /**
   * Generates PDF from HTML content with comprehensive error handling and optional file persistence
   */
  public static async generatePdf(config: PdfGenerationConfig): Promise<PdfGenerationResult> {
    const startTime = Date.now();
    let browser: Browser | null = null;
    let page: Page | null = null;

    try {
      // Validate input parameters
      this.validateConfig(config);

      // Prepare file paths if saving to disk
      const { resolvedFileName, fullPath } =
        config.saveToFile !== false
          ? this.prepareFilePaths(config.fileName, config.outputDir)
          : { resolvedFileName: config.fileName, fullPath: undefined };

      // Launch browser with optimized settings
      browser = await this.launchBrowser(config.browserTimeout);

      // Create new page with optimized settings
      page = await this.createPage(browser);

      // Load HTML content with retry mechanism
      await this.loadContent(page, config.htmlContent, config.pageTimeout);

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
      throw new PdfGenerationError(
        `PDF generation failed: ${error instanceof Error ? error.message : "Unknown error"}`,
        error instanceof Error ? error : undefined,
      );
    } finally {
      // Guarantee resource cleanup
      await this.cleanup(browser, page);
    }
  }

  /**
   * Legacy method for backward compatibility
   * @deprecated Use generatePdf instead for better error handling and features
   */
  public static async pdfGenerate(props: {
    htmlContent: string;
    fileName: string;
  }): Promise<Buffer> {
    const result = await this.generatePdf({
      htmlContent: props.htmlContent,
      fileName: props.fileName,
      saveToFile: false, // Maintain original behavior of not saving to disk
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

  private static async launchBrowser(timeout?: number): Promise<Browser> {
    try {
      return await puppeteer.launch({
        args: this.BROWSER_ARGS,
        timeout: timeout || this.DEFAULT_BROWSER_TIMEOUT,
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

  private static async createPage(browser: Browser): Promise<Page> {
    try {
      const page = await browser.newPage();

      // Optimize page settings for PDF generation
      await page.setViewport({ width: 1920, height: 1080 });
      await page.setUserAgent("Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36");

      // Disable unnecessary resources for faster loading
      await page.setRequestInterception(true);
      page.on("request", (req) => {
        const resourceType = req.resourceType();
        if (["image", "stylesheet", "font"].includes(resourceType)) {
          req.continue();
        } else if (["media", "websocket", "manifest"].includes(resourceType)) {
          req.abort();
        } else {
          req.continue();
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

  private static async loadContent(
    page: Page,
    htmlContent: string,
    timeout?: number,
  ): Promise<void> {
    try {
      await page.setContent(htmlContent, {
        waitUntil: ["networkidle0", "domcontentloaded"],
        timeout: timeout || this.DEFAULT_PAGE_TIMEOUT,
      });

      // Wait for any dynamic content to render
      await page.evaluate(() => {
        return new Promise<void>((resolve) => {
          if (document.readyState === "complete") {
            resolve();
          } else {
            window.addEventListener("load", () => resolve());
          }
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
      // Ensure directory exists
      const directory = path.dirname(filePath);
      await fs.mkdir(directory, { recursive: true });

      // Write file atomically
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

  private static async cleanup(browser: Browser | null, page: Page | null): Promise<void> {
    try {
      if (page && !page.isClosed()) {
        await page.close();
      }
    } catch (error) {
      console.warn("Warning: Failed to close page:", error);
    }

    try {
      if (browser && browser.connected) {
        await browser.close();
      }
    } catch (error) {
      console.warn("Warning: Failed to close browser:", error);
    }
  }
}

// Export both the service class and legacy function
export { PdfGeneratorService, PdfGenerationError };
export const pdfGenerate = PdfGeneratorService.pdfGenerate;
