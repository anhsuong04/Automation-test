import { Page, Locator, expect } from "@playwright/test";
export class RandomWheel {
    readonly page: Page
    readonly namesInput: Locator
    readonly SaveButton: Locator
    readonly clearButton: Locator
    readonly spinButton: Locator
    readonly nameListItems: Locator;
    readonly resultModal: Locator;
    readonly resultText: Locator;
    readonly closeModalButton: Locator;
    readonly deleteButton: Locator;
    readonly hideButton: Locator;
    readonly confirm:Locator;
    readonly cancel: Locator;
   

    constructor(page: Page) {
        this.page = page
        this.namesInput = page.locator('input[name="names"]')
        this.SaveButton = page.locator('[data-testid="wheel-save-button"]')
        this.clearButton = page.locator('[data-testid="wheel-delete-button"]')
        this.spinButton = page.locator('[data-testid="Spin-random-wheel"]')
        this.nameListItems = page.locator('.style_players__player-item__5Kuxz input.form-input')
        this.resultModal = page.locator('[data-id="result-modal"]')
        this.resultText = page.locator('[data-id="result-wheel-modal"]')
        this.closeModalButton = page.locator('xpath=//*[@id="__next"]/div/main/div/div/div[1]/div[2]/div[2]/div[1]/div/div[1]/i')
        this.deleteButton = page.locator('xpath=//*[@id="settings-panel"]/div[2]/div/div[1]/button[2]/i')
        this.hideButton = page.locator('xpath=//*[@id="settings-panel"]/div[2]/div/div[1]/button[1]/i')
        this.confirm=page.locator('[data-testid="cofirm"]')
        this.cancel=page.locator('[data-testid="cancel"]')
       
    }

    async open() {
        await this.page.goto('http://localhost:3000/')
        await this.page.click('[data-id="navbar-random-wheel"]')
    }
    async entertNames(value: string) {
        await this.namesInput.fill(value);
    }
    async save() {
        await this.SaveButton.click()
    }
    async spin() {
        await this.spinButton.click()
    }
    async getResult(): Promise<string> {
        await this.resultModal.waitFor({ state: 'visible' });
        return (await this.resultText.textContent())!.trim();
    }
    ResultModal() {
        return this.page.locator('[data-testid="result-modal"]', {
        has: this.page.locator('[data-id="result-wheel-modal"]')
    });
    }
    clearAllModal() {
        return this.page.locator('[data-id="result-modal"]');
    }

    confirmClearAllButton() {
        return this.page.locator('[data-testid="cofirm"]');
    }
    cancelClearAllButton() {
        return this.page.locator('[data-testid="cancel"]');
    }


    async closeResultModal() {
        await this.closeModalButton.click();
        await expect(this.resultModal).toBeHidden();
    }

    nameInList(name: string) {
        return this.page.locator('.style_players__player-item__5Kuxz',
            {
                has: this.page.locator(`input.form-input[value="${name}"]`)
            }
        );
    }

    async deleteName(name: string) {
        const item = this.nameInList(name);
        await expect(item).toHaveCount(1);
        await item.locator('button:has(i.abc-icon.ico-trash-2)').click();
    }

    async HideName(name: string) {
        const item = this.nameInList(name);
        await expect(item).toHaveCount(1);
        await item.locator('button:has(i.abc-icon.ico-eye-off)').click();
    }
    wheelText(name: string) {
        return this.page.locator('svg text', { hasText: name });
    }

    hideResultButton() {
        return this.page.locator('[data-testid="hide-result"]');
    }
}