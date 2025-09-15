import { defineConfig } from "@playwright/test";

export default defineConfig({
    use: {
        baseURL: 'http://stg-rel.eventxpress.net',
        headless: true,

    },
    reporter: [['line'],['allure-playwright']],

});