import { test, expect } from '@playwright/test';
const url = 'http://localhost:3000/';
test.describe('UI Spin Wheel', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(url);
        await page.waitForLoadState('networkidle');
    });

    //Verify Customize UI button works
    test('UI01-Verify Customize UI button works ', async ({ page }) => {
        await page.locator('[id="settings-button"]').click()
        await expect(page.locator('#settings-panel')).toBeVisible();
        await expect(page.getByText('Tùy chỉnh')).toBeVisible();
    });

    //Verify user can go back from Customize UI
    test('UI02-Verify user can go back from Customize UI', async ({ page }) => {
        await page.locator('[id="settings-button"]').click()
        await page.locator('xpath=//*[@id="__next"]/div/main/div/div/div[2]/div/div[1]/i').click();
        await expect(page.locator('[id="settings-panel"]')).toBeVisible();
    });

    //Verify user can change title text
    test('UI03-Verify user can change title text', async ({ page }) => {
        await page.locator('[id="settings-button"]').click();
        await page.locator('[id="input-title"]').fill("Ai là người trả tiền");
        await page.locator('[id="done-button"]').click();
        await expect(page.locator('[id="title"]')).toHaveText('Ai là người trả tiền');
    });

    //Verify user can customize frame
    //   test('UI04-Verify user can customize frame',async({page})=>{
    //         await page.locator('[id="settings-button"]').click();
    //   });

    //Verify user can change title text color
    // test('UI05-Verify user can change title text color', async ({ page }) => {
    //     await page.locator('[id="settings-button"]').click();
    //     await page.locator('xpath=//*[@id="__next"]/div/main/div/div/div[2]/div/div[2]/div[1]/div/div').click();
    //     await page.locator('[id="done-button"]').click();
    //     await expect(page.locator('[id="settings-panel"]')).toBeVisible();
    // });

    //Verify user can change button text
    test('UI06-Verify user can change button text', async ({ page }) => {
        await page.locator('[id="settings-button"]').click();
        await page.locator('[id="button-input"]').fill("Chạy");
        await page.locator('[id="done-button"]').click();
        await expect(page.locator('[data-id="spin-button-number"]')).toHaveText('Chạy');
    });

    //Verify user can change spin button color
    // test('UI07-Verify user can change button text color', async ({ page }) => {
    //     await page.locator('[id="settings-button"]').click();
    //     await page.locator('xpath=//*[@id="__next"]/div/main/div/div/div[2]/div/div[2]/div[3]/div/div').click();
    //     await page.locator('[id="done-button"]').click();
    //     await expect(page.locator('[id="settings-panel"]')).toBeVisible();
    // });

    //Verify customization is saved
    test('UI08-Verify customization is saved', async ({ page }) => {
        await page.locator('[id="settings-button"]').click();
        await page.locator('[id="input-title"]').fill("Người may mắn");
        await page.locator('[id="button-input"]').fill('Chạy');
        await page.locator('[id="done-button"]').click();
        await page.reload();
        await expect(page.locator('[id="title"]')).toBeVisible();
        await expect(page.locator('[data-id="spin-button-number"]')).toHaveText('Chạy');
    });

    //Verify user can reset all customizations
    test('UI09-Verify user can reset all customizations', async ({ page }) => {
        await page.locator('[id="settings-button"]').click();
        await page.locator('[id="input-title"]').fill("Con số may mắn");
        await page.locator('[id="reset-button"]').click();
        await expect(page.locator('[id="title"]')).toHaveText('Vòng quay may mắn');
    });

    //Verify clicking Reset without customization
    test('UI10-Verify clicking Reset without customization', async ({ page }) => {
        await page.locator('[id="settings-button"]').click();
        await page.locator('[id="reset-button"]').click();
        await expect(page.locator('[id="title"]')).toBeVisible();
    });

    //Verify reset values are saved
    test('UI11-Verify reset values are saved', async ({ page }) => {
        await page.locator('[id="settings-button"]').click();
        await page.locator('[id="input-title"]').fill("Con số may mắn");
        await page.locator('[id="reset-button"]').click();
        await page.locator('[id="done-button"]').click();
        await expect(page.locator('[id="title"]')).toHaveText('Vòng quay may mắn');
    });

    //Verify reset is not applied when exiting without saving
    test('UI12-Verify reset is not applied when exiting without saving', async ({ page }) => {
        await page.locator('[id="settings-button"]').click();
        await page.locator('[id="input-title"]').fill("Con số may mắn");
        await page.locator('xpath=//*[@id="__next"]/div/main/div/div/div[2]/div/div[1]/i').click();
        await expect(page.locator('[id="title"]')).toHaveText('Con số may mắn');
    });

    //Verify user can hide the settings panel
    test('UI13-Verify user can hide the settings panel', async ({ page }) => {
        await page.locator('[id="hide-button"]').click();
        await expect(page.locator('#settings-panel')).toBeHidden();
    });

    //Verify user can show the settings panel
    test('UI14-Verify user can show the settings panel', async ({ page }) => {
        await page.locator('[id="hide-button"]').click();
        await expect(page.locator('#settings-panel')).toBeHidden()
        await page.locator('#display-button').click()
        await expect(page.locator('#settings-panel')).toBeVisible();
    });

    //Verify the wheel in fullscreen mode
    test('UI15-Verify that the user can spin the wheel in fullscreen mode', async ({ page }) => {
        await page.locator('[data-testid="fullscreen"]').click();
        const fullscreenContainer = page.locator('xpath=//*[@id="__next"]/div/main/div/div/div[1]')
        await expect(fullscreenContainer).toBeVisible();
    });

    //Verify user can exit fullscreen
    test('UI16-Verify user can exit fullscreen', async ({ page }) => {
        const fullscreenBtn = page.locator('[data-testid="fullscreen"]');
        const container = page.locator('#container-wheel');
        // Enter fullscreen
        await fullscreenBtn.click();
        // Exit fullscreen
        await fullscreenBtn.click();
        // Verify UI visible after exiting fullscreen
        await expect(container).toBeVisible();
    });

    //Verify sound plays on spin
    test('UI17 - Sound on spin', async ({ page }) => {
        await page.goto(url);
        await expect(page.locator('#sound-button')).toBeVisible();
        await page.locator('[data-id="spin-button-number"]').click();
        await expect(page.locator('[data-testid="sound-off-icon"]')).not.toBeVisible();
    });


    //Verify muted sound
    test('UI18 - Muted sound on spin', async ({ page }) => {
        // Mute sound
        await page.locator('#sound-button').click();
        // Verify muted state (icon mute hiển thị)
        const muted = page.locator('xpath=//*[@id="sound-button"]/i')
        await expect(muted).toBeVisible();
        // Spin wheel
        await page.locator('[data-id="spin-button-number"]').click();

    });
});