const fs = require("fs");


const DOWNLOAD_SPEED = 20; 
const TIME_LIMIT = 300;
const MAX_CAPACITY = DOWNLOAD_SPEED * TIME_LIMIT;

const input = `
[FILE] evidence_01.dat | Size: 450 MB | Val: 2500 Credits
[FILE] photo_ceo_vacation.jpg | Size: 12 MB | Val: 10 Credits
[FILE] blueprint_omega.cad | Size: 1200 MB | Val: 8500 Credits
[FILE] email_backup.zip | Size: 300 MB | Val: 1200 Credits
[FILE] financial_report_2024.xls | Size: 40 MB | Val: 600 Credits
[FILE] security_logs.txt | Size: 150 MB | Val: 50 Credits
[FILE] project_x_source_code.tar | Size: 800 MB | Val: 5000 Credits
[FILE] meeting_minutes.doc | Size: 5 MB | Val: 20 Credits
`;


function parseInput(text) {
  const lines = text.trim().split("\n");
  return lines.map(line => {
    const nameMatch = line.match(/\[FILE\]\s(.+?)\s\|/);
    const sizeMatch = line.match(/Size:\s(\d+)\sMB/);
    const valueMatch = line.match(/Val:\s(\d+)\sCredits/);

    return {
      name: nameMatch[1],
      size: parseInt(sizeMatch[1]), 
      value: parseInt(valueMatch[1])
    };
  });
}

const files = parseInput(input);


function knapsack(items, capacity) {
  const n = items.length;

  const dp = Array(n + 1)
    .fill(null)
    .map(() => Array(capacity + 1).fill(0));

  
  for (let i = 1; i <= n; i++) {
    for (let w = 0; w <= capacity; w++) {
      if (items[i - 1].size <= w) {
        dp[i][w] = Math.max(
          items[i - 1].value + dp[i - 1][w - items[i - 1].size],
          dp[i - 1][w]
        );
      } else {
        dp[i][w] = dp[i - 1][w];
      }
    }
  }

 
  let w = capacity;
  const selected = [];

  for (let i = n; i > 0; i--) {
    if (dp[i][w] !== dp[i - 1][w]) {
      selected.push(items[i - 1]);
      w -= items[i - 1].size;
    }
  }

  return {
    maxValue: dp[n][capacity],
    selected
  };
}

const result = knapsack(files, MAX_CAPACITY);


const totalSize = result.selected.reduce((sum, f) => sum + f.size, 0);
const totalTime = totalSize / DOWNLOAD_SPEED;


console.log("Vybrané soubory:");
result.selected.forEach(f =>
  console.log(`- ${f.name} (${f.size} MB, ${f.value} Credits)`)
);

console.log("\nCelková hodnota:", result.maxValue, "Credits");
console.log("Celkový čas:", totalTime.toFixed(2), "sekund");