const EventEmitter = require('events');
class FakeButton {
  constructor(id) {
    this.id = id;
    this.emitter = new EventEmitter();
  }
  addEventListener(eventType, callback) {
    this.emitter.on(eventType, callback);
  }

  removeEventListener(eventType, callback) {
    this.emitter.off(eventType, callback);
  }

  click() {
    const eventObj = {
      type: 'click',
      target: this.id,
      timestamp: Date.now()
    };
    this.emitter.emit('click', eventObj);
  }
}
const submitBtn = new FakeButton('submit-btn');

// Define a named handler so we can remove it later
const onClickHandler = (event) => {
  console.log(`[${event.type}] on #${event.target} at ${event.timestamp}`);
};

const secondaryHandler = () => {
  console.log('Analytics: Button click tracked!');
};
submitBtn.addEventListener('click', onClickHandler);
submitBtn.addEventListener('click', secondaryHandler);

console.log('--- First Click ---');
submitBtn.click();
submitBtn.removeEventListener('click', onClickHandler);

console.log('--- Second Click (after removing onClickHandler) ---');
submitBtn.click();