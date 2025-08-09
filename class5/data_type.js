const handleSubmit = () => {
  if (document.getElementById("user_name").value === "") {
    document.getElementById("error_container").innerHTML = "<strong>Please Enter your Username!</strong>";
    document.getElementById("error_container").style.color = "red";
    return false
  }
}

const checkLength = () => {
  let len = document.getElementById("user_name").value.length;
  if (len > 10) {
    document.getElementById("error_container").innerHTML =
      "<strong>Lenght should not be more than 10</strong>";
    document.getElementById("error_container").style.color = "red";
  }
}

function checkDataTypes() {
  let num1 = 10;
  let num2 = 10.5;
  console.log("vaue of num1 is ", num1, "and value of num2 is", num2);
  let str = "this is javascript";
  console.log(str);
  let flag = true;
  console.log(flag);
  let x = undefined;
  console.log(x);
  let y = null;
  console.log(y);
  //--------------------------------------------------
  let car = {
    color: "red",
    make: "maruti",
    CC: 1200,
    feature: ["automatic", "AC"],
    models: {
      model1: "swift",
      model2: "Celerio",
    },
    func: function () {
      return "this is a function inside our object";
    },
  };
  //let obj2 = new Object();
  console.log(car.color); //red
  console.log(car.feature[0], car.feature[1], car.func());
  console.log(car.models.model1);
  console.log(car.func());

  let topics = [
    "HTMl",
    "CSS",
    "JS",
    { key1: "a", key2: "b" },
    ["react", "djano"],
    innerFunc(),
  ];
  //let topics2 = new Array()
  console.log(topics[0]);
  console.log(topics[3]);
  console.log(topics[4]);
  console.log(topics[4][0]);
  console.log(topics[5]);

  function innerFunc() {
    return "this is inner function";
  }

  let arr1 = [myFunc()];
  function myFunc() {
    return 5;
  }
  console.log(arr1[0]);

  //  typeof arr1 returns "object" Because arrays are built on top of the Object type
  console.log("typeof arr1-->", typeof arr1); //object
  console.log("Array.isArray-->", Array.isArray(arr1));

  let obj1 = {};
  console.log(typeof obj1); //Object; class name is Object - inbuilt class nobody is creating it
  console.log(obj1 instanceof Object); //true
}