let browser = "Chrome";
function checkBrowserVersion(callback) {
    setTimeout(() => {
        callback(browser);
    }, 2000);
}
function displayBrowserVersion(chrome) {
    console.log("Browser version using callback: " + chrome);
}
checkBrowserVersion(displayBrowserVersion);