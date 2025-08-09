const handleDev = (pointerFlag) => {
  if (pointerFlag) {
    document.getElementById("my_div1").style.color = "black";
    document.getElementById("my_div1").style.background = "#93f179ff";
    document.getElementById("my_div1").style.boxShadow = "10px 20px #b9b2b2ff";
    
  } else {
    //document.getElementById("my_div1").style.color = "green;";
    document.getElementById("my_div1").style.background = "";;
    document.getElementById("my_div1").style.boxShadow = "";

  }
};