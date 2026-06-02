const fs = require('fs');
const path = require('path');

console.log("==================================================");
printCyan("⚙ ARIZONA EXTRACTOR — ЛОКАЛЬНЫЙ ДИАГНОСТИЧЕСКИЙ СКРИПТ");
console.log("==================================================");

function printGreen(text) { console.log(`\x1b[32m✔ ${text}\x1b[0m`); }
function printRed(text) { console.log(`\x1b[31m❌ ${text}\x1b[0m`); }
function printCyan(text) { console.log(`\x1b[36m${text}\x1b[0m`); }
function printYellow(text) { console.log(`\x1b[33m⚠️ ${text}\x1b[0m`); }

let rootPath = process.cwd();
console.log(`Текущая рабочая директория: ${rootPath}`);

// 1. Проверяем наличие папки src/app
const srcAppPath = path.join(rootPath, 'src', 'app');
const rootAppPath = path.join(rootPath, 'app');

let activeAppPath = "";

if (fs.existsSync(srcAppPath)) {
  printGreen("Найдена папка src/app/ (Next.js App Router)");
  activeAppPath = srcAppPath;
} else if (fs.existsSync(rootAppPath)) {
  printYellow("Внимание: папка app/ найдена в корне проекта, а не внутри src/!");
  activeAppPath = rootAppPath;
} else {
  printRed("ОШИБКА: Ни папка src/app/, ни папка app/ не найдены в корне проекта!");
  console.log("-> Убедитесь, что вы запустили этот скрипт внутри папки 'arizona-extractor'.");
  process.exit(1);
}

// 2. Сканируем папку app на наличие опечаток в имени папки dashboard
console.log("\nСканирование структуры папок...");
try {
  const folders = fs.readdirSync(activeAppPath);
  
  // Проверяем наличие папки dashboard
  let dashboardFolder = folders.find(f => f.toLowerCase() === 'dashboard' || f.toLowerCase() === 'dashbord');
  
  if (dashboardFolder) {
    if (dashboardFolder === 'dashboard') {
      printGreen("Папка 'dashboard' названа абсолютно верно и в нижнем регистре.");
    } else if (dashboardFolder === 'Dashboard') {
      printRed(`ОШИБКА: Папка названа с БОЛЬШОЙ буквы: '${dashboardFolder}'!`);
      console.log("-> Next.js App Router СТРОГО чувствителен к регистру. Переименуйте её в 'dashboard' (маленькими буквами).");
    } else if (dashboardFolder.toLowerCase() === 'dashbord') {
      printRed(`ОШИБКА: Папка названа с ОПЕЧАТКОЙ: '${dashboardFolder}' (пропущена буква 'a')!`);
      console.log("-> Переименуйте папку строго в 'dashboard'.");
    }
    
    // Проверяем файлы внутри папки dashboard
    const dashPath = path.join(activeAppPath, dashboardFolder);
    const dashFiles = fs.readdirSync(dashPath);
    console.log(`Содержимое папки ${dashboardFolder}:`, dashFiles);
    
    let pageFile = dashFiles.find(f => f.toLowerCase().startsWith('page.tsx') || f.toLowerCase().startsWith('page.js'));
    
    if (pageFile) {
      if (pageFile === 'page.tsx') {
        printGreen("Файл 'page.tsx' внутри папки dashboard назван абсолютно верно.");
      } else if (pageFile.endsWith('.txt')) {
        printRed(`ОШИБКА: Файл имеет двойное расширение: '${pageFile}' (скрытый .txt)!`);
        console.log("-> Переименуйте его строго в 'page.tsx', убрав расширение .txt на конце.");
      } else if (pageFile === 'Page.tsx') {
        printRed("ОШИБКА: Файл назван с БОЛЬШОЙ буквы: 'Page.tsx'!");
        console.log("-> Переименуйте его строго маленькими буквами: 'page.tsx'.");
      } else {
        printYellow(`Внимание: найден файл '${pageFile}'. Рекомендуется использовать 'page.tsx'.`);
      }
    } else {
      printRed("ОШИБКА: Внутри папки dashboard нет файла страницы (page.tsx)!");
    }
  } else {
    printRed("ОШИБКА: Папка 'dashboard' вообще не найдена в директории app/!");
    console.log("Доступные папки в app/:", folders);
  }

  // Проверяем наличие старых конфликтующих подпапок
  let keysFolder = folders.find(f => f.toLowerCase() === 'keys');
  let subFolder = folders.find(f => f.toLowerCase() === 'subscription');
  let setFolder = folders.find(f => f.toLowerCase() === 'settings');

  if (keysFolder || subFolder || setFolder) {
    printYellow("Внимание: у вас в app/ остались старые конфликтующие папки (keys, subscription, settings)!");
    console.log("-> Удалите эти подпапки из app/, так как теперь все вкладки встроены в один файл dashboard/page.tsx.");
  }

} catch (err) {
  printRed(`Не удалось просканировать директорию app: ${err.message}`);
}

console.log("\n==================================================");
printCyan("ОТЛАДКА ЗАВЕРШЕНА. Выполните рекомендации выше!");
console.log("==================================================");
