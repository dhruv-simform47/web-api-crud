import { Product } from "./model.js";
import {
  getProducts,
  getProductById
} from "./storage.js";
import $ from "https://code.jquery.com/jquery-4.0.0.module.min.js";

export function toggleProductView() {
  const productForm = $("#productForm");
  if (
    productForm.css("display") == "none" ||
    productForm.css("display") == ""
  ) {
    $("#btnNewProduct, #productList ,#searchFilter").hide();
    $("#productForm, #btnShowProduct").show();
  } else {
    $("#productForm, #btnShowProduct").hide();
    $("#btnNewProduct, #productList, #searchFilter").show();
  }
}

export function previewProductImage(fileInput) {
  const preview = $("#imgView");
  const file = fileInput[0].files[0];
  const reader = new FileReader();

  $(reader)
    .off()
    .on("load", function () {
      preview.attr("src", reader.result);
      $(".preview").css("display", "block");
    });

  if (file) {
    reader.readAsDataURL(file);
  }
}

export function populateEditForm(editId) {
  //call get index by id
  getProductById(editId).then((product) => {
    console.log("assign",product);
  $("#prodName").val(product.name);
  $("#prodDesc").val(product.desc);
  $("#prodPrice").val(product.price);
  $("#imgView").prop("src", product.image);
  });
  
}

export function renderProductList(productList) {
  let productTableBody = $("#prodItems");
  productTableBody.html("");

  if (!productList || productList == "") {
    let tableRow = $("<tr class='fs-5'></tr>");
    tableRow.html("No data Available");
    tableRow.addClass("table-light");
    productTableBody.append(tableRow);
  } else {
    productList.forEach((obj) => {
      let tableRow = $("<tr>");

      tableRow.html(`
    <td scope="row">${obj.id}</td>
            <td>${obj.name}</td>
            <td>${obj.desc}</td>
            <td><img src="${obj.image}" class="object-fit-cover" style="height:80px"></td>
            <td>${obj.price} $</td>
               <td class="pEdit"><button class="btn btn-warning btnEdit" onclick="showProductForm(1,${obj.id})">Edit</button></td>
        <td class="pDelete"><button class="btn btn-danger btnDelete" onclick="deleteProduct(${obj.id})">Delete</button></td>
            `);

      tableRow.addClass("table-light");
      productTableBody.append(tableRow);
    });
  }

  $("#productForm").css("display", "block");
  toggleProductView();
}

export function addProduct() {getProductById
  const inpName = $("#prodName").val();
  const inpDesc = $("#prodDesc").val();
  const imgString = $("#imgView").attr("src");
  const inpPrice = $("#prodPrice").val();

  if (!inpName || !inpDesc || !inpPrice || !imgString) {
    alert("All fields are Required!");
  } else {
    const newProduct = new Product(inpName, inpDesc, imgString, inpPrice);
    console.log(newProduct);
    $.ajax({
      url: "https://69b3a6e9e224ec066bdcac5f.mockapi.io/webapi/products",
      contentType:"application/json",
      type: "POST",
      data: JSON.stringify(newProduct),
      success: function () {
        getProducts().then((productList) => {
          renderProductList(productList);
        });
      },
      error:function(){
        console.error("error occur while adding");
      }
    });
  }
}

//put api code 

export async function  editProduct(id) {
  const inpName = $("#prodName").val();
  const inpDesc = $("#prodDesc").val();
  const inpPrice = $("#prodPrice").val();
  const imgString = $("#imgView").attr("src");

  // const inpImage = $("#prodImage")[0].files[0];
  if (!inpName || !inpDesc || !inpPrice) {
    alert("All fields are Required!");
  } else {
  
    const newProduct = new Product(inpName, inpDesc, imgString, inpPrice);
     $.ajax({
      url: `https://69b3a6e9e224ec066bdcac5f.mockapi.io/webapi/products/${id}`,
      contentType:"application/json",
      type: "PUT",
      data: JSON.stringify(newProduct),
      success: function () {
        getProducts().then((productList) => {
          renderProductList(productList);
        });
      },
      error:function(){
        console.error("error occur while adding");
      }
    });

    let productList=await getProducts();
      renderProductList(productList);
  }
}

//below is the put and patch edit code which is not supported by mockapi 

// export async function editProduct(id) {
//   const inpName = $("#prodName").val();
//   const inpDesc = $("#prodDesc").val();
//   const inpPrice = $("#prodPrice").val();
//   const imgString = $("#imgView").attr("src");

//   const oldProduct = await getProductById(id);

//   // detect changed fields
//   let updatedFields = {};

//   if (inpName !== oldProduct.name) updatedFields.name = inpName;
//   if (inpDesc !== oldProduct.desc) updatedFields.desc = inpDesc;
//   if (inpPrice !== oldProduct.price) updatedFields.price = inpPrice;
//   if (imgString !== oldProduct.image) updatedFields.image = imgString;

//   const changedCount = Object.keys(updatedFields).length;

//   let method;
//   let dataToSend;

//   // if ALL fields changed → PUT
//   if (changedCount === 4) {
//     method = "PUT";
//     dataToSend = {
//       name: inpName,
//       desc: inpDesc,
//       price: inpPrice,
//       image: imgString
//     };
//   }
//   // otherwise → PATCH
//   else {
//     method = "PATCH";
//     dataToSend = updatedFields;
//   }

//   $.ajax({
//     url: `https://69b3a6e9e224ec066bdcac5f.mockapi.io/webapi/products/${id}`,
//     type: method,
//     contentType: "application/json",
//     data: JSON.stringify(dataToSend),

//     success: function () {
//       getProducts().then((productList) => {
//         renderProductList(productList);
//       });
//     },

//     error: function () {
//       console.error("Error while updating product");
//     }
//   });
// }

export async function deleteProduct(id) {
  let isConfirmed = confirm("Are you sure you want to delete?");
  if (isConfirmed) {
    $.ajax({
      url: `https://69b3a6e9e224ec066bdcac5f.mockapi.io/webapi/products/${id}`,
      contentType:"application/json",
      type: "DELETE",
      success: function () {
        getProducts().then((productList) => {
          renderProductList(productList);
        });
      },
      error:function(){
        console.error("error occur while adding");
      }
    });
    
  }

}


