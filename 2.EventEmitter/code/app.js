const EventEmitter = require("events");

class Emitter extends EventEmitter {}

const myEmitter = new Emitter();

myEmitter.on("foo", () => {
  console.log("An event foo occurred.");
});

myEmitter.on("foo", (x) => {
  console.log("An event foo occurred.");
  console.log(x);
});

myEmitter.once("bar", () => {
  console.log("An event bar occurred");
});

console.log(myEmitter);
myEmitter.emit("foo");
myEmitter.emit("foo", "some text for the parameter");
myEmitter.emit("foo", "some different text for the parameter");
myEmitter.emit("bar");
console.log(myEmitter);
