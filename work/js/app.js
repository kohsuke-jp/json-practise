document.addEventListener("DOMContentLoaded", function() {
    fetch("data/product.json")
    .then(response => response.json())
    .then(product => {
        const productTable = document.getElementById("productTable");
        for(let i = 0; i < product.length; i++) {
            const item = product[i];
            const itemTr = document.createElement("tr");
            itemTr.innerHTML = `<td>${item.id}</td><td>${item.name}</td><td>${item.price}</td><td>${item.description}</td>`;
            productTable.appendChild(itemTr);      
        }               
    })
    .catch(error => console.error("エラー", error));
});
