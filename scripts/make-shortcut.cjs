/* Создаёт ярлык «UML Академия.url» на рабочем столе (Windows).
   Запуск: node scripts/make-shortcut.cjs [URL]                     */
'use strict';
const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const target = process.argv[2] ||
  'file:///C:/Users/777/.zcode/workspace/default/uml-academy/index.html';
const iconFile = path.join(__dirname, '..', 'assets', 'icon.ico');

let desktop;
try {
  desktop = execSync(
    'powershell.exe -NoProfile -Command "[Environment]::GetFolderPath(\'Desktop\')"',
    { encoding: 'utf8' }
  ).trim();
} catch (e) {
  desktop = path.join(process.env.USERPROFILE || '.', 'Desktop');
}

const content =
  '[InternetShortcut]\r\n' +
  'URL=' + target + '\r\n' +
  'IconFile=' + iconFile + '\r\n' +
  'IconIndex=0\r\n';

const dest = path.join(desktop, 'UML Академия.url');
fs.writeFileSync(dest, content, 'utf8');
console.log('Ярлык создан:', dest);
console.log(content);
