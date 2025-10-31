var ProductName=document.getElementById("ProductName");
var ProductPrice=document.getElementById("ProductPrice");
var ProductCate=document.getElementById("ProductCate");
var ProductDesc=document.getElementById("ProductDesc");
var ProductList=[];
var mainBtn=document.getElementById("mainBtn");



if (localStorage.getItem("List")!=null) {
    ProductList=JSON.parse(localStorage.getItem("List"))
    displayProduct()
}else{
    ProductList=[]
}



function addProduct() {
   var Product={
    name:ProductName.value,
    price:ProductPrice.value,
    category:ProductCate.value,
    desc:ProductDesc.value,
   }
   ProductList.push(Product);
   localStorage.setItem("List",JSON.stringify(ProductList));
   clearProduct()
   displayProduct();
   updateproduct()
   console.log(ProductList);   
}

function displayProduct() {
    var cartona=``;
    for (var i = 0; i <ProductList.length; i++) {
        cartona+=`   <tr>
            <td>${i+1}</td>
            <td>${ProductList[i].name}</td>
            <td>${ProductList[i].price}</td>
            <td>${ProductList[i].category}</td>
            <td>${ProductList[i].desc}</td>
            <td><button onclick="updateproduct(${i})"  class=" btn btn-outline-warning">Update</button></td>
            <td><button onclick="deletProduct(${i})"  class=" btn btn-outline-danger">Delete</button></td>

        </tr>`
    }
    document.getElementById("TableBody").innerHTML=cartona;
}


function clearProduct() {
ProductName.value='';
ProductPrice.value='';
ProductCate.value='';
ProductDesc.value=''
}


function deletProduct(index) {
    ProductList.splice(index,1);
    displayProduct();
    localStorage.setItem("List",JSON.stringify(ProductList));

}
function updateproduct(index){
    ProductName.value=ProductList[index].name;
ProductPrice.value=ProductList[index].price;
ProductCate.value=ProductList[index].category;
ProductDesc.value=ProductList[index] .desc;
mainBtn.innerText="update product"
}
