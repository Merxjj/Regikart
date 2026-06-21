import fs from 'fs';

const contentPath = 'C:\\Users\\meraj\\.gemini\\antigravity-ide\\brain\\25930901-014c-4647-8597-ae2ff1af3346\\.system_generated\\steps\\7\\content.md';
let html = fs.readFileSync(contentPath, 'utf8');

// Strip script and style tags completely
html = html.replace(/<script[^>]*>([\s\S]*?)<\/script>/gi, '');
html = html.replace(/<style[^>]*>([\s\S]*?)<\/style>/gi, '');

// Clean tags and print
const cleanText = html.replace(/<[^>]+>/g, ' \n ').replace(/\s+/g, ' ');
console.log('--- Body Text Output ---');
console.log(cleanText.slice(0, 8000));
