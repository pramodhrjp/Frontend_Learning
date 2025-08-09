// If we want to execute JS code outside the browser we need node.js
//window - browser not avaible outside of browser so use console to run in terminal


helloJS(); // NO error becuase of hoisting
function helloJS() {
  console.log("hello JS")
}



hiJS(); //ERROR -- if the function is anonymous function then hoisting doesnt takes place (ReferenceError)
let hiJS = () => console.log("hi JS")

