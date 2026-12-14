const { defineConfig } = require('@playwright/test');
module.exports = defineConfig({ testDir: './tests', use: { browserName: 'chromium' }, webServer: { command: 'node tests/server.js', port: 4173, reuseExistingServer: !process.env.CI } });
