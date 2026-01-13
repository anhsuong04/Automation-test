import { test, expect } from '@playwright/test'
import { RandomNumber } from '../pages/random_number_page'

test.describe('Random Number', () => {

    //Verify spin when Min is less than Max
    test('RN01 spin when Min is less than Max', async ({ page }) => {
        const random = new RandomNumber(page)
        await random.open()
        await random.setMin('1')
        await random.setMax('1000')
        await random.spin()
        await random.expectResultInRange(1,1000);
    });

    //Verify spin when Min equals Max
    test('RN02-Verify spin when Min equals Max', async ({ page }) => {
        const random = new RandomNumber(page)
        await random.open()
        await random.setMin('50')
        await random.setMax('50')
        await random.spin()
        await random.expectErrorDisplayed()
    });

    //Verify spin when Min is greater than Max 
    test('RN03-Verify spin when Min is greater than Max ', async ({ page }) => {
        const random = new RandomNumber(page)
        await random.open()
        await random.setMin('100')
        await random.setMax('1')
        await random.spin()
        await random.expectErrorDisplayed()
    });

    //Verify spin when Character input
    test('RN04-Verify spin when Character input ', async ({ page }) => {
        const random = new RandomNumber(page)
        await random.open()
        await random.setMin('cd')
        await test.expect(random.minInput).toHaveValue('0');
    });

    //Verify spin  when Special Character inpuT
    test('RN05-Verify spin  when Special Character input', async ({ page }) => {
        const random = new RandomNumber(page)
        await random.open()
        await random.setMin('*?')
        await test.expect(random.minInput).toHaveValue('0');
    });

    //Verify spin  when Decimal number input
    test('RN06-Verify spin  when Decimal number input', async ({ page }) => {
        const random = new RandomNumber(page)
        await random.open()
        await random.setMin('2.5')
        const value = await random.minInput.inputValue();
        expect(Number(value)).toBeGreaterThanOrEqual(0)
    });

    //Verify spin  when  Negative number input
    test('RN07 - Negative number input', async ({ page }) => {
        const random = new RandomNumber(page);

        await random.open();
        await random.setMin('-2');

        const value = await random.minInput.inputValue();
        expect(Number(value)).toBeGreaterThanOrEqual(0);
    });

    //Verify the spin when default Min value
    test('RN08 - Verify the spin when default Min value', async ({ page }) => {
        const random = new RandomNumber(page);

        await random.open();
        await random.setMax('300');
        await random.spin();

        await random.expectResultInRange(0, 300);
    });

    //Verify the spin when default Max value
    test('RN09 - Verify the spin when default Max value', async ({ page }) => {
        const random = new RandomNumber(page);

        await random.open();
        await random.setMin('10');
        await random.spin();

        await random.expectResultInRange(10, 100);
    });

    //Verify the spin when default values for both inputs
    test('RN10 - Verify the spin when default values for both inputs', async ({ page }) => {
        const random = new RandomNumber(page);

        await random.open();
        await random.spin();

        await random.expectResultBasedOnInputs();
    });

    //Verify the spin when preset value buttons
    test('RN11 - Verify spin with random preset button', async ({ page }) => {
        const random = new RandomNumber(page);

        await random.open();
        await random.clickRandomPreset();
        await random.spin();

        await random.expectResultBasedOnInputs();
    });

    test('RN12 - Verify Done button returns to Random Number page', async ({ page }) => {
        const random = new RandomNumber(page);

        await random.open();
        await random.clickRandomPreset();
        await random.spin();

        // click Done
        await random.clickDone();

        // verify vẫn ở Random Number page
        await expect(random.minInput).toBeVisible();
        await expect(random.maxInput).toBeVisible();
    });

});