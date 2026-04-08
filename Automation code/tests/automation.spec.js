
import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
    //Login 
    await page.goto('https://microsoft.yosuite.net/signin');
    await page.getByRole('textbox', { name: 'Email *' }).fill('wawoyep961@besenica.com');
    await page.getByRole('textbox', { name: 'Password *' }).fill('HUG5dkQIJq@');
    await page.getByRole('button', { name: 'Sign in' }).click();
    // await page.waitForLoadState('networkidle');
    // await page.waitForLoadState('load');
    await page.waitForTimeout(15000);


    // Add New Employee
    await page.getByRole('link').nth(2).click();
    // await page.waitForLoadState('load');
    // await page.waitForLoadState('networkidle');
    // await page.waitForLoadState('load');
    await page.waitForTimeout(15000);
    // await page.getByRole('button', { name: 'Add New Employee' }).waitFor({ timeout: 5000 });
    await page.getByRole('button', { name: 'Add New Employee' }).click();
    await page.waitForTimeout(15000);
    // await page.waitForLoadState('load');
    // await page.waitForLoadState('networkidle');

    await page.getByRole('textbox', { name: 'Staff Id *' }).fill('QAQ123');
    await page.waitForTimeout(5000);
    await page.getByRole('textbox', { name: 'First Name *' }).fill('QA');
    await page.waitForTimeout(5000);
    await page.getByRole('textbox', { name: 'Last Name *' }).fill('Test data');
    await page.waitForTimeout(5000);

    await page.getByRole('combobox', { name: 'Status *' }).click();
    await page.locator('div').filter({ hasText: /^Active$/ }).nth(3).click();
    await page.waitForTimeout(3000);

    await page.getByRole('textbox', { name: 'Identification Number *' }).fill('4321');
    await page.getByRole('button', { name: 'Next', exact: true }).click();
    // await page.waitForLoadState('networkidle');
    // await page.waitForLoadState('load');
    await page.waitForTimeout(3000);


    await page.getByRole('textbox', { name: 'Official Email *' }).fill('test@gmail.com');
    await page.locator('#address_group_present_address_street_1').fill('Dhaka');
    await page.locator('#address_group_present_address_country').click();

    await page.locator('div').filter({ hasText: /^Bangladesh$/ }).nth(4).click();
    await page.getByRole('combobox', { name: 'Division *' }).click();
    await page.locator('div').filter({ hasText: /^Dhaka$/ }).nth(3).click();
    await page.getByRole('combobox', { name: 'City *' }).click();

    await page.locator('#address_group_present_address_city_list_0 > .ant-select-item-option-content > .ant-flex.css-1c4093i.ant-flex-align-start.ant-flex-justify-space-between > .ant-flex').click();
    await page.locator('#address_group_present_address_zip').fill('1212');
    await page.getByRole('checkbox', { name: 'Same as Present Address' }).check();
    await page.getByRole('button', { name: 'Next', exact: true }).click();

    await page.waitForLoadState('networkidle');
    await page.waitForLoadState('load');
    await page.getByRole('combobox', { name: 'Job Type *' }).click();
    await page.getByText('Full Time').click();
    await page.getByRole('combobox', { name: 'Job Title *' }).click();
    await page.getByText('Meme Template Creator').click();
    await page.getByRole('combobox', { name: 'Department *' }).click();
    await page.getByRole('option', { name: 'Finance' }).click();
    await page.getByRole('textbox', { name: 'Joining Date *' }).click();
    await page.getByText('8').first().click();
    await page.getByRole('combobox', { name: 'Job Location *' }).click();
    await page.locator('div').filter({ hasText: /^Gilbert Branch$/ }).nth(3).click();
    await page.getByRole('combobox', { name: 'Shift *' }).click();
    await page.getByText('Morning Shift').click();

    await page.waitForLoadState('networkidle');
    await page.waitForLoadState('load');
    await page.getByRole('button', { name: 'Next', exact: true }).click();
    await page.waitForLoadState('networkidle');
    await page.getByRole('button', { name: 'Next', exact: true }).click();
    await page.waitForLoadState('networkidle');
    await page.getByRole('button', { name: 'Next', exact: true }).click();
    await page.waitForLoadState('networkidle');
    await page.getByRole('button', { name: 'Submit', exact: true }).click();
    await page.waitForLoadState('networkidle');
    await page.locator('a:nth-child(10)').click();
    await page.waitForLoadState('networkidle');
    await page.waitForLoadState('load');

    await page.getByRole('button', { name: 'Add New' }).click();
    await page.getByRole('textbox', { name: 'Stock Name *' }).fill('QA Test');
    await page.getByRole('combobox', { name: 'Stock Category *' }).click();
    await page.locator('#stock_category_option_id_list_2 > .ant-select-item-option-content > .ant-flex.css-1c4093i.ant-flex-align-start.ant-flex-justify-space-between > .ant-flex').click();
    await page.getByRole('textbox', { name: 'Stock Location *' }).click();

    await page.getByRole('textbox', { name: 'Stock Location *' }).fill('ASDF');
    await page.getByRole('spinbutton', { name: 'stock' }).click();
    await page.getByRole('textbox', { name: 'Stock Location *' }).fill('ASDF1');
    await page.getByRole('spinbutton', { name: 'stock' }).fill('100');
    await page.getByRole('button', { name: 'Save' }).click();
});