const list = document.getElementById('list')

function getData2() {
    fetch('https://jsonplaceholder.typicode.com/users')
        .then(res => res.json())
        .then(data =>
             {
            list.innerHTML = ""
            data.map(item => {
                list.innerHTML += `
                <div class="bg-white border border-gray-200 shadow-xl p-6 rounded-lg mt-4">
                    <h2 class="text-xl font-bold">${item.name}</h2>
                    <h2 class="text-xl font-bold">${item.username}</h2>
                    <p class="text-gray-600">${item.email}</p>
                    <p class="text-gray-500">${item.address.city}</p>
                    <p class="text-gray-500">${item.address.suite}</p>
                    <p class="text-gray-500">${item.address.zipcode}</p>
                    <p class="text-gray-500">${item.address.street}</p>
                    <p class="text-gray-400">${item.company.name}</p>
                    <p class="text-gray-400">${item.company.catchPhrase}</p>
                    <p class="text-gray-400">${item.company.bs}</p>
                </div>
                `
            })
        })
}
        




// let list = document.getElementById('list')
// function getData2() {
//     fetch('https://fakestoreapi.com/products')
//         .then(res => res.json())
//         .then(data => {
//             data.map(item => {
//                 list.innerHTML += `<li> <img src="${item.image}" /> ${item.title}</li>`

//             })
//         })
// }
// getData2()
// // let AllData = []
// // function getData2() {
// //     fetch('https://fakestoreapi.com/products')
// //         .then(res => res.json())
// //         .then(data => { AllData.push(...data) })
// //     console.log(AllData);

// // }
// // getData2()