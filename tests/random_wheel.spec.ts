import { test, expect } from '@playwright/test'
import { RandomWheel } from '../pages/random_wheel_page'

test.describe('Random Wheel', () => {
    //Verify save when empty names
    test('RW01- Verify save when empty names', async ({ page }) => {
        const wheel = new RandomWheel(page)
        await wheel.open()
        await wheel.entertNames('');
        await expect(wheel.SaveButton).toBeEnabled();
    });

    //verify save when spaces-only names
    test('RW02- verify save when spaces-only names', async ({ page }) => {
        const wheel = new RandomWheel(page)
        await wheel.open()
        await wheel.entertNames(' ');
        await expect(wheel.SaveButton).toBeEnabled();
    });

    //Verify user can add multiple names separated by commas
    test('RW03-Verify user can add multiple names separated by commas', async ({ page }) => {
        const wheel = new RandomWheel(page)
        await wheel.open()
        await wheel.entertNames('Hải,Nam,Tú');
        await wheel.save()
        await expect(wheel.nameInList('Hải')).toHaveCount(1);
        await expect(wheel.nameInList('Nam')).toHaveCount(1);
        await expect(wheel.nameInList('Tú')).toHaveCount(1)
    });

    //Verify adding one name to the list
    test('RW04-Verify adding one name to the list', async ({ page }) => {
        const wheel = new RandomWheel(page)
        await wheel.open()
        await wheel.entertNames('Tùng');
        await wheel.save()
        await expect(wheel.nameInList('Tùng')).toBeVisible();

    });

    //verify save when duplicate names
    test('RW05 - verify save when duplicate names', async ({ page }) => {
        const wheel = new RandomWheel(page);
        await wheel.open();
        await wheel.entertNames('Mai,Mai');
        await wheel.save();
        await expect(wheel.nameInList('Mai')).toHaveCount(2);
    });

    //Verify spin when without names
    test('RW06 - Spin without names', async ({ page }) => {
        const wheel = new RandomWheel(page);
        await wheel.open();
        await expect(wheel.spinButton).toBeDisabled();
    });

    //Verify spin when there is only one name
    test('RW07 - Spin with one name', async ({ page }) => {
        const wheel = new RandomWheel(page);
        await wheel.open();

        await wheel.entertNames('Tùng');
        await wheel.save();
        await expect(wheel.spinButton).toBeDisabled();
    });

    //Verify spin  when a list of names has been added
    test('RW08 - Verify spin with multiple names', async ({ page }) => {
        const wheel = new RandomWheel(page);
        const names = ['Hải', 'Nam', 'Tú'];
        await wheel.open();
        await wheel.entertNames(names.join(','));
        await wheel.save();
        await wheel.spin();
        const result = await wheel.getResult();
        expect(names).toContain(result);
    });

    //Verify user can delete a name from list
    test('RW09 - Verify delete name', async ({ page }) => {
        const wheel = new RandomWheel(page);

        await wheel.open();
        await wheel.entertNames('Hải,Nam');
        await wheel.save();

        await wheel.deleteName('Hải');
        await expect(wheel.nameInList('Hải')).toHaveCount(0);
    });

    //Verify user can hide a name without deleting
    test('RW10 - Verify user can hide a name without deleting', async ({ page }) => {
        const wheel = new RandomWheel(page);

        await wheel.open();
        await wheel.entertNames('Hải,Tu');
        await wheel.save();

        await wheel.HideName('Hải');

        await expect(wheel.nameInList('Hải')).toHaveCount(1);
        await expect(wheel.wheelText('Hải')).toHaveCount(0);
    });

    //Verify user can remove all names
    test('RW11 - Verify user can remove all names', async ({ page }) => {
        const wheel = new RandomWheel(page);

        await wheel.open();
        await wheel.entertNames('Hải,Nam,Tú');
        await wheel.save();

        await wheel.clearButton.click();
        await expect(wheel.confirmClearAllButton()).toBeVisible();
        await wheel.confirmClearAllButton().click();

        await expect(wheel.nameListItems).toHaveCount(0);
        await expect(page.locator('svg text', { hasText: /.+/ })).toHaveCount(0);
    });
    test('RW12 - Verify Cancel does not remove names', async ({ page }) => {
        const wheel = new RandomWheel(page);

        await wheel.open();
        await wheel.entertNames('Hải,Nam,Tú');
        await wheel.save();
        await wheel.clearButton.click();
        await expect(wheel.cancelClearAllButton()).toBeVisible();
        await wheel.cancelClearAllButton().click();

        // list vẫn còn 3 name
        await expect(wheel.nameListItems).toHaveCount(3);

        // vòng xoay vẫn còn text
        await expect(page.locator('svg text', { hasText: 'Hải' })).toHaveCount(1);
        await expect(page.locator('svg text', { hasText: 'Nam' })).toHaveCount(1);
        await expect(page.locator('svg text', { hasText: 'Tú' })).toHaveCount(1);
    });
    test('RW13 - Verify user can hide player from result modal', async ({ page }) => {
        const wheel = new RandomWheel(page);
        const names = ['Hải', 'Nam', 'Tú'];

        await wheel.open();
        await wheel.entertNames(names.join(','));
        await wheel.save();

        await wheel.spin();
        const result = await wheel.getResult();

        // click Hide player
        await wheel.hideResultButton().click();

        // modal đóng
        await expect(wheel.resultModal).toBeHidden();

        // player vẫn còn trong list
        await expect(wheel.nameInList(result)).toHaveCount(1);

        // player KHÔNG còn trong vòng xoay (SVG)
        await expect(page.locator('svg text', { hasText: result })).toHaveCount(0);
    });

    test('RW14 - Verify user can close result modal using close icon', async ({ page }) => {
        const wheel = new RandomWheel(page);
        const names = ['Hải', 'Nam', 'Tú'];

        await wheel.open();
        await wheel.entertNames(names.join(','));
        await wheel.save();

        await wheel.spin();
        const result = await wheel.getResult();

        // click dấu X
        await wheel.closeResultModal();

        // modal đã đóng
        await expect(wheel.resultModal).toBeHidden();

        // dữ liệu KHÔNG đổi
        await expect(wheel.nameListItems).toHaveCount(3);

        // người chơi vẫn còn trong vòng xoay
        await expect(page.locator('svg text', { hasText: result })).toHaveCount(1);
    });


});