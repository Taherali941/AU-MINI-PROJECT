const productList = document.getElementById('productList')
const details = document.getElementById('details')

async function loadproducts() {
    try {
        const res = await fetch('https://fakestoreapi.com/products')
        const data = await res.json();
        console.log(data)

        //showing products

        data.forEach(e => {
            console.log(e)
            const product = document.createElement('div')
            product.className = 'product'
            product.innerHTML = `<img src="${e.image}" alt="${e.title}">
            <h3>${e.title}</h3>
            <p>${e.price}</p>`
            productList.appendChild(product)
            product.onclick=()=>showDetails(e);
        });
    }
    catch (err) {
        console.error("error fetching data", err)
        productList.style.innerHTML = "<p> failed to load products </p>"
    }
}
function showDetails(product){
    document.getElementById('detail-name').textContent=product.title;
    document.getElementById('detail-img').src=product.image;
    document.getElementById('detail-price').textContent =product.price;
    document.getElementById('detail-description').textContent=product.description;
    productList.style.display='none';
    details.style.display='block';
}
document.getElementById('back').onclick=()=>{
    productList.style.display='grid';
    details.style.display='none';
}

loadproducts()