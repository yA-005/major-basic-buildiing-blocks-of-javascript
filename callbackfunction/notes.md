
# Callback function 

## 1. What is a callback function 

- A callback function is just a function which is been passed into another function 

- **that will be called later**

- a callback function is declared with `two accepting parameters` 

- two functions will be required to complete the cycle of callback functions 

- let's name then A and B 

- **A will have callback qualities**

- *B will consume A's callback qualities*

- **But the cycle would be complete when `A is called and B is passed in A`**

```Javascript 


// * make a callback function 
// * a callback function is declared with two parameters
var callBack = function(personName, callback) {
    const funMessage = `Hello, ${personName}`
    callback(funMessage)
}

// *how to consume a callback function 
var printerFunction = function(takeAMessage){
    console.log(takeAMessage);
    console.log(typeof(takeAMessage));
}

callBack("Alex", printerFunction);
```