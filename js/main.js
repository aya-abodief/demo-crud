
var productName = document.getElementById("name");
var productPrice = document.getElementById("price");
var productCategory = document.getElementById("category");
var productDescription = document.getElementById("description");
var searchInput = document.getElementById("Search");
var imgFileInput = document.getElementById("img-file");


var productList = [];

if (localStorage.getItem("lista") != null) {

    productList = JSON.parse(localStorage.getItem('lista'));

    displayProduct()

    // console.log(productList)  

}


function addProduct() {

if(valiedationName()==true&&valiedationPrice()==true)
{
imgName = imgFileInput.files[0] ? imgFileInput.files[0].name : 'work-1 (4).jpg';
    
    var product =
    {
        name: productName.value,
        price: productPrice.value,
        category: productCategory.value,
        description: productDescription.value,
        img: `img/${imgName}`

    }
    productList.push(product);

    localStorage.setItem("lista", JSON.stringify(productList));
    displayProduct();
    clearInput();

    console.log(productList);
}
    


}




function clearInput() {
    productName.value = ""
    productPrice.value = ""
    productCategory.value = ""
    productDescription.value = ""

    imgFileInput.value = ""
}




function displayProduct() {
    var box = '';
    for (var i = 0; i < productList.length; i++) {

        box += `
          <div class="col-md-4 col-lg-3">

                    <div class="card h-100">
                        <img src ="${productList[i].img}" class="card-img-top" alt="${productList[i].name}">
                        <div class="card-body py-5">
                            <h5 class="card-title">Product Name:${productList[i].name}</h5>
                            <p class="card-text">Price:${productList[i].price}</p>
                            <p class="card-text">Category:${productList[i].category}</p>
                            <p class="card-text">Description:${productList[i].description}</p>
                        </div>
                        <div class="card-footer text-center py-4">
                            <button type="button" class="btn btn-outline-warning px-4">Update</button>
                            <button type="button" onclick="deleteProduct(${i})" class="btn btn-outline-danger px-4">Delete</button>
                        </div>
                    </div>
                </div>

        
        `
    }

    document.getElementById("card-parent").innerHTML = box;
}


function deleteProduct(index) {
    productList.splice(index, 1);  // delete el3nsor men el array  we keda hekon 3ndy array gededa

    localStorage.setItem("lista", JSON.stringify(productList))// 3malt store lel array elgededa fe localstorage بنفس اسم ال key kany 3malt over ride 3la setitem elly fook bnfs esm el key wel value

    displayProduct()                                   // لازم نعملها call html عشان يطهر التغيير ف 

    console.log(productList)
}



function searchProduct() {
    var searchValue = searchInput.value;
    console.log(searchValue);

    var box = '';
    for (var i = 0; i < productList.length; i++) {

        if (productList[i].name.toLowerCase().includes(searchValue.toLowerCase())) {

            box += `
          <div class="col-md-4 col-lg-3">

                    <div class="card h-100">
                        <img src ="${productList[i].img}" class="card-img-top" alt="${productList[i].name}">
                        <div class="card-body py-5">
                            <h5 class="card-title">Product Name:${productList[i].name}</h5>
                            <p class="card-text">Price:${productList[i].price}</p>
                            <p class="card-text">Category:${productList[i].category}</p>
                            <p class="card-text">Description:${productList[i].description}</p>
                        </div>
                        <div class="card-footer text-center py-4">
                            <button type="button" class="btn btn-outline-warning px-4">Update</button>
                            <button type="button" onclick="deleteProduct(${i})" class="btn btn-outline-danger px-4">Delete</button>
                        </div>
                    </div>
                </div>

        
        `
        }

        document.getElementById("card-parent").innerHTML = box;

    }


}


function valiedationName() {

    var alertText = document.getElementById("alertText");

    // 1- write pattern

    var regex = /^[A-Z][a-z]{3,30}$/;

    // 2-if condition

    if (regex.test(productName.value)) {
        console.log("tmam")
        productName.classList.remove("is-invalid")
        productName.classList.add("is-valid")
        alertText.classList.add("d-none")

        return true
    }

    else {
        console.log("mesh tmam")
        productName.classList.remove("is-valid")
        productName.classList.add("is-invalid")
        alertText.classList.remove("d-none")
return false

    }
}
function valiedationPrice() {

    var alertPrice = document.getElementById("alertPrice");


    var regex = /^[1-9][0-9]{3,15}$/;

 

    if (regex.test(productPrice.value)) {
        console.log("tmam")
        productPrice.classList.remove("is-invalid")
        productPrice.classList.add("is-valid")
        alertPrice.classList.add("d-none")

        return true
    }

    else {
        console.log("mesh tmam")
        productPrice.classList.remove("is-valid")
        productPrice.classList.add("is-invalid")
        alertPrice.classList.remove("d-none")
return false

    }
}
// function valiedationCategory() {

//     var alertCategory = document.getElementById("alertCategory");


//     var regex = /[A-Za-z][0-9]?{2,30}/;

 

//     if (regex.test(productCategory.value)) {
//         console.log("tmam")
//         productCategory.classList.remove("is-invalid")
//         productCategory.classList.add("is-valid")
//         alertCategory.classList.add("d-none")

//         return true
//     }

//     else {
//         console.log("mesh tmam")
//         productCategory.classList.remove("is-valid")
//         productCategory.classList.add("is-invalid")
//         alertCategory.classList.remove("d-none")
// return false

//     }
// }
// function valiedationDescription() {

//     var alertDescription = document.getElementById("alertDescription");


//     var regex = /[A-Za-z][0-9]?{2,30}/;

 

//     if (regex.test(productDescription.value)) {
//         console.log("tmam")
//         productDescription.classList.remove("is-invalid")
//         productDescription.classList.add("is-valid")
//         alertDescription.classList.add("d-none")

//         return true
//     }

//     else {
//         console.log("mesh tmam")
//         productDescription.classList.remove("is-valid")
//         productDescription.classList.add("is-invalid")
//         alertDescription.classList.remove("d-none")
// return false

//     }
// }