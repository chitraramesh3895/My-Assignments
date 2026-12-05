
import { chromium, webkit, test } from 'playwright/test';

test('Launch RedBus in Edge and Flipkart in Webkit', async () => {

    // Launch Edge browser
    let edgeBrowser = await chromium.launch({channel:'msedge', headless:false});

    // Create Edge page
    let edgePage = await edgeBrowser.newPage();

    // Navigate to RedBus
    await edgePage.goto('https://www.redbus.in');

    // Print title and URL
    console.log(await edgePage.title());
    console.log(edgePage.url());


    // Launch Webkit browser
    let webkitBrowser = await webkit.launch({headless:false});

    // Create Webkit page
    let webkitPage = await webkitBrowser.newPage();

    // Navigate to Flipkart
    await webkitPage.goto('https://www.flipkart.com');

    // Print title and URL
    console.log(await webkitPage.title());
    console.log(webkitPage.url());


    // Close browsers
    await edgeBrowser.close();
    await webkitBrowser.close();

});
