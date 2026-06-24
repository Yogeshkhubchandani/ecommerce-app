const puppeteer = require('puppeteer');
const path = require('path');

(async () => {
  const browser = await puppeteer.launch({ args: ['--no-sandbox', '--disable-setuid-sandbox'] });
  const page = await browser.newPage();
  const filePath = 'file://' + path.resolve(__dirname, 'incident-report.html');
  await page.goto(filePath, { waitUntil: 'networkidle0' });
  await page.pdf({ path: path.resolve(__dirname, 'incident-report.pdf'), format: 'A4', printBackground: true });
  await browser.close();
  console.log('PDF generated at', path.resolve(__dirname, 'incident-report.pdf'));
})();
