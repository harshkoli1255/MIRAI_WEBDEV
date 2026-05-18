const connectDB = require('./config/mongodb.js');
const productSchema = require('./models/products.js');
const mongoose = require('mongoose');

const products = [
  {
    name: "iPhone 15 Pro",
    price: 129999,
    img: "https://example.com/images/iphone15pro.jpg",
    desc: "Apple flagship smartphone with A17 Pro chip and titanium body."
  },
  {
    name: "Samsung Galaxy S24 Ultra",
    price: 124999,
    img: "https://example.com/images/s24ultra.jpg",
    desc: "Premium Android smartphone with 200MP camera and S-Pen."
  },
  {
    name: "MacBook Air M3",
    price: 139999,
    img: "https://example.com/images/macbookairm3.jpg",
    desc: "Lightweight laptop powered by Apple M3 chip."
  },
  {
    name: "Dell XPS 15",
    price: 159999,
    img: "https://example.com/images/dellxps15.jpg",
    desc: "High-performance Windows laptop with InfinityEdge display."
  },
  {
    name: "Sony WH-1000XM5",
    price: 29999,
    img: "https://example.com/images/sonyxm5.jpg",
    desc: "Industry-leading noise cancelling wireless headphones."
  },
  {
    name: "Apple Watch Series 9",
    price: 45999,
    img: "https://example.com/images/applewatch9.jpg",
    desc: "Smartwatch with fitness tracking and health monitoring."
  },
  {
    name: "iPad Pro 12.9",
    price: 119999,
    img: "https://example.com/images/ipadpro.jpg",
    desc: "Powerful tablet with Liquid Retina XDR display."
  },
  {
    name: "Canon EOS R6",
    price: 189999,
    img: "https://example.com/images/canoneosr6.jpg",
    desc: "Mirrorless camera with excellent low-light performance."
  },
  {
    name: "Logitech MX Master 3S",
    price: 9999,
    img: "https://example.com/images/mxmaster3s.jpg",
    desc: "Advanced wireless mouse designed for productivity."
  },
  {
    name: "Asus ROG Strix G16",
    price: 149999,
    img: "https://example.com/images/rogstrixg16.jpg",
    desc: "Gaming laptop with RTX graphics and high refresh rate."
  },
  {
    name: "Nike Air Max 270",
    price: 12999,
    img: "https://example.com/images/airmax270.jpg",
    desc: "Comfortable lifestyle sneakers with Air cushioning."
  },
  {
    name: "Adidas Ultraboost",
    price: 15999,
    img: "https://example.com/images/ultraboost.jpg",
    desc: "Running shoes with responsive Boost cushioning."
  },
  {
    name: "JBL Flip 6",
    price: 11999,
    img: "https://example.com/images/jblflip6.jpg",
    desc: "Portable Bluetooth speaker with deep bass."
  },
  {
    name: "PlayStation 5",
    price: 54990,
    img: "https://example.com/images/ps5.jpg",
    desc: "Next-generation gaming console from Sony."
  },
  {
    name: "Xbox Series X",
    price: 55999,
    img: "https://example.com/images/xboxseriesx.jpg",
    desc: "Powerful gaming console with 4K gaming support."
  },
  {
    name: "OnePlus 12",
    price: 69999,
    img: "https://example.com/images/oneplus12.jpg",
    desc: "Flagship Android phone with fast charging and smooth UI."
  },
  {
    name: "Boat Rockerz 550",
    price: 2499,
    img: "https://example.com/images/boatrockerz550.jpg",
    desc: "Affordable wireless headphones with long battery life."
  },
  {
    name: "HP Pavilion Gaming",
    price: 74999,
    img: "https://example.com/images/hppavilion.jpg",
    desc: "Budget gaming laptop with powerful performance."
  },
  {
    name: "Amazon Kindle Paperwhite",
    price: 14999,
    img: "https://example.com/images/kindlepaperwhite.jpg",
    desc: "E-reader with glare-free display and waterproof design."
  },
  {
    name: "GoPro HERO12",
    price: 45999,
    img: "https://example.com/images/goprohero12.jpg",
    desc: "Action camera capable of 5.3K video recording."
  }
];

const Product = mongoose.model('Product', productSchema);

async function insertTheProducts(){
  await connectDB();
  try {
    const res = await Product.insertMany(products);
    console.log(res);
  } catch(err) {
    console.log(err);
  }
}

module.exports = insertTheProducts;