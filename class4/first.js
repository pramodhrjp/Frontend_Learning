//Type: Named Function

function appendData() {

  document.getElementById("first_div").innerHTML = "<strong>Hello World!</strong>";
}


//Type: Anonymous function
//var, let, const


let divData = function () {
  
  document.getElementById("second_div").innerHTML = "<strong>second div data - second button</strong>";
}

//Here divData is called function expression


//Arrow function

let divData2 = () => document.getElementById("second_div").innerHTML = "<strong>Hello World</strong>"


let captureTxt = function (t) {
  document.getElementById("second_div").innerHTML = t.value;
};


function formSubmit() {
  alert("Form submitted")
}

let bodyload = () => {
  alert("HTML body is loaded")
}


function someAnimation(flag) {
  if (flag) {
      document.getElementById("first_div").innerHTML =  "Mouse pointer is on top of div 1";   
  }else {
    document.getElementById("first_div").innerHTML = "";  
  }
}