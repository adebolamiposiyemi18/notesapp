console.log("hi people")

//  for(a = 0; a < 10; a++){
//     console.log("hello" + " " + a)
//  }

//  var a = 1
//  while(a < 6){
//      console.log("hello")
//     a++
// }

//  var a= 1
//  do{
//      console.log("do first")
//      a++
//  }
//  while(a < 5)

 function add(x,y){
  return x + y

  console.log (add(1,3))
 }

 
function sub(){
    var num = 12
    var num2 = 15
    console.log(num2 - num)
}

var car = {

    brand:"MERCEDES",
    tyres:4,
    iskey:true,
    others:{
    colour:"red",
    platenumber:"abcd432"
    }
}

// document.write('my car brand is a ' + car.brand + ", " + car.others.colour+ ", " +car.tyres+ ", " +
//     car.others.platenumber)

//     document.write("my name is adebolanle:")
//     document.writeln("my name is adebolanle")  

    
//   var value = "";
//   var num1 = prompt("enter the first value",value)
//   var num2 = prompt("enter the second value",value)
//   var result = eval(num1 * num2)
//   document.write("the result of multiplying :" + num1 + " and " + num2 + " is: " + result) 


  var stuff= [ "money", 150 , "hair", "bag" ]

  console.log(stuff)



stuff.pop(3,)
  stuff.unshift("shoes")

  // console.log(document.getElementById("lol").innerHTML)

  function handleclick(){
var userinp = document.getElementById("inp").value

console.log(userinp)
  }
    var num = ""

function getval(x){
  if(x === "="){
  console.log(eval(num))
  }
  else{
   num += x
    console.log(x) 
  }
  
}


function submit(){
var names = []
var thenames = document.getElementById("name").value
names.push(document.getElementById("name").value)
console.log(names)

for(i = 0 ; i < names.length ; i++){
 document.getElementById("display").innerHTML += (names[i]) + "<br>"
 }

}

var turn = 1

function play(event){
if(turn == 1){
event.srcElement.innerText = "X"
turn = 2
}
else if(turn == 2 ){
  event.srcElement.innerHTML = "O"
  turn = 1
}
var one = document.getElementById("one").innerHTML
var two = document.getElementById("two").innerHTML
var three = document.getElementById("three").innerHTML
var four = document.getElementById("four").innerHTML
var five = document.getElementById("five").innerHTML
var six = document.getElementById("six").innerHTML
var seven = document.getElementById("svn").innerHTML
var eight = document.getElementById("eight").innerHTML
var nine = document.getElementById("nine").innerHTML
if(one && two )
}



