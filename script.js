<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Fake Store API Tasks</title>
</head>
<body>

<h2>Open Console to See Output</h2>

<script>

let apiLink = "https://fakestoreapi.com/products";

fetch(apiLink)
.then((response) => response.json())
.then((products) => {

    console.log("========== TASK 1 ==========");
    // Task 1: Print All Products
    products.forEach((item) => {
        console.log("Title :", item.title);
        console.log("Price :", item.price);
    });

    console.log("========== TASK 2 ==========");
    // Task 2: Print Only Product Titles
    products.map((item) => {
        console.log(item.title);
    });

    console.log("========== TASK 3 ==========");
    // Task 3: Print Total Products
    console.log("Total Products :", products.length);

    console.log("========== TASK 4 ==========");
    // Task 4: Print All Categories
    let categories = [...new Set(products.map(item => item.category))];
    categories.forEach((cat) => console.log(cat));

    console.log("========== TASK 5 ==========");
    // Task 5: Products Above $50
    let above50 = products.filter(item => item.price > 50);
    above50.forEach(item => {
        console.log(item.title, "-", item.price);
    });

    console.log("========== TASK 6 ==========");
    // Task 6: Products Below $50
    let below50 = products.filter(item => item.price < 50);
    below50.forEach(item => {
        console.log(item.title, "-", item.price);
    });

    console.log("========== TASK 7 ==========");
    // Task 7: First Product Above $100
    let firstAbove100 = products.find(item => item.price > 100);
    console.log(firstAbove100);

    console.log("========== TASK 8 ==========");
    // Task 8: Search Product
    let searchText = "shirt";
    let searchProducts = products.filter(item =>
        item.title.toLowerCase().includes(searchText.toLowerCase())
    );
    console.log(searchProducts);

    console.log("========== TASK 9 ==========");
    // Task 9: Count Electronics Products
    let electronicsCount = products.filter(item =>
        item.category === "electronics"
    ).length;

    console.log("Electronics Count :", electronicsCount);

    console.log("========== TASK 10 ==========");
    // Task 10: Highest Price Product
    let highestPrice = products.reduce((max, item) =>
        item.price > max.price ? item : max
    );

    console.log(highestPrice);

    console.log("========== TASK 11 ==========");
    // Task 11: Lowest Price Product
    let lowestPrice = products.reduce((min, item) =>
        item.price < min.price ? item : min
    );

    console.log(lowestPrice);

    console.log("========== TASK 12 ==========");
    // Task 12: Total Price
    let totalPrice = products.reduce((sum, item) =>
        sum + item.price, 0
    );

    console.log("Total Price :", totalPrice);

    console.log("========== TASK 13 ==========");
    // Task 13: Average Price
    let averagePrice = totalPrice / products.length;

    console.log("Average Price :", averagePrice.toFixed(2));

    console.log("========== TASK 14 ==========");
    // Task 14: Highest Rating Product
    let highestRated = products.reduce((max, item) =>
        item.rating.rate > max.rating.rate ? item : max
    );

    console.log("Title :", highestRated.title);
    console.log("Rating :", highestRated.rating.rate);

    console.log("========== TASK 15 ==========");
    // Task 15: Lowest Rating Product
    let lowestRated = products.reduce((min, item) =>
        item.rating.rate < min.rating.rate ? item : min
    );

    console.log("Title :", lowestRated.title);
    console.log("Rating :", lowestRated.rating.rate);

    console.log("========== TASK 16 ==========");
    // Task 16: Category Wise Count
    let categoryCount = products.reduce((acc, item) => {
        acc[item.category] = (acc[item.category] || 0) + 1;
        return acc;
    }, {});

    console.log(categoryCount);

    console.log("========== TASK 17 ==========");
    // Task 17: Discounted Products
    let discountProducts = products.map(item => {
        return {
            title: item.title,
            oldPrice: item.price,
            newPrice: (item.price * 0.9).toFixed(2)
        };
    });

    console.log(discountProducts);

    console.log("========== TASK 18 ==========");
    // Task 18: Sort Low To High
    let lowToHigh = [...products].sort((a,b) => a.price - b.price);
    console.log(lowToHigh);

    console.log("========== TASK 19 ==========");
    // Task 19: Sort High To Low
    let highToLow = [...products].sort((a,b) => b.price - a.price);
    console.log(highToLow);

    console.log("========== TASK 20 ==========");
    // Task 20: Any Product Above $500
    let above500 = products.some(item => item.price > 500);
    console.log(above500);

    console.log("========== TASK 21 ==========");
    // Task 21: All Products Above Rating 3
    let ratingAbove3 = products.every(item => item.rating.rate > 3);
    console.log(ratingAbove3);

    console.log("========== TASK 22 ==========");
    // Task 22: Top 5 Costliest Products
    let top5Costly = [...products]
        .sort((a,b) => b.price - a.price)
        .slice(0,5);

    top5Costly.forEach(item => console.log(item.title));

    console.log("========== TASK 23 ==========");
    // Task 23: Top 5 Rated Products
    let top5Rated = [...products]
        .sort((a,b) => b.rating.rate - a.rating.rate)
        .slice(0,5);

    top5Rated.forEach(item => {
        console.log(item.title, "-", item.rating.rate);
    });

    console.log("========== TASK 24 ==========");
    // Task 24: Group By Category
    let grouped = products.reduce((acc, item) => {

        if(!acc[item.category]) {
            acc[item.category] = [];
        }

        acc[item.category].push(item);

        return acc;

    }, {});

    console.log(grouped);

    console.log("========== TASK 25 ==========");
    // Task 25: USD To INR
    products.forEach(item => {
        console.log(
            "Title :", item.title,
            "Price : ₹" + (item.price * 85).toFixed(2)
        );
    });

    console.log("========== TASK 26 ==========");
    // Task 26: Amazon Product Filter
    let amazonFilter = products.filter(item =>
        item.price < 500 &&
        item.rating.rate > 4 &&
        item.category === "electronics"
    );

    console.log(amazonFilter);

    console.log("========== TASK 27 ==========");
    // Task 27: Best Seller Product
    let bestSeller = products.reduce((max, item) =>
        item.rating.rate > max.rating.rate ? item : max
    );

    console.log(bestSeller);

    console.log("========== TASK 28 ==========");
    // Task 28: Product Analytics Dashboard
    console.log("Total Products :", products.length);
    console.log("Total Categories :", categories.length);
    console.log("Highest Price Product :", highestPrice.title);
    console.log("Lowest Price Product :", lowestPrice.title);
    console.log("Average Price :", averagePrice.toFixed(2));
    console.log("Best Rated Product :", highestRated.title);

    console.log("========== TASK 29 ==========");
    // Task 29: Inventory Report

    let expensiveProducts = products.filter(item => item.price > 100);
    let affordableProducts = products.filter(item => item.price <= 100);

    console.log("Expensive Products :", expensiveProducts.length);
    console.log("Affordable Products :", affordableProducts.length);

    console.log("Electronics :",
        products.filter(item => item.category === "electronics").length
    );

    console.log("Jewellery :",
        products.filter(item => item.category === "jewelery").length
    );

    console.log("Mens Clothing :",
        products.filter(item => item.category === "men's clothing").length
    );

    console.log("Womens Clothing :",
        products.filter(item => item.category === "women's clothing").length
    );

    console.log("========== TASK 30 ==========");
    // Task 30: Complete Admin Dashboard

    console.log("==============================");

    console.log("TOTAL PRODUCTS :", products.length);

    console.log("TOTAL CATEGORIES :", categories.length);

    console.log("TOTAL PRICE :", totalPrice.toFixed(2));

    console.log("AVERAGE PRICE :", averagePrice.toFixed(2));

    console.log("HIGHEST PRICE PRODUCT :", highestPrice.title);

    console.log("LOWEST PRICE PRODUCT :", lowestPrice.title);

    console.log("BEST RATED PRODUCT :", highestRated.title);

    console.log("LOWEST RATED PRODUCT :", lowestRated.title);

    console.log("PRODUCTS ABOVE $100 :",
        products.filter(item => item.price > 100).length
    );

    console.log("PRODUCTS BELOW $50 :",
        products.filter(item => item.price < 50).length
    );

    console.log("CATEGORY COUNTS :");
    console.log(categoryCount);

    console.log("==============================");

})
.catch((error) => {
    console.log("Error :", error);
})
.finally(() => {
    console.log("API Tasks Completed");
});

</script>

</body>
</html>