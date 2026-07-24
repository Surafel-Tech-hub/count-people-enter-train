let saveEl = document.getElementById("save-el")
let countEl = document.getElementById("count-el")
let clearEl = document.getElementById("clearer")
let count = 0

console.log(saveEl)

function increment() {
    count += 1
    countEl.innerText = count
}

function save() {
    let entry = count + " - "

    saveEl.innerText = saveEl.innerText+" "+ entry

    console.log(count)
}

function clearCount() {
    count = 0
    countEl.innerText = count
}