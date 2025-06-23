import puppeteer from "puppeteer";

interface Props {
  htmlContent: string;
  fileName: string;
}

const pdfGenerate = async ({
  htmlContent,
  fileName,
}: Props): Promise<Buffer> => {
  // const browser = await puppeteer.launch({
  //   args: ["--no-sandbox", "--disable-setuid-sandbox", "--disable-gpu"],
  //   timeout: 1200000, // Increase the timeout to 120 seconds
  // });

  // const page = await browser.newPage();

  // // Set the content of the page to the HTML string and wait until the network is idle
  // await page.setContent(htmlContent, {
  //   waitUntil: "networkidle0",
  //   timeout: 120000,
  // });

  // // Generate PDF and save it to the specified output path
  // const pdfBuffer = await page.pdf({
  //   format: "A4",
  //   landscape: true,
  //   printBackground: true,
  //   margin: {
  //     top: "2cm",
  //     bottom: "0.5cm",
  //     left: "1cm",
  //     right: "1cm",
  //   },
  // });

  const browser = await puppeteer.launch({
    args: [
      "--no-sandbox",
      "--disable-setuid-sandbox",
      "--disable-dev-shm-usage",
      "--disable-gpu",
    ],
  });
  const page = await browser.newPage();

  await page.setContent(htmlContent, {
    waitUntil: "networkidle0",
    timeout: 600000,
  });

  const pdf = await page.pdf({
    format: "A4",
    landscape: true,
    printBackground: true,
    margin: {
      top: "2cm",
      bottom: "0.5cm",
      left: "1cm",
      right: "1cm",
    },
  });

  // Close the browser
  await browser.close();
  return Buffer.from(pdf);
};

export { pdfGenerate };
