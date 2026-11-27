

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