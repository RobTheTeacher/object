function Country(name, capital, language, population, currency, enemies, flag) {
        this.name = name,
        this.capital = capital,
        this.language = language,
        this.population = population,
        this.currency = currency,
        this.enemies = enemies,
        this.flag = flag,
        this.description = () => `In ${name} they speak ${language} and they spend too much ${currency}`
        this.popDescription = () => `${name}'s capital ${capital} is home to most of the ${population} that live there`
}

let australia = new Country("Australia", "Canberra", "English", 27000000, "Dollar", ["England", "Emus", "Cane Toads"], "./images/aus.jpg")

let northMacedonia = new Country("North Macedonia", "Skopje", "Macedonian", 2000000, "Denar", ["Greece"], "./images/north-macedonia.png")

let sweden = new Country("Sweden","Stockholm","Svenska",10000000,"Krona",["Denmark", "Norway"],"./images/sweden.jpg")

console.log(australia.capital)
console.log(northMacedonia.currency)
console.log(`In ${sweden.name} they use ${sweden.currency} to buy herring`)

sweden.population = 11000000;

console.log(sweden.population)
sweden.enemies.forEach(enemy => console.log(`Vi hatar ${enemy}`))

let countryArray =[sweden, australia, northMacedonia]

countryArray.forEach(country => console.log(country.description()))

let mainContent = document.querySelector(".main")

countryArray.forEach(country => {
    let countryContainer = document.createElement("div")
    countryContainer.textContent = `In ${country.name} they speak ${country.language} and they spend too much ${country.currency}`

    countryContainer.classList.add(country.name.toLowerCase().replace(" ", "-"))
    let imageContainer = document.createElement("img")
    imageContainer.src = country.flag;
    imageContainer.width = "100%";
    imageContainer.height = "auto";
    countryContainer.appendChild(imageContainer)
    mainContent.appendChild(countryContainer)
})

console.log(sweden.popDescription())
