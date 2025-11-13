// `features/support/hooks.js`
const { Before, After } = require('@cucumber/cucumber');
const puppeteer = require('puppeteer');

Before(async function () {
    this.browser = await puppeteer.launch({
        headless: true,
        args: ['--no-sandbox', '--disable-setuid-sandbox']
    });
    this.page = await this.browser.newPage();
    await this.page.setViewport({ width: 1280, height: 800 });
});

After(async function () {
    if (this.page) await this.page.close();
    if (this.browser) await this.browser.close();
});
