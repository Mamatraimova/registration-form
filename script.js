
const countryData = {
    RU: {
        code: "+7",
        placeholder: "9001234567",
        cities: ["Москва", "Санкт-Петербург", "Новосибирск", "Казань"]
    },
    KG: {
        code: "+996",
        placeholder: "555123456",
        cities: ["Бишкек", "Ош", "Джалал-Абад", "Талас"]
    },
    KZ: {
        code: "+7 ",
        placeholder: "7771234567",
        cities: ["Алматы", "Астана", "Шымкент", "Актобе"]
    }
};

const countrySelect = document.getElementById('country');
const citySelect = document.getElementById('city');
const phoneCodeInput = document.getElementById('phone-code');
const phoneInput = document.getElementById('phone');
const form = document.querySelector('form');
const tableBody = document.getElementById('table-body');

function updateFormFields() {
    const selectedCountry = countrySelect.value;
    const data = countryData[selectedCountry];
    if (data) {
        phoneCodeInput.value = data.code;
        phoneInput.placeholder = data.placeholder;

        citySelect.innerHTML = "";
        data.cities.forEach(city => {
            const option = document.createElement('option');
            option.value = city;
            option.textContent = city;
            citySelect.appendChild(option);
        });
    }
}

countrySelect.addEventListener('change', updateFormFields);
updateFormFields();

form.addEventListener('submit', function(event) {
    event.preventDefault();

    const name = document.getElementById('name').value;
    const username = document.getElementById('username').value;
    const email = document.getElementById('email').value;
    const country = countrySelect.options[countrySelect.selectedIndex].text;
    const city = citySelect.value;
    const fullPhone = phoneCodeInput.value + "" + phoneInput.value;
    
    const jobSelect = document.getElementById('job');
    const job = jobSelect.options[jobSelect.selectedIndex].text;

    const newRow = document.createElement('tr');
    newRow.className = 'cont';

    newRow.innerHTML = `
        <td>${name}</td>
        <td>${username}</td>
        <td>${email}</td>
        <td>${country}</td>
        <td>${city}</td>
        <td>${fullPhone}</td>
        <td>${job}</td>
        <td><button class="delete-btn">Удалить</button></td>
    `;

    const deleteButton = newRow.querySelector('.delete-btn');
    deleteButton.addEventListener('click', function() {
        newRow.remove();
    });

    tableBody.appendChild(newRow);

    form.reset();
    updateFormFields();
});
