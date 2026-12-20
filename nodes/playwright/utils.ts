import { join } from 'path';
import { BrowserType, browserPaths } from './config';
import { platform } from 'os';
import { readdirSync, existsSync } from 'fs';

export function getBrowserExecutablePath(browserType: BrowserType, basePath: string): string {
    const os = platform();
    const files = readdirSync(basePath);

    // Find the browser directory (e.g. chromium-1200). Match "<type>-" so that
    // chromium_headless_shell-1200 is never picked for chromium, and prefer the
    // highest revision when several are present. readdirSync order is not guaranteed.
    const revision = (dir: string): number => parseInt(dir.slice(browserType.length + 1), 10) || 0;
    const browserDir =
        files
            .filter(f => f.startsWith(`${browserType}-`))
            .sort((a, b) => revision(b) - revision(a))[0] ??
        files.find(f => f.startsWith(browserType));
    if (!browserDir) {
        throw new Error(`Browser ${browserType} not found in ${basePath}. Available: ${files.join(', ')}`);
    }

    let pathSegments: string[];
    switch (os) {
        case 'win32':
            pathSegments = browserPaths[browserType].windows;
            break;
        case 'linux':
            pathSegments = browserPaths[browserType].linux;
            break;
        case 'darwin':
            pathSegments = browserPaths[browserType].darwin;
            break;
        default:
            throw new Error(`Unsupported operating system: ${os}`);
    }

    // Handle wildcards in path segments (like webkit-*, chrome-mac*, *.app)
    const resolvedSegments: string[] = [];
    let currentPath = join(basePath, browserDir);

    for (const segment of pathSegments) {
        if (segment.includes('*')) {
            // This is a wildcard - find matching directory
            const regex = new RegExp(
                '^' + segment.split('*').map(s => s.replace(/[.+?^${}()|[\]\\]/g, '\\$&')).join('.*') + '$'
            );
            const dirContents = existsSync(currentPath) ? readdirSync(currentPath).sort() : [];
            const match = dirContents.find(f => regex.test(f));

            if (match) {
                resolvedSegments.push(match);
                currentPath = join(currentPath, match);
            } else {
                resolvedSegments.push(segment); // Keep as-is if no match
                currentPath = join(currentPath, segment);
            }
        } else {
            resolvedSegments.push(segment);
            currentPath = join(currentPath, segment);
        }
    }

    const fullPath = join(basePath, browserDir, ...resolvedSegments);

    // Verify the path exists
    if (!existsSync(fullPath)) {
        throw new Error(
            `Browser executable not found at ${fullPath}\n` +
            `Browser directory: ${join(basePath, browserDir)}\n` +
            `Expected segments: ${pathSegments.join(' > ')}\n` +
            `Resolved path: ${fullPath}`
        );
    }

    return fullPath;
}
