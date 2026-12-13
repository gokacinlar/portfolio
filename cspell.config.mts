import { defineConfig } from "cspell";

export default defineConfig({
    version: "0.2",
    import: ["@cspell/dict-tr-tr/cspell-ext.json"],
    language: "en-US, tr-TR",
    languageSettings: [
        {
            "languageId": "javascript,typescript,php",
            "locale": "en-US, tr-TR",
            "caseSensitive": true
        }
    ]
});