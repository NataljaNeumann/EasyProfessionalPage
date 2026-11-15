/**

This script uses a MutationObserver to detect when the `lang` attribute on the `<html>` element changes.
This is a reliable way to catch browser-initiated translations, especially in browsers like Firefox.
When a change is detected, it checks if the new language is one of the known RTL languages
and sets the `dir` attribute on the `<html>` tag accordingly.


MIT License

Copyright (c) 2025-2026 NataljaNeumann@gmx.de

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.

*/

// A comprehensive list of RTL language codes
const rtlLanguages = [
    'ar', 'ara',   // Arabic
    'azb',         // South Azerbaijani (often uses Arabic script in Iran)
    'dv', 'div',   // Dhivehi
    'fa', 'fas',   // Persian / Farsi
    'he', 'iw',    // Hebrew
    'ku', 'kur',   // Kurdish (Sorani dialect)
    'ckb',         // Central Kurdish (Sorani)
    'nqo',         // N'Ko
    'ps', 'pus',   // Pashto
    'rhg',         // Rohingya
    'sd', 'snd',   // Sindhi
    'syr',         // Syriac
    'ug', 'uig',   // Uyghur
    'ur', 'urd',   // Urdu
    'yi', 'yid'    // Yiddish
];

const html = document.documentElement;
const originalLang = html.lang;

// Create a new MutationObserver instance
const observer = new MutationObserver(() => {
    // Check if the language has changed from the original
    if (html.lang && html.lang !== originalLang) {
        const langCode = html.lang.substring(0, 2); // Get the two-letter language code

        // Check if the current language is in our RTL list
        if (rtlLanguages.includes(langCode)) {
            html.dir = 'rtl';
        } else {
            html.dir = 'ltr';
        }
    }
});

// Start observing the <html> element for changes to its attributes, specifically 'lang'
observer.observe(html, { attributes: true, attributeFilter: ['lang'] });
