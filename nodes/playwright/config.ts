import { BrowserPaths } from './types';

export type BrowserType = 'chromium' | 'firefox' | 'webkit';

export const browserPaths: BrowserPaths = {
    'chromium': {
        // chrome-win / chrome-win64 and chrome-linux / chrome-linux64, depending on the
        // Playwright version (Chrome for Testing) and CPU architecture
        windows: ['chrome-win*', 'chrome.exe'],
        linux: ['chrome-linux*', 'chrome'],
        // chrome-mac / chrome-mac-x64 / chrome-mac-arm64, and Chromium.app / Google Chrome for Testing.app
        // depending on the Playwright version and CPU architecture
        darwin: ['chrome-mac*', '*.app', 'Contents', 'MacOS', '*']
    },
    'firefox': {
        windows: ['firefox', 'firefox.exe'],
        linux: ['firefox', 'firefox'],
        // Firefox.app or Nightly.app depending on the Playwright version
        darwin: ['firefox', '*.app', 'Contents', 'MacOS', 'firefox']
    },
    // Matches Playwright's own registry: the launcher sits directly inside webkit-NNNN.
    // On macOS/Linux pw_run.sh sets up the bundled frameworks before starting the browser.
    'webkit': {
        windows: ['Playwright.exe'],
        linux: ['pw_run.sh'],
        darwin: ['pw_run.sh']
    }
};
