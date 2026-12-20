import { BrowserPaths } from './types';

export type BrowserType = 'chromium' | 'firefox' | 'webkit';

export const browserPaths: BrowserPaths = {
    'chromium': {
        windows: ['chrome-win', 'chrome.exe'],
        linux: ['chrome-linux', 'chrome'],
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
    'webkit': {
        windows: ['webkit-*', 'Playwright.exe'],
        linux: ['webkit-*', 'minibrowser-gtk', 'pw_run.sh'],
        darwin: ['webkit-*', 'Playwright.app', 'Contents', 'MacOS', 'Playwright']
    }
};
