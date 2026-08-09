// function addItem() {
    
//     }
const allProduct = [];

const addItem = () => {
    const product = document.getElementById('input').value;

    if (product.trim() === '') {
        alert('enter an input');
    } else {
        allProduct.push(product.trim());
        document.getElementById('input').value = '';
        displayItem();
    }
};

const deleteItem = (index) => {
    const check = confirm('Are you sure you want to delete this item?');

    if (check) {
        allProduct.splice(index, 1);
        displayItem();
    } else {
        displayItem
    }
};

const editItem = (index) => {
    const currentValue = allProduct[index];
    const newValue = prompt('Edit item:', currentValue);

    if (newValue !== null) {
        const trimmedValue = newValue.trim();

        if (trimmedValue === '') {
            alert('Item cannot be empty');
        } else {
            allProduct[index] = trimmedValue;
            displayItem();
        }
    }

    
}

function displayItem () {
    display.innerHTML = ''
            for (let i = 0; i < allProduct.length; i++) {
                display.innerHTML += `
                <p>
                  <span>${i+1}. ${allProduct[i]}</span>
                  <span class="item-actions">
                    <button onclick="deleteItem(${i})">Delete</button>
                    <button onclick="editItem(${i})">Edit</button>
                  </span>
                </p>
                `
            }
            display.innerHTML += `<div class="small-muted">You have ${allProduct.length} items</div>`
}





