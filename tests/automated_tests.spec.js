const { Builder, By, until } = require('selenium-webdriver');
const { expect } = require('chai');

describe('Automation for Manual Test Cases 108, 102, 103', function () {
  let driver;

  before(async () => {
    driver = await new Builder().forBrowser('chrome').build();
  });

  after(async () => await driver.quit());
it('AUT-TC-108: Verify Registration with empty fields blocks submission', async () => {
    await driver.get('https://practicesoftwaretesting.com/auth/register');
    await driver.wait(until.elementLocated(By.css('[data-test="register-submit"]')), 15000);
    await driver.findElement(By.css('[data-test="register-submit"]')).click();
    const firstNameField = await driver.findElement(By.css('[data-test="first-name"]'));
    const className = await firstNameField.getAttribute("class");
    expect(className).to.include('is-invalid');
  });

  it('AUT-TC-102: Verify User Login', async () => {
    await driver.get('https://practicesoftwaretesting.com/auth/login');
    await driver.wait(until.elementLocated(By.css('[data-test="email"]')), 10000);
    await driver.findElement(By.css('[data-test="email"]')).sendKeys('abc1@gamil.com');
    await driver.findElement(By.css('[data-test="password"]')).sendKeys('Test123456789@/1');
    await driver.findElement(By.css('[data-test="login-submit"]')).click();
  });

  it('AUT-TC-103: Verify Category Filter', async () => {
    await driver.get('https://practicesoftwaretesting.com/');
     await driver.sleep(3000); 
      const filter = await driver.wait(
      until.elementLocated(By.xpath("//a[contains(text(), 'Hand Tools')]")), 
      15000
    );
    await driver.executeScript("arguments[0].click();", filter);
    await driver.sleep(3000);
    const currentUrl = await driver.getCurrentUrl();
    expect(currentUrl).to.include('hand-tools');
  }); 
});