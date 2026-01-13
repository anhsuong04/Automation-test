import { Page, Locator, expect } from "@playwright/test";

export class RandomNumber {
  readonly page: Page
  readonly minInput: Locator
  readonly maxInput: Locator
  readonly spinButton: Locator
  readonly resultInModal: Locator
  readonly resultOnPage: Locator
  readonly Errormessage: Locator
  readonly pressentButton: Locator
  readonly doneButton: Locator;

  constructor(page: Page) {
    this.page = page
    this.minInput = page.locator('xpath=//*[@id="settings-panel"]/div[1]/div[1]/input')
    this.maxInput = page.locator('xpath=//*[@id="settings-panel"]/div[1]/div[2]/input')
    this.spinButton = page.locator('[data-id="spin-button-number"]')
    this.resultInModal = page.locator('[data-id="result-number-modal"]')
    this.resultOnPage = page.locator('[data-id="result-number"]')
    this.Errormessage = page.locator('xpath=//*[@id="abc-toast-1766991941829"]/div[1]/div/div[2]')
    this.pressentButton = page.locator('[data-id="pressent-button"]')
    this.doneButton = page.locator('[data-testid="done-button"]');
  }
  async open() {
    await this.page.goto('http://localhost:3000/')
    await this.page.click('[data-id="navbar-random-number"]')
  }
  async setMin(value: string) {
    await this.minInput.fill(value);
  }
  async setMax(value: string) {
    await this.maxInput.fill(value);
  }

  async spin() {
    await this.spinButton.click();
  }
  async clickDone() {
    await this.doneButton.click();
  }

  async getResultNumber(): Promise<number> {
    const text = await this.resultInModal.innerText();
    return Number(text.replace(/[^\d]/g, ''));
  }
  async expectResultInRange(min: number, max: number) {
    const result = await this.getResultNumber();
    expect(result).toBeGreaterThanOrEqual(min);
    expect(result).toBeLessThanOrEqual(max);
  }

  async expectErrorDisplayed() {
    await expect(this.page.locator('body')).toContainText('Số tối thiểu phải nhỏ hơn số tối đa!')
  };

  async expectResultBasedOnInputs() {
    // lấy giá trị min/max hiện tại trên UI
    const minValue = await this.minInput.inputValue();
    const maxValue = await this.maxInput.inputValue();

    const min = Number(minValue || 1);   // default Min
    const max = Number(maxValue || 100); // default Max

    // lấy kết quả random
    const result = await this.getResultNumber();

    expect(result).toBeGreaterThanOrEqual(min);
    expect(result).toBeLessThanOrEqual(max);
  }
  async clickRandomPreset() {
    const count = await this.pressentButton.count();

    // đảm bảo có preset
    expect(count).toBeGreaterThan(0);

    const randomIndex = Math.floor(Math.random() * count);

    await this.pressentButton.nth(randomIndex).click();
  }


}