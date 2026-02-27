function getProducts() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve([
        { id: 101, name: "mAcBook PrO",  price: 2500, inStock: true  },
        { id: 102, name: "iPhOnE 15",    price: 1200, inStock: false },
        { id: 103, name: "AiRpOds mAx",  price: 500,  inStock: true  },
        { id: 104, name: "iPaD AiR",     price: 800,  inStock: true  },
        { id: 105, name: "ApPle WaTcH",  price: 400,  inStock: false }
      ]);
    }, 2000);
  });
}

async function initInventory() {
  try {
    const products = await getProducts();

    document.getElementById("status").textContent = "Inventario cargado";

    const normalized = products.map(p => {
     const nameLower = p.name.toLowerCase();
    const nameFixed = nameLower.charAt(0).toUpperCase() + nameLower.slice(1);

    return {
     id: p.id, price: p.price, inStock: p.inStock,
     name: nameFixed,
     finalPrice: (p.price * 1.15)
    };
});

    normalized.forEach(product => {
      document.getElementById("name-"   + product.id).textContent = product.name;
      document.getElementById("price-"  + product.id).textContent = product.finalPrice;
      document.getElementById("status-" + product.id).textContent = product.inStock;
      if (product.inStock) {
  document.getElementById("status-" + product.id).textContent = "En stock";
} else {
  document.getElementById("status-" + product.id).textContent = "Agotado";
}

      const btn = document.getElementById("btn-" + product.id);

      if (!product.inStock) {
        btn.disabled = true;
      }

      btn.addEventListener("click", () => {
        product.inStock = false;
        document.getElementById("status-" + product.id).textContent = "Agotado";
        btn.disabled = true;
        console.log(product.name + " fue comprado");
      });
    });

  } catch (error) {
    document.getElementById("status").textContent = "Algo se jodió " + error.message;
  }
}

initInventory();