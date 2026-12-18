const fs = require('fs');
const path = require('path');

function calculateEV(spins, betSize, rtpPercent) {
  const rtp = rtpPercent / 100;
  const totalTurnover = spins * betSize;
  const expectedReturn = totalTurnover * rtp;
  const expectedLoss = totalTurnover - expectedReturn;

  return {
    spins,
    betSize,
    rtpPercent,
    totalTurnover: Number(totalTurnover.toFixed(2)),
    expectedReturn: Number(expectedReturn.toFixed(2)),
    expectedLoss: Number(expectedLoss.toFixed(2))
  };
}

function loadOperators() {
  const filePath = path.join(__dirname, '..', 'data', 'operators.json');
  return JSON.parse(fs.readFileSync(filePath, 'utf8'));
}

const sample = calculateEV(500, 10, 96.2);
console.log('Расчёт сессии:', sample);
console.log('Операторы в справочнике:', loadOperators().map(o => `${o.name} (${o.url})`));
