    let products = JSON.parse(localStorage.getItem("products")) || [];
    let nextId = JSON.parse(localStorage.getItem("nextId"));
    if(!nextId){
        nextId=products.length+1;
        localStorage.setItem("nextId",JSON.stringify(nextId));
    }
    
// let products = [
//     {
//         id: 0,
//         name: "Laptop Dell XPS 13",
//         price: 28500000,
//         stock: 12
//     },
//     {
//         id: 1,
//         name: "Chuột Logitech MX Master",
//         price: 1850000,
//         stock: 34
//     },
//     {   id: 2,
//         name: "Bàn phím Keychron K2",
//         price: 2200000,
//         stock: 7
//     },
//     {   
//         id: 3,
//         name: "Áo thun Basic Uniqlo",
//         price: 390000,
//         stock: 0
//     },
//     {
//         id: 4,
//         name: "Cà phê rang xay 500g",
//         price: 185000,
//         stock: 58
//     }
// ];
function renderProducts(products) {
    let str = "";
    for(let i = 0; i < products.length; i++) {
        str += `<tr id="row-SPJ806NEC">
                <td>${i + 1}</td>
                <td id="td-name">${products[i].name}</td>
                <td id="td-price">${Number(products[i].price).toLocaleString('vi-VN', { style: 'currency', currency: 'VND' })}</td>
                <td id="td-stock" style="font-weight: 700">${products[i].stock}</td>
                <td></td>
                <td>
                  <div class="td-actions">
                    <button class="btn btn-sm btn-edit" onclick="updateMode(${i})">✏ Sửa</button>
                    <button class="btn btn-sm btn-del" onclick="deleteProduct(${i})">✕ Xóa</button>
                  </div>
                </td>
              </tr>`;
    }
    if (products.length==0) {
        document.querySelector(".alert").style.display="block";
    }
        document.querySelector(".alert").style.display="none";

    document.getElementById("tbody").innerHTML = str;
    localStorage.setItem("products",JSON.stringify(products));
}

renderProducts(products);

function createProduct() {
    let nameProduct = document.getElementById("iName").value.trim();
    let priceProduct = document.getElementById("iPrice").value.trim();
    let stockProduct = document.getElementById("iStock").value.trim();

    if (nameProduct =="") {
        alert("Vui lòng nhập tên sản phẩm.");
        return;
    }
    for (let i = 0; i < products.length; i++) {
        if (nameProduct == products[i].name) {
            alert("Tên sản phẩm đã tồn tại.");
            return
        }
        
    }
    if (priceProduct<=0) {
        alert("Giá phải là số dương lớn hơn 0");
        return;
    }
    if (stockProduct<0) {
        alert("Tồn kho phải là số nguyên lớn hơn hoặc bằng 0.")
        return;
    }

    let product ={
        id:nextId++,
        name:nameProduct,
        price:priceProduct,
        stock:stockProduct,
    }
    products.push(product);
    document.getElementById("td-name").value="";
    document.getElementById("td-price").value="";
    document.getElementById("td-stock").value="";
    localStorage.setItem("nextId",JSON.stringify(nextId));
    localStorage.setItem("products",JSON.stringify(products));
    renderProducts(products);
};

function deleteProduct(i) {
    let ok= confirm("Bạn có chắc muốn xóa sản phẩm không?");
    if (ok) {
        products.splice(i,1);
        localStorage.setItem("products",JSON.stringify(products));
        alert("Đã xóa thành công");
        renderProducts(products);
    }else{
        alert("Đã hủy thao tác");
    }
};

function searchProduct() {
    let search = document.getElementById("searchInput").value.toLowerCase();
    let filtered = products.filter(p=>p.name.toLowerCase().includes(search));
    renderProducts(filtered);
}
function updateMode(i) {
    document.getElementById("btnSubmit").innerHTML="Lưu thay đổi";
    document.getElementById("formTitle").innerHTML="Chỉnh sửa sản phẩm";
    document.getElementById("iName").value=products[i].name;
    document.getElementById("iPrice").value=products[i].price;
    document.getElementById("iStock").value=products[i].stock;
    document.getElementById("btnSubmit").onclick=function () {updateSong(i)}

}
function updateSong(i) {
    let name = document.getElementById("iName").value.trim();
    let price = document.getElementById("iPrice").value.trim();
    let stock = document.getElementById("iStock").value.trim()

    products[i]={
        id:products[i].id,
        name:name,
        price:price,
        stock:stock,
    }
    document.getElementById("iName").value="";
    document.getElementById("iPrice").value="";
    document.getElementById("iStock").value="";
    alert("Cập nhật thành công")

    localStorage.setItem("products",JSON.stringify(products));
    renderProducts(products);
    document.getElementById("btnSubmit").textContent="Thêm sản phẩm";
    document.getElementById("btnSubmit").onclick=function(){createProduct()};
}

function sortWithPrice() {
    let sortType=document.getElementById("sortSelect").value;
    switch (sortType) {
        case "price_asc" :
        renderProducts(products.sort((a,b)=>a.price-b.price));
            break;
        case "price_desc":
        renderProducts(products.sort((a,b)=>b.price-a.price));
        default:
            break;
    }
};
