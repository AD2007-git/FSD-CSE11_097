const fs = require('fs');

console.log('1. Sync: Start');

// Scheduled in the Timers phase
setTimeout(() => {
  console.log('4. setTimeout (0ms) - Timers phase');
}, 0);

// Scheduled in the Check phase
setImmediate(() => {
  console.log('5. setImmediate - Check phase');
});

// Microtask: runs right after the current synchronous operation finishes
process.nextTick(() => {
  console.log('3. process.nextTick - Microtask queue (highest priority)');
});

console.log('2. Sync: End');

// Inside an I/O cycle, setImmediate consistently runs before setTimeout
fs.readFile(__filename, () => {
  console.log('\n--- Inside fs.readFile I/O callback ---');

  setTimeout(() => {
    console.log('C. I/O setTimeout (0ms) - Timers phase');
  }, 0);

  setImmediate(() => {
    console.log('B. I/O setImmediate - Check phase');
  });

  process.nextTick(() => {
    console.log('A. I/O process.nextTick - Microtask queue');
  });
});