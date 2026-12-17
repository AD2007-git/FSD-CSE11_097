import EventEmitter from 'events';
class CustomEmitter extends EventEmitter {
  greet(name) {
    this.emit('greet', name);
  }

  exit(code = 0) {
    this.emit('exit', code);
  }
}
const myEmitter = new CustomEmitter();
myEmitter.on('greet', (name) => {
  console.log(`Hello, ${name}! Welcome to Node.js events.`);
});

myEmitter.once('exit', (code) => {
  console.log(`Exiting application with code ${code}... Goodbye!`);
  process.exit(code);
});
myEmitter.greet('Developer');
myEmitter.exit(0);