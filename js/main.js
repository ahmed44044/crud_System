var productNameInput= document.getElementById("productNameInput");
var productPriceInput= document.getElementById("productPriceInput");
var productCategoryInput= document.getElementById("productCategoryInput");
var productDescriptionInput= document.getElementById("productDescriptionInput");

var searchInput = document.getElementById("searchInput");
var addBtn = document.getElementById("addProductBtn");
var updateBtn =document.getElementById("updateProductBtn")
var updateBtnId =document.getElementById("updateProductBtn")
var productsContainer ;
var tableBody =document.getElementById("tableBody")


if(localStorage.getItem("myProducts") !== null){
    productsContainer = JSON.parse(localStorage.getItem("myProducts"));
    displayProduct(productsContainer);
}else{
    productsContainer = [];
}

function addProduct(){
    if(validateProductName() == true && validateProductPrice() ==true && validateProductCategory() == true && validateProductDescription() == true ){
        var product ={
            name: productNameInput.value,
            price: productPriceInput.value,
            catrgory:productCategoryInput.value,
            description: productDescriptionInput.value.replace(/\s/gm," n")
        }
        productsContainer.push(product);
        console.log(productsContainer);
        localStorage.setItem("myProducts",JSON.stringify(productsContainer))
        clearform();
        displayProduct(productsContainer);
    }
    else{
        alert("Please fill all the fields");
    }
   

}

function clearform(){
    productNameInput.value = "";
    productPriceInput.value = "";
    productCategoryInput.value="";
    productDescriptionInput.value = "";
    productPriceInput.classList.remove('is-valid')
    productPriceInput.classList.remove('is-invalid')
    productNameInput.classList.remove('is-valid')
    productNameInput.classList.remove('is-invalid')
    productCategoryInput.classList.remove('is-valid')
    productCategoryInput.classList.remove('is-invalid')
    productDescriptionInput.classList.remove('is-valid')
    productDescriptionInput.classList.remove('is-invalid')


}

function displayProduct(productList){
    var cartonna=``;
    for(var i=0; i<productList.length;i++){
        cartonna +=
         `
             <tr>
                <td>${i}</td>
                <td class="text-capitalize">${productList[i].name}</td>
                <td>${productList[i].price}</td>
                <td class="d-xxl-table-cell d-xl-table-cell d-lg-table-cell d-md-table-cell d-none text-capitalize">${productList[i].catrgory}</td>
                <td class="d-xxl-table-cell d-xl-table-cell d-lg-table-cell d-md-table-cell d-none text-capitalize">${productList[i].description}</td>
                <td> <button onclick="setFormForUpdate(${i})" class="btn btn-sm btn-outline-warning">Update</button></td>
                <td> <button onclick="deleteProduct(${i})" class="btn btn-sm btn-outline-danger">Delete</button></td>
            </tr>
        `
    }
    tableBody.innerHTML=cartonna;
}



function searchProducts(searchTerm){
    var searchResult =[];

    for(var i=0; i<productsContainer.length;i++){
        if(productsContainer[i].name.toLowerCase().includes(searchTerm.toLowerCase()) == true){
            searchResult.push(productsContainer[i]);
        }else{
        document.getElementById("tableBody").innerHTML=`<p class="lead text-bg-danger text-center">Not Found </p>`;

        }
    }
    displayProduct(searchResult)
}

function searchProductsCategory(searchTermcategory){
    var searchResult =[];

    for(var i=0; i<productsContainer.length;i++){
        if(productsContainer[i].catrgory.toLowerCase().includes(searchTermcategory.toLowerCase()) == true){
            searchResult.push(productsContainer[i]);
        }else{
                document.getElementById("tableBody").innerHTML=`<p class="lead text-bg-danger text-center">Not Found </p>`;

        }
    }
    displayProduct(searchResult)
}


function deleteProduct(deletedIndex){
    productsContainer.splice(deletedIndex,1);
    localStorage.setItem("myProducts",JSON.stringify(productsContainer));
    displayProduct(productsContainer);
}


function setFormForUpdate(updatedIndex){
    productNameInput.value =productsContainer[updatedIndex].name;
    productPriceInput.value = productsContainer[updatedIndex].price;
    productCategoryInput.value = productsContainer[updatedIndex].catrgory;
    productDescriptionInput.value = productsContainer[updatedIndex].description;

    addBtn.classList.add("d-none")
    updateBtn.classList.remove("d-none")


}

function updateProducts(){
    if(validateProductName() == true && validateProductPrice() ==true && validateProductCategory() == true && validateProductDescription() == true ){
        var updateProduct ={
            name: productNameInput.value,
            price: productPriceInput.value,
            catrgory:productCategoryInput.value,
            description: productDescriptionInput.value.replace(/\s/gm,"")
        }
        productsContainer.splice(updateBtnId,1,updateProduct)
        console.log(updateBtn)
        localStorage.setItem("myProduct",JSON.stringify(productsContainer))
        displayProduct(productsContainer)
        updateBtn.classList.add('d-none')
        addBtn.classList.remove('d-none')
        clearform()
    }
    else{
        alert("Please enter valid data");
    }
       
}
  
function deleteAll(){
   localStorage.clear();
   productsContainer.splice(0);
   displayProduct(productsContainer);
}



function validateProductName(){
    var regx=/^[a-z]{3,8}[0-9]{0,4}$/
    if(regx.test(productNameInput.value)){
         if(productNameInput.classList.contains("is-invalid") == true){
            productNameInput.classList.replace('is-invalid','is-valid');
        }else{
            productNameInput.classList.add('is-valid')
        }

        return true;
    }
    else{
        if(productNameInput.classList.contains("is-valid") == true){
            productNameInput.classList.replace('is-valid','is-invalid');
        }else{
            productNameInput.classList.add('is-invalid')
        }
        return false;
    }
}

function validateProductPrice(){
    var regx=/^[1-9][0-9]{2,4}$/
    if(regx.test(productPriceInput.value)){
        if(productPriceInput.classList.contains("is-invalid") == true){
            productPriceInput.classList.replace('is-invalid','is-valid');
        }else{
            productPriceInput.classList.add('is-valid')
        }

        return true;
    }
    else{
        if(productPriceInput.classList.contains("is-valid") == true){
            productPriceInput.classList.replace('is-valid','is-invalid');
        }else{
            productPriceInput.classList.add('is-invalid')
        }
        return false;
    }
}


function validateProductCategory(){
    var regx=/^[a-zA-Z]{3,20}$/
    if(regx.test(productCategoryInput.value)){
        if(productCategoryInput.classList.contains("is-invalid") == true){
            productCategoryInput.classList.replace('is-invalid','is-valid');
        }else{
            productCategoryInput.classList.add('is-valid')
        }

        return true;
    }
    else{
        if(productCategoryInput.classList.contains("is-valid") == true){
            productCategoryInput.classList.replace('is-valid','is-invalid');
        }else{
            productCategoryInput.classList.add('is-invalid')
        }
        return false;
    }
}

function validateProductDescription(){
    var regx=/^[a-zA-Z] *[a-z]{3,}$/
    if(regx.test(productDescriptionInput.value)){
        if(productDescriptionInput.classList.contains("is-invalid") == true){
            productDescriptionInput.classList.replace('is-invalid','is-valid');
        }else{
            productDescriptionInput.classList.add('is-valid')
        }

        return true;
    }
    else{
        if(productDescriptionInput.classList.contains("is-valid") == true){
            productDescriptionInput.classList.replace('is-valid','is-invalid');
        }else{
            productDescriptionInput.classList.add('is-invalid')
        }
        return false;
    }
}
