import { test, expect } from '@playwright/test';

test('Get all products list using intercept', async ({ page }) => {

    // Intercept API request
    await page.route(
        '**/api/productsList',

        async (route) => {

            console.log('Products API intercepted');

            // Continue request to server
            await route.continue();

        }
    );

    // Start waiting for response
    const responsePromise =
    page.waitForResponse(
        '**/api/productsList'
    );

    // Open website
    await page.goto(
        'https://automationexercise.com/'
    );

    // Manually trigger API request
    await page.evaluate(async () => {

        await fetch(
            'https://automationexercise.com/api/productsList'
        );

    });

    // Capture response
    const response =
    await responsePromise;

    // Verify status code
    expect(response.status())
    .toBe(200);

    // Convert response into JSON
    const body =
    await response.json();

    console.log(body);

});
