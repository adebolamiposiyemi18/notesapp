const ecom = async () => {
  const response = await fetch("https://dummyjson.com/products");

  const data = await response.json();

  console.log(data.products);
  for (let i = 0; i < data.products.length; i++) {
    let div = document.createElement("div");

    let rating = data.products[i].rating;
let stars = "";

if (rating >= 4.5) {
    stars = "★★★★★";
} else if (rating >= 3.5) {
    stars = "★★★★☆";
} else if (rating >= 2.5) {
    stars = "★★★☆☆";
} else if (rating >= 1.5) {
    stars = "★★☆☆☆";
} else {
    stars = "★☆☆☆☆";
}

    const bod = document.getElementById("body");

    let price = Math.ceil(data.products[i].price * 1500)

    // const pic = document.getElementById("image").src
    // let title = data.products[i].title
    // let img = document.createElement("img")

    // console.log(data.products[i].images[0])
    // img.src = data.products[i].images[0]
    div.innerHTML = `<div class="title">
    <span class="cDeal">CLEARANCE DEAL</span>
    <img class="img" src = ${data.products[i].images[0]}
     onmouseover="showDes(this)"> 
    <div class="details" style="display: none;">
            <p>${data.products[i].title}</p>
            <p>${data.products[i].description}</p>
        </div> <p>${data.products[i].title} </p>  <div id="prices" <h4 class="oldPrice"> ₦${price.toLocaleString("en-NG")} </h4>
        <h3 class="newPrice"> ₦${(price * 0.8).toLocaleString("en-NG")} </h3>
      </div>
      <div> ${stars}  ${data.products[i].rating} </div>
    </div>`;

    bod.appendChild(div);

let img = div.querySelector("img");
let p = img.nextElementSibling;

img.onmouseover = function() {
    showDes(img);
}

img.onmouseout = function() {
    p.style.display = "none";
}
  }
  function showDes(img) {
    let p = img.nextElementSibling;
    p.style.display = "block";
}

$(document).on("click", ".img", function () {
    let i = $(".img").index(this);
    let product = data.products[i];

   let rating = product.rating;
let stars;

if (rating >= 4.5) {
    stars = "⭐⭐⭐⭐⭐";
} else if (rating >= 3.5) {
    stars = "⭐⭐⭐⭐";
} else if (rating >= 2.5) {
    stars = "⭐⭐⭐";
} else if (rating >= 1.5) {
    stars = "⭐⭐";
} else {
    stars = "⭐";
}



    $(".productFrame").show()
    $("#bigImg").attr("src",data.products[i].images[0])
    $("#productTitle").text(data.products[i].title)
    $("#productBrand").text(data.products[i].brand)
    $("#productCategory").text("Category: " + data.products[i].category);
    $("#productDescrip").text(data.products[i].description)
    $("#productRating").text("Rating: " + stars + " (" + rating + ")")
    $("#productReview").text("Review: " + data.products[i].reviews[1].comment )
  
} )
$("#closeBtn").click(function() {
    $(".productFrame").hide();
})


$("#searchInput").on("input", function () {

    let searchValue = $(this).val().toLowerCase();

    $("#suggestions").empty();

    if (searchValue === "") {
        $("#suggestions").hide();
        return;
    }

    let results = data.products.filter(function(product) {
        return product.title.toLowerCase().includes(searchValue);
    });

    let suggestions = results.map(function(product) {
        return $("<p>").text(product.title);
    });

    $("#suggestions").append(suggestions).show();

})
}

$("#searchImg").click(function(){
     let searchValue = $(this).val().toLowerCase();

    $('#productCont').empty()

    let results = data.products.filter(function(product){
        return product.title.toLowercase().includes(searchValue)
    })


    for (let i = 0; i < results.length; i++) {

        let div = $("<div>");

        div.html(`
            <img src="${results[i].images[0]}" width="150">
            <h3>${results[i].title}</h3>
            <p>${results[i].description}</p>
            <h4>₦${results[i].price}</h4>
        `);

        $("#productCont").append(div);
    }

    if (results.length === 0) {
        $("#productCont").text("No products found.");
    }
})

ecom()
