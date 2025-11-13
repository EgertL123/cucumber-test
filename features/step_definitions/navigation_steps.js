const { Given, When, Then } = require('@cucumber/cucumber');
const { expect } = require('chai');

Given('Kasutaja avab GitHub avalehe', async function () {
    await this.page.setViewport({ width: 1280, height: 900 });
    await this.page.goto('https://github.com/', { waitUntil: 'domcontentloaded' });
    await this.page.waitForSelector('header[role="banner"]', { timeout: 10000 });
});

When('Kasutaja klikib ülemise menüü linki {string}', async function (text) {
    const selectors = {
        'Pricing': 'a[href="/pricing"]',
    };
    const selector = selectors[text];
    if (!selector) throw new Error(`Unsupported header link: ${text}`);

    await this.page.waitForSelector(selector, { visible: true, timeout: 15000 });
    await this.page.click(selector);
});

Then('Kasutaja näeb sisselogimise lehte', async function () {
    await this.page.waitForSelector('input#login_field', { timeout: 15000 });
    expect(this.page.url()).to.include('/login');
});

Then('Kasutaja näeb Pricing lehte', async function () {
    await this.page.waitForFunction(() => location.pathname.startsWith('/pricing'), { timeout: 15000 });
    expect(this.page.url()).to.include('/pricing');
});
