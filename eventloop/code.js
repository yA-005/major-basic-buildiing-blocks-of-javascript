

// * What are we doing? 
    // * Doing examples to see how microtask and macrotask are managed by eventloop

console.log("Start");

// *Goes to task queue or marcotask queue
setTimeout(function(){
    console.log("From setTimeout function");
}, 0)

// *Goes to microtask queue
Promise.resolve().then(function(){
    console.log("From promise");
});

console.log("End");