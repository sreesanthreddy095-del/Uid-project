const products = [

    // ================= WATCHES =================
    {id:1,name:"Patek Philippe – Grand Complications",price:6500000,category:"watch",rating:5.0,badge:"Holy Grail",story:"Hand-finished masterpiece made for elite collectors.",image:"Patek Philippe – Grand Complications.jpg"},
    {id:2,name:"Audemars Piguet – Royal Oak Perpetual Calendar",price:13500000,category:"watch",rating:4.9,badge:"Iconic",story:"Legendary Royal Oak with perpetual calendar prestige.",image:"Audemars Piguet – Royal Oak Perpetual Calendar.jpg"},
    {id:3,name:"Vacheron Constantin – Overseas Tourbillon",price:16500000,category:"watch",rating:4.9,badge:"Collector Choice",story:"Travel elegance combined with haute horology.",image:"Vacheron Constantin – Overseas Tourbillon.jpg"},
    {id:4,name:"Richard Mille – RM 11-03",price:95000000,category:"watch",rating:5.0,badge:"Celebrity Favorite",story:"Formula-1 inspired billionaire lifestyle watch.",image:"Richard Mille – RM 11 03.jpg"},
    {id:5,name:"A. Lange & Söhne – Datograph",price:6000000,category:"watch",rating:4.9,badge:"Watchmaker Favorite",story:"German precision chronograph loved by experts.",image:"A. Lange & Söhne – Datograph.jpg"},
    {id:6,name:"Breguet – Classique Tourbillon",price:13500000,category:"watch",rating:4.8,badge:"Historical",story:"From the inventor of the tourbillon itself.",image:"Breguet – Classique Tourbillon.jpg"},
    {id:7,name:"Jaeger-LeCoultre – Reverso Hybris Mechanica",price:45000000,category:"watch",rating:5.0,badge:"Engineering Marvel",story:"One of the most complicated watches ever built.",image:"Jaeger-LeCoultre – Reverso Hybris Mechanica.jpg"},
    {id:8,name:"F.P. Journe – Chronomètre Bleu",price:13000000,category:"watch",rating:4.9,badge:"Cult Favorite",story:"Minimal design but massive collector demand.",image:"F.P. Journe – Chronomètre Bleu.jpg"},
    {id:9,name:"Blancpain – Villeret Quantième Complet",price:2200000,category:"watch",rating:4.7,badge:"Elegant",story:"Classic dress watch with full calendar complication.",image:"Blancpain – Villeret Quantième Complet.jpg"},
    {id:10,name:"Girard-Perregaux – Laureato Absolute",price:1800000,category:"watch",rating:4.6,badge:"Trending",story:"Modern sporty luxury alternative design.",image:"Girard-Perregaux – Laureato Absolute.jpg"},
    {id:11,name:"Ulysse Nardin – Freak",price:6000000,category:"watch",rating:4.8,badge:"Revolutionary",story:"No hands, no dial — movement shows the time.",image:"Ulysse Nardin – Freak.jpg"},
    {id:12,name:"Piaget – Altiplano Ultimate Concept",price:3200000,category:"watch",rating:4.7,badge:"Record Holder",story:"Ultra-thin engineering breakthrough watch.",image:"Piaget – Altiplano Ultimate Concept.jpg"},
    {id:13,name:"Rolex – Day-Date (President)",price:10000000,category:"watch",rating:4.9,badge:"Best Seller",story:"The watch of presidents and CEOs worldwide.",image:"Rolex – Day-Date (President).jpg"},
    {id:14,name:"Cartier – Santos Tank Louis",price:1500000,category:"watch",rating:4.6,badge:"Timeless",story:"Square design that defined luxury fashion watches.",image:"Cartier – Santos Tank Louis.jpg"},
    {id:15,name:"Omega – Speedmaster Moonwatch Canopus Gold",price:1700000,category:"watch",rating:4.8,badge:"Moonwatch",story:"Descendant of the first watch worn on the moon.",image:"Omega – Speedmaster Moonwatch Canopus Gold.jpg"},

    // ================= SNEAKERS =================
    {id:16,name:"Nike MAG Back to the Future",price:14241770,category:"sneaker",rating:5.0,badge:"Legendary",story:"Self-lacing movie sneaker and ultimate collector grail.",image:"Nike – Air Mag (Back to the Future).jpg"},
    {id:17,name:"Nike SB Dunk Low Paris",price:6724937,category:"sneaker",rating:4.9,badge:"Rare",story:"Extremely limited Paris exclusive artwork sneaker.",image:"Nike – SB Dunk Low “Paris”.jpg"},
    {id:18,name:"Dior x Air Jordan 1 High OG",price:1999847,category:"sneaker",rating:4.9,badge:"Luxury Collab",story:"High fashion meets basketball heritage icon.",image:"Dior – Air Jordan 1 High OG.jpg"},
    {id:19,name:"Louis Vuitton x Nike Air Force 1",price:2533001,category:"sneaker",rating:5.0,badge:"Designer",story:"Virgil Abloh luxury streetwear masterpiece.",image:"Louis Vuitton – Nike Air Force 1 (Virgil Abloh).jpg"},
    {id:20,name:"Adidas Yeezy Boost 750",price:264176,category:"sneaker",rating:4.7,badge:"Classic Yeezy",story:"Kanye West's first revolutionary Adidas sneaker.",image:"Adidas – Yeezy Boost 750 OG.jpg"},
    {id:21,name:"Adidas Yeezy Boost 350 Turtle Dove",price:55425,category:"sneaker",rating:4.6,badge:"OG",story:"The sneaker that started the Yeezy hype culture.",image:"Adidas – Yeezy Boost 350 Turtle Dove.jpg"},
    {id:22,name:"Balenciaga Triple S Clear Sole",price:164918,category:"sneaker",rating:4.5,badge:"Chunky Trend",story:"Oversized sneaker that changed fashion era.",image:"Balenciaga – Triple S Clear Sole.jpg"},
    {id:23,name:"Balenciaga Track LED",price:158999,category:"sneaker",rating:4.5,badge:"Futuristic",story:"Luxury sneaker with LED sole technology.",image:"Balenciaga – Track Trainer LED.jpg"},
    {id:24,name:"Gucci Rhyton Logo",price:28999,category:"sneaker",rating:4.4,badge:"Fashion",story:"Minimal luxury streetwear everyday sneaker.",image:"Gucci – Rhyton Vintage Logo.jpg"},
    {id:25,name:"Prada Americas Cup",price:77935,category:"sneaker",rating:4.6,badge:"Premium",story:"Italian luxury sport sneaker icon.",image:"Prada – America’s Cup.jpg"},
    {id:26,name:"Alexander McQueen Oversized Sneaker",price:58595,category:"sneaker",rating:4.7,badge:"Popular",story:"Clean minimal luxury sneaker loved worldwide.",image:"Alexander McQueen – Oversized Sneaker.jpg"},
    {id:27,name:"New Balance 550 Aime Leon Dore",price:53251,category:"sneaker",rating:4.6,badge:"Retro",story:"Vintage basketball sneaker revival.",image:"New Balance – 550 Aimé Leon Dore.jpg"},
    {id:28,name:"Travis Scott Air Jordan 1",price:245999,category:"sneaker",rating:4.9,badge:"Hype",story:"Backward swoosh sneaker that broke the internet.",image:"Travis Scott – Air Jordan 1 Mocha.jpg"},
    {id:29,name:"Off White x Nike Air Presto",price:414061,category:"sneaker",rating:4.8,badge:"The Ten",story:"Iconic Virgil Abloh deconstructed design.",image:"Off-White – Nike Air Presto “The Ten”.jpg"},
    {id:30,name:"Air Jordan 1 Retro High OG Chicago",price:19290,category:"sneaker",rating:4.8,badge:"Classic",story:"The most legendary basketball sneaker ever.",image:"Nike – Air Jordan 1 Retro High OG “Chicago”.jpg"},

    // ================= T SHIRTS =================
    {id:31,name:"Louis Vuitton Monogram Gradient T-Shirt",price:95000,category:"tshirt",rating:4.9,badge:"Luxury",story:"Premium LV gradient monogram tee.",image:"Louis Vuitton – Monogram Gradient T-Shirt.jpg"},
    {id:32,name:"Dior Oblique Terry Cotton T-Shirt",price:85000,category:"tshirt",rating:4.8,badge:"Premium",story:"Signature Dior oblique pattern cotton tee.",image:"Dior – Oblique Terry Cotton T-Shirt.jpg"},
    {id:33,name:"Balenciaga Political Campaign Logo Tee",price:72000,category:"tshirt",rating:4.7,badge:"Streetwear",story:"Famous political logo oversized tee.",image:"Balenciaga – Political Campaign Logo Tee.jpg"},
    {id:34,name:"Gucci Blade Logo Oversized T-Shirt",price:68000,category:"tshirt",rating:4.7,badge:"Designer",story:"Bold Gucci blade logo statement piece.",image:"Gucci – Blade Logo Oversized T-Shirt.jpg"},
    {id:35,name:"Prada Triangle Logo Plaque T-Shirt",price:70000,category:"tshirt",rating:4.8,badge:"Minimal",story:"Minimalist Prada triangle plaque tee.",image:"Prada – Triangle Logo Plaque T-Shirt.jpg"},
    {id:36,name:"Amiri Core Logo T-Shirt",price:55000,category:"tshirt",rating:4.6,badge:"Premium Street",story:"Luxury LA streetwear staple.",image:"Amiri – Core Logo T-Shirt.jpg"},
    {id:37,name:"Off-White Diagonal Arrows T-Shirt",price:42000,category:"tshirt",rating:4.8,badge:"Iconic",story:"Signature Off-White diagonal arrows design.",image:"Off-White – Diagonal Arrows T-Shirt.jpg"},
    {id:38,name:"Palm Angels Classic Logo Tee",price:38000,category:"tshirt",rating:4.5,badge:"Popular",story:"Classic Palm Angels everyday tee.",image:"Palm Angels – Classic Logo Tee.jpg"},
    {id:39,name:"Fear of God Essentials Core Tee",price:18000,category:"tshirt",rating:4.4,badge:"Essential",story:"Minimal everyday premium basics.",image:"Fear of God Essentials – Core Tee.jpg"},
    {id:40,name:"Rhude Motor Sport T-Shirt",price:32000,category:"tshirt",rating:4.5,badge:"Racing",story:"Vintage motorsport aesthetic tee.",image:"Rhude – Motor Sport T-Shirt.jpg"},
    {id:41,name:"Gallery Dept Paint Splatter Tee",price:48000,category:"tshirt",rating:4.6,badge:"Artistic",story:"Hand-paint inspired luxury tee.",image:"Gallery Dept. – Paint Splatter Tee.jpg"},
    {id:42,name:"Chrome Hearts Horseshoe Logo T-Shirt",price:95000,category:"tshirt",rating:5.0,badge:"Luxury Street",story:"Iconic Chrome Hearts horseshoe branding.",image:"Chrome Hearts – Horseshoe Logo T-Shirt.jpg"},
    {id:43,name:"Supreme Box Logo Tee",price:40000,category:"tshirt",rating:5.0,badge:"Hype",story:"The most famous streetwear tee ever.",image:"Supreme – Box Logo Tee.jpg"},
    {id:44,name:"Travis Scott Cactus Jack Logo T-Shirt",price:22000,category:"tshirt",rating:4.6,badge:"Artist",story:"Cactus Jack merch essential.",image:"Travis Scott Cactus Jack – Logo T-Shirt.jpg"},
    {id:45,name:"Almost Gods Mythology Graphic Tee",price:7500,category:"tshirt",rating:4.3,badge:"Budget",story:"Affordable Indian luxury streetwear.",image:"Almost Gods – Mythology Graphic Tee.jpg"}

];

let cart=[];
let currentItemIndex=null;

function login(){
 document.getElementById("loginPage").style.display="none";
 document.getElementById("mainSite").style.display="block";
 displayProducts(products);
}

function displayProducts(list){
 const c=document.getElementById("products");
 c.innerHTML="";
 list.forEach(p=>{
  c.innerHTML+=`
  <div class="product-card">
   <img src="${p.image}">
   <h3>${p.name}</h3>
   <div class="price">₹${p.price}</div>
   <button onclick="addToCart(${p.id})">Add to Cart</button>
  </div>`;
 });
}

function filterProducts(cat){
 displayProducts(products.filter(p=>p.category===cat));
}

document.addEventListener("DOMContentLoaded",()=>{
 document.getElementById("searchInput").oninput=e=>{
  const val=e.target.value.toLowerCase();
  displayProducts(products.filter(p=>p.name.toLowerCase().includes(val)));
 };
});

window.addToCart=function(id){
 cart.push(products.find(p=>p.id===id));
 updateCart();
}

function updateCart(){
 const c=document.getElementById("cart-items");
 let total=0;
 c.innerHTML="";
 cart.forEach((item,index)=>{
  total+=item.price;
  c.innerHTML+=`
  <div class="cart-item">
   <span>${item.name}</span>
   <span>₹${item.price}</span>
   <button onclick="ownNow(${index})">Own Now</button>
   <button onclick="removeFromCart(${index})">Remove</button>
  </div>`;
 });
 document.getElementById("total-price").innerText=total;
 document.getElementById("cart-count").innerText=cart.length;
}

window.removeFromCart=function(i){
 cart.splice(i,1);
 updateCart();
}

window.ownNow=function(i){
 currentItemIndex=i;
 const item=cart[i];
 document.getElementById("mainSite").style.display="none";
 document.getElementById("paymentPage").style.display="flex";
 document.getElementById("paymentItem").innerText=item.name;
 document.getElementById("paymentAmount").innerText=item.price;
}

function completePayment(){
 const upi=document.getElementById("upi").value;
 const pass=document.getElementById("payPass").value;

 if(!upi.includes("@")) return alert("Enter valid UPI");
 if(pass.length<4) return alert("Password too short");

 alert("Payment Successful 🎉");

 cart.splice(currentItemIndex,1);
 updateCart();

 document.getElementById("paymentPage").style.display="none";
 document.getElementById("mainSite").style.display="block";
}

function toggleCart(){
 document.getElementById("cart").classList.toggle("active");
}