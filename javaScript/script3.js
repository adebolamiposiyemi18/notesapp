 
//  function red(){
//     document.getElementsByClassName("box")[0].style.backgroundColor = "red"
//  }
//  function blue(){
//     document.getElementsByClassName("box")[0].style.backgroundColor = "blue"
//  }

//  function green(){
// document.getElementsByClassName("box")[0].style.backgroundColor = "green"
//  }

//  function change(color){

// document.getElementsByClassName("box")[0].style.backgroundColor = color
//  }

//  document.getElementById("red").addEventListener("click", () => change("red"))
//  document.getElementById("blue").addEventListener("click", () => change("blue"))
//  document.getElementById("green").addEventListener("click", () => change("green"))

// var input = document.getElementById("taskInput")
// var taskButton = document.getElementById("taskBtn")




taskButton.addEventListener("click", function(){
    var myLi = document.createElement("li")
   var  task = document.createTextNode(input.value)
   var cBox = document.createElement("input")
   cBox.type = "checkbox"
   myLi.appendChild(cBox)
   myLi.appendChild(task)

   document.getElementById("taskList").appendChild(myLi).style.border = "1px solid red"
   input.value = "";
 cBox.addEventListener('checked',function(){
    document.getElementById("tasklist").appendChild(myLi).style.textDecoration = "overline"
 })
        
})

var hello = "yayyy today is thursday"

// var searched = hello.search("today")
//              = hello.match
var searched = hello.replace("today","tonight")
var text = "pink, white, red , black, "

var result = text
console.log(searched)


