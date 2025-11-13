const { Given, When, Then } = require('@cucumber/cucumber');
const { expect } = require('chai');

Given('Kasutaja avab sisselogimise lehe', async function () {
    await this.page.goto('https://github.com/login');
});

When('Kasutaja sisestab kehtivad kasutajatunnused', async function () {
    await this.page.type('#login_field', 'testuser');
    await this.page.type('#password', 'password123');
});

When('Vajutab {string} nuppu', async function (buttonText) {
    await this.page.click('button[type="submit"]');
});

Then('Kasutaja peaks olema sisse logitud ja nägema avalehte', async function () {
    await this.page.waitForSelector('#homepage');
    const url = this.page.url();
    expect(url).to.include('/dashboard');
});

When('Kasutaja klikib linki {string}', async function (text) {
    if (text === 'Forgot password?') {
        await this.page.click('#forgot-password');
        return;
    }
});

Then('Kasutaja näeb parooli taastamise lehte', async function () {
    await this.page.waitForFunction(() => location.pathname.includes('/password_reset'));
    const url = this.page.url();
    expect(url).to.include('/password_reset');
});
