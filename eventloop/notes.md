

# Event Loop 

## What is event loop? 

- As Javascript is a single-threaded language i.e a single things is run/executed at a time 

- The role of event loop is to decide `what will run next` 

- The task are divided into two parts 

    - **Microtask like promises**
    
    - **Macrotask like setTimeout** 

```Javascript 
// JavaScript runs ONE thing at a time (single-threaded).
// The event loop decides WHAT runs next.

console.log("1: Start");

setTimeout(() => {
  console.log("2: Timeout callback");   // goes to the task queue
}, 0);

Promise.resolve().then(() => {
  console.log("3: Promise callback");   // goes to the microtask queue
});

console.log("4: End");

// OUTPUT ORDER:
// 1: Start
// 4: End
// 3: Promise callback
// 2: Timeout callback
```

![alt text](image.png)