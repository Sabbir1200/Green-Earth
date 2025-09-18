const addToCart = [];

const loadCategories = () => {
    fetch("https://openapi.programming-hero.com/api/categories")
        .then(res => res.json())
        .then(data => displayCategories(data.categories));
}

const manageSpinner = (status) =>{
  
    if(status === true){
        document.getElementById("spinner").classList.remove("hidden");
        document.getElementById("card-container").classList.add("hidden");
    }
    else{
         document.getElementById("card-container").classList.remove("hidden");
        document.getElementById("spinner").classList.add("hidden");
    }
}

const crossLoad = (element) => {
    const cardHistory = document.getElementById("card-history");
    cardHistory.innerHTML = ""; 
    const totalBtn = document.getElementById("total");
     let total = 0;

    element.forEach((card, index) => {
        const div = document.createElement("div");
        div.classList.add("rounded-lg", "bg-[rgba(240,253,244,1)]", "flex", "justify-between", "items-center", "p-[20px]");

        div.innerHTML = `
            <div>
                <h2>${card.name}</h2>
                <p>${card.price}*1</p>
            </div>
            <div>
                <button class="remove-item"><i class="fa-solid fa-xmark"></i></button>
            </div>
        `;

        const removeBtn = div.querySelector(".remove-item");
        removeBtn.addEventListener("click", () => {
            element.splice(index, 1);   
            crossLoad(element);        
        });

        cardHistory.appendChild(div);
        total += parseInt(card.price);
    });
    totalBtn.innerText = total;
};


const addCart = (cards) => {
  const lastItem = addToCart[addToCart.length - 1];
  alert(lastItem.name + " has been added to the cart");

 crossLoad(cards);
};

const loadPlants = () => {
    manageSpinner(true);
    fetch("https://openapi.programming-hero.com/api/plants")
        .then(res => res.json())
        .then(data => {


            removeActive();
            const clickBtn = document.getElementById(`level-btn-0`)

            clickBtn.classList.add("active");
            displayCard(data.plants)
        })
}

const removeActive = () => {

    const treeButtons = document.querySelectorAll(".tree-btn");
    treeButtons.forEach(btn => btn.classList.remove("active"));
}

const loadLevelTree = (id) => {
     manageSpinner(true);
    fetch(`https://openapi.programming-hero.com/api/category/${id}`)
        .then(res => res.json())
        .then(data => {

            removeActive();
            const clickBtn = document.getElementById(`level-btn-${id}`)

            clickBtn.classList.add("active");
            displayCardTree(data.plants)
        });
}
const loadTreeDetail = async(id)=>{
    const url = `https://openapi.programming-hero.com/api/plant/${id}`;
    const res = await fetch(url);
    const details = await res.json();
    displayTreeDetails(details.plants)
}
const displayTreeDetails = (tree) =>{
    
    console.log(tree);
    const detailsBox = document.getElementById("details-container");
    detailsBox.innerHTML = `
    
    <div class="space-y-5">
           <h2 class="font-bold text-2xl">${tree.name}</h2>
           <img class="h-[300px] w-full " src="${tree.image}" alt="">
           <p class="font-bold text-xl">Categoried : <span class="text-xl font-medium">shade tree</span></p>
           <p class="text-2xl"><i class="fa-solid fa-bangladeshi-taka-sign"></i><span>${tree.price}</span></p>
           <p class="text-2xl font-bold">Description : <span class="text-xl font-normal">${tree.description}</span> </p>
        </div>

    
    `;
    document.getElementById("my_modal_5").showModal();
 
}

const displayCardTree = (cards) => {
    

    const cardContainer = document.getElementById("card-container");
    cardContainer.innerHTML = "";
    for (let card of cards) {
        const btnDiv = document.createElement("div");
        btnDiv.innerHTML = `
        
        <div class="card flex flex-col gap-[40px] m-[16px] p-[16px] bg-white rounded-xl ml-3.5">
                        <img class="h-[300px] w-full" src="${card.image} " alt="">
                        <h4 onclick="loadTreeDetail(${card.id})" class="font-semibold">${card.name}</h4>
                        <p>${card.description}</p>
                        <div class="flex justify-between items-center">
                            <p class="rounded-full bg-[rgba(220,252,231,1)]"> ${card.category}</p>
                            <p><i class="fa-solid fa-bangladeshi-taka-sign"></i><span>${card.price}</span></p>

                        </div>
                        <button class="add-to-card btn bg-[#15803d] rounded-full">Add to Cart</button>

                    </div>
        
        `
        cardContainer.append(btnDiv);

        const cardBtn = btnDiv.querySelector(".add-to-card");
        cardBtn.addEventListener("click", () => {
            addToCart.push({ name: card.name, price: card.price })
            //  console.log(addToCart)
            addCart(addToCart);
        });
    }
    manageSpinner(false);
}
const displayCard = (cards) => {

    const cardContainer = document.getElementById("card-container");
    cardContainer.innerHTML = "";
    for (let card of cards) {
        const btnDiv = document.createElement("div");
        btnDiv.innerHTML = `
        
        <div class="card flex flex-col gap-[40px] m-[16px] p-[16px] bg-white rounded-xl h-[600px] w-[343px]">
                        <img class="h-[186px] w-full" src="${card.image} " alt="">
                        <h4 onclick="loadTreeDetail(${card.id})" class="font-semibold">${card.name}</h4>
                        <p>${card.description}</p>
                        <div class="flex justify-between items-center">
                            <p class="rounded-full bg-[rgba(220,252,231,1)]"> ${card.category}</p>
                            <p><i class="fa-solid fa-bangladeshi-taka-sign"></i><span>${card.price}</span></p>

                        </div>
                        <button class="btn bg-[#15803d] rounded-full add-to-card">Add to Cart</button>

                    </div>
        
        `
        cardContainer.append(btnDiv);
        const cardBtn = btnDiv.querySelector(".add-to-card");
        cardBtn.addEventListener("click", () => {
            addToCart.push({ name: card.name, price: card.price })
            //  console.log(addToCart)
            addCart(addToCart);
        });
    }
    manageSpinner(false);
}

const displayCategories = (categories) => {
   
    const levelContainer = document.getElementById("level-container");
    levelContainer.innerHTML = "";
    for (let i = 0; i < categories.length; i++) {
        const btnDiv = document.createElement("div");
        btnDiv.innerHTML = `
        
         <button id="level-btn-${i + 1}" onclick="loadLevelTree('${i + 1}')" class="btn btn-soft btn-success text-black tree-btn">${categories[i].category_name}</button>
        
        `;
        levelContainer.append(btnDiv)
    }
   
}
loadPlants();
loadCategories();

