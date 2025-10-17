let myleads = []
const inputEL = document.getElementById("input-el")
const inputBtn = document.getElementById("input-btn")
const ulEl = document.getElementById("ul-el")

console.log(localStorage.getItem("myleads") )

inputBtn.addEventListener ("click", function() {
    myleads.push(inputEL.value)
    inputEL.value = ""
    renderLeads()
})
function renderLeads() {
let listitems = ""
for (let i = 0; i < myleads.length; i++) {

   listitems  += `
    <li>
         <a target='_blank' href ='${myleads[i]}'>
           ${myleads[i]}
         </a>      
    </li>
`
}
ulEl.innerHTML = listitems
}