
// var studentName;
// var course;
// var hobby;

// studentName = "Adebolanle Adeyemi"
// course = "Software Enginnering"
// hobby = "Swimming"

// function displayProfile(){
//     document.getElementById("name").innerHTML =  "Name:" + studentName
//     document.getElementById("course").innerHTML =  course
//     document.getElementById("hobby").innerHTML =  hobby
// }

// console.log(Math)
var timer;
function countdown(){
  var counter = Number(document.getElementById("userInp").value)


  document.getElementById("display").innerHTML = counter


  function timer(){
    var display = Number(document.getElementById("display").innerHTML)
    if(display > 0){
      document.getElementById("display").innerHTML--

    }else{
    clearInterval(timer);
    }
  }
  timer = setInterval(timer, 1000)
}

//   clearInterval(countdown)
//   document.getElementById("display").innerHTML = count


//   countdown = setInterval(function(){
// count-- 
//  document.getElementById("display").innerHTML = count
  
//   if(count <= 0){
//     clearInterval(countdown)
//   }

//   },1000 )
// }



function rockBtn(){
    var rock = "./rock.jpeg"
    document.getElementById("image").src = rock

 var images = [
    "./rock.jpeg",
    "./scissor.jpeg",
    "./paper.jpeg"
 ]
 var randomImage = Math.floor(Math.random() * 3);
 images.src = images[randomImage]
 document.getElementById("randomimg").src = images[randomImage]

  if(images[randomImage] === "./paper.jpeg"){
    document.getElementById("result").innerHTML = "Computer Wins!";
}
 else if(images[randomImage] === "./rock.jpeg"){
    document.getElementById("result").innerHTML = "It's a Draw!"
  }
else if (images[randomImage] === "./scissor.jpeg"){
    document.getElementById("result").innerHTML = "You Win!"
  }
}
function scissorsBtn(){
    var scissor = "./scissor.jpeg"
document.getElementById("image").src =  scissor

 var images = [
    "./rock.jpeg",
    "./scissor.jpeg",
    "./paper.jpeg"
 ]
 var randomImage = Math.floor(Math.random() * 3);
 images.src = images[randomImage]
 document.getElementById("randomimg").src = images[randomImage]

  if (images[randomImage] === "./scissor.jpeg"){
    document.getElementById("result").innerHTML = "It's a Draw!"
  }
 else if(images[randomImage] === "./paper.jpeg"){
    document.getElementById("result").innerHTML = "You Win!";
}
  else if(images[randomImage] === "./rock.jpeg"){
    document.getElementById("result").innerHTML = "Computer Wins!"
  }
}

function paperBtn(){
    var paper = "./paper.jpeg"
document.getElementById("image").src = paper
 var images = [
    "./rock.jpeg",
    "./scissor.jpeg",
    "./paper.jpeg"
 ]
 var randomImage = Math.floor(Math.random() * 3);
 images.src = images[randomImage]
 document.getElementById("randomimg").src = images[randomImage]

  if(images[randomImage] === "./paper.jpeg"){
    document.getElementById("result").innerHTML = "It's a Draw!";
  }
  else if(images[randomImage] === "./rock.jpeg"){
    document.getElementById("result").innerHTML = "You Win!"
  }
  else if (images[randomImage] === "./scissor.jpeg"){
    document.getElementById("result").innerHTML = "Computer Wins!"
  }
 }
