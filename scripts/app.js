console.log("Connected") ;

//----------All Catagory fetch from API-----------------
const catagoryfetch = ()=>{
	fetch('https://openapi.programming-hero.com/api/categories')
	.then(res => res.json())
	.then(data => catagoryButtonCreator(data.categories)) ;
} 
//----------Fetch Function call------------- 
catagoryfetch() ;

//----------------All category button creator-------------- 
const catagoryButtonCreator = allCatagory =>{
	const parentContainer = document.getElementById('categoryCardContainer') ;
	
	allCatagory.forEach(element => {
	const newCategory = document.createElement('div') ;
	newCategory.innerHTML = `
	   <p  id = "cat-id-${element.id}" class="hover:text-white border px-2  hover:bg-[#15803D] font-medium rounded-md py-2 md:pl-3 cursor-pointer lg:border-none border-[#15803D]  lg:bg-inherit shadow-none mb-2 active_control">${element.category_name}</p>
	`
	// Adding Elevent listenner to P tag 
	//(Note:Better pratice than Onclick)
	const ptag = newCategory.querySelector('p') ;
	ptag.addEventListener('click',()=>{
		activeButtonControl(element.id) ;
		categoryWiseCard(element.id,element.category_name) ;
		loaderManager(true) ;
	})
	parentContainer.appendChild(newCategory) ;
	});
	
}

//Active Button Control  
const activeButtonControl = (category_id) => {
	// console.log(categoryName,category_id) ;
	const clickedCategory = document.getElementById(`cat-id-${category_id}`) ;
	// console.log(clickedCategory.innerHTML) ;
	const allCategoryBtn = document.getElementsByClassName('active_control') ;
	// console.log(allCategoryBtn) ;
	for(const cat of allCategoryBtn){
		// console.log(cat) ;
		cat.classList.remove('active') ;
	}
	clickedCategory.classList.add('active') ;
}

//------------Category Wise Cards--------------------- 
const categoryWiseCard = (id,categoryName) => {
	// console.log(id,categoryName) ;
	fetch(`https://openapi.programming-hero.com/api/category/${id}`) 
	.then(res => res.json())
	.then(data => {
		const allPlant = data.plants ;
		const parentContainer = document.getElementById('plant-container') ;
		parentContainer.innerHTML = '' ;
		allPlant.forEach(plant => categoryCardGenerator(plant)) ;
		loaderManager(false) ;
	})
}

//-----------all Plant Category Card & Active button control -------------------
const allPlantBtn = document.getElementById('cat-id-0') ;
allPlantBtn.addEventListener('click',()=>{
		activeButtonControl(0) ;
		allPlantApi() ;
		loaderManager(true) ;
	})


//-----------------------All data fetch------------------------------
const allPlantApi = () =>{
	fetch('https://openapi.programming-hero.com/api/plants')
	.then(res => res.json()) 
	.then(data => {
		const allPlantInfo = data.plants ;
		const parentContainer = document.getElementById('plant-container') ;
		parentContainer.innerHTML = '' ; 
		allPlantInfo.forEach(plant => categoryCardGenerator(plant)) ;
		loaderManager(false) ;
	})
}
//-------------Calling allPlant function at the start ----------------------
allPlantApi() ;

//-------------------Common Function for card Generator-----------------------
const categoryCardGenerator = (plant) =>{
	const parentContainer = document.getElementById('plant-container') ;
	// console.log(plant) ;
	const newPlant = document.createElement('div') ;
	newPlant.innerHTML = `
	        <div class="card bg-white  p-4">
					<figure class="">
						<img src="${plant.image}" alt="Shoes" class="rounded-xl w-full h-50" />
					</figure>
					<div class="mt-3">
						<h2 onclick = "manageModal(${plant.id})" class="card-title text-sm font-semibold cursor-pointer">${plant.name}</h2>
						<p class="my-2">${plant.description}
						</p>
						<div class="card-actions justify-between my-4">
							<div class="badge badge-outline bg-[#DCFCE7] rounded-full text-[#15803D] text-sm font-medium">${plant.category}</div>
							<div class="badge font-semibold text-sm">৳${plant.price}</div>
						</div>
						<div class="card-actions">
							<button
								class="btn btn-primary  w-full rounded-full bg-[#15803D] border-none shadow-none ">Add
								to Cart</button>
						</div>
					</div>
				    </div>
	`
	const addCartbtn = newPlant.querySelector('button') ;
	addCartbtn.addEventListener('click',()=>{
		// console.log('Cliked') ;
		addCartManager(plant.name,plant.price) ; 

	})
	parentContainer.appendChild(newPlant) ;
}

//Loader Control 
const loaderManager = condition => {
	if(condition == true){
		// const load = document.getElementById('loader') ;
		document.getElementById('loader').classList.remove('hidden') ;
		document.getElementById('plant-container').classList.add('hidden') ;

	}else {
		document.getElementById('loader').classList.add('hidden') ;
		document.getElementById('plant-container').classList.remove('hidden') ;
	}
}

//Loader Control Mobile 


//---------------- Modal Control------------------- 
const manageModal = (id)=>{
	// console.log(id) ;
	fetch(`https://openapi.programming-hero.com/api/plant/${id}`)
	.then(res => res.json())
	.then(data => {
		const mainData = data.plants ;
		// console.log(mainData) ;
		const parentModal = document.getElementById('modal-box') ;
		parentModal.innerHTML='' ;
		const newMOdal = document.createElement('div') ;
		newMOdal.innerHTML = `
		  <div class="card bg-white  p-3">
					<figure class="">
						<img src="${mainData.image}" alt="Shoes" class="rounded-xl w-full h-46" />
					</figure>
					<div class="mt-3">
						<h2 class="card-title text-sm font-semibold">${mainData.name}</h2>
						<p class="my-2">${mainData.description}
						</p>
						<div class="card-actions justify-between mb-3 mt-4">
							<div
								class="badge badge-outline bg-[#DCFCE7] rounded-full text-[#15803D] text-sm font-medium">
								${mainData.category}</div>
							<div class="badge font-semibold text-sm">৳${mainData.price}</div>
						</div>

					</div>
				</div>
				<div class="modal-action justify-start">
					<form method="dialog">
						<!-- if there is a button in form, it will close the modal -->
						<button class="btn rounded-3xl">Close</button>
					</form>
				</div>
		`
		parentModal.appendChild(newMOdal) ;
		const modal = document.getElementById('my_modal_5') ;
		modal.showModal() ;
	}) ;
}


//----------------Items add to Cart functionality------------------------
let cartItemCount = 0 ;
const addCartManager = (name,price) => {
	
	const parentContainer = document.getElementById('cart-container') ;
	
	const newCartItem = document.createElement('div') ;
	cartItemCount++ ;
	newCartItem.innerHTML = `
	  <div id = "cartItem-${cartItemCount}" class="carts bg-[#F0FDF4] rounded-lg py-2 px-3 flex justify-between items-center mb-2">
						<div>
							<p class="font-semibold text-sm mb-1">${name}</p>
							<p class="mb-2 font-normal text-[#1F2937]">৳${price} x 1</p>
						</div>
						<div>
							<i onclick ="RemoveCartCalculate(${price},${cartItemCount})" class="fa-solid fa-xmark cursor-pointer text-[#8C8C8C] hover:text-red-500"></i>
						</div>
					</div>
	`
	parentContainer.appendChild(newCartItem) ;
	cartCalculate(price) ;
} 

//-------------Add to  Cart Amount Calculator-------------------
const cartCalculate = (price) =>{
	const initialAmount = parseInt( document.getElementById('baseAmount').innerText );
	const newAmount = initialAmount + parseInt( price );
	
	document.getElementById('baseAmount').innerText = newAmount ;
} 

//-------------Remove From cart Calculator & Remove from UI-----------------
const RemoveCartCalculate = (price,id) =>{
	const initialAmount = parseInt( document.getElementById('baseAmount').innerText ); 
	const newAmount = initialAmount - parseInt( price );
	document.getElementById('baseAmount').innerText = newAmount ;

	const element = document.getElementById(`cartItem-${id}`) ;
	element.parentNode.removeChild(element) ;
} 