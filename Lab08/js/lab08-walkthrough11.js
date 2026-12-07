// define constructor function for Country objects
function Country(name, iso, capital, population) {
    this.name = name;
    this.iso = iso;
    this.capital = capital;
    this.population = population;
}

// create an array of country objects
var countries = [
    new Country("Bahamas", "BS", "Nassau", 301790),
    new Country("Canada", "CA", "Ottawa", 33679000),
    new Country("Germany", "DE", "Berlin", 81802257)
];

// you can also push each new country object onto the end of the array
countries.push(new Country("Spain", "ES", "Madrid", 46505963));
countries.push(new Country("United Kingdom", "GB", "London", 62348447));

/* output each country card with flag */
for (var i = 0; i < countries.length; i++) {
    var c = countries[i];
    document.write("<div class='box'>");
    document.write("<img src='flags/" + c.iso + ".png' alt='" + c.name + " flag' class='boxImg' />");
    document.write("<h3>" + c.name + " (" + c.iso + ")</h3>");
    document.write("<p><strong>Capital:</strong> " + c.capital + "</p>");
    document.write("<p><strong>Population:</strong> " + c.population.toLocaleString("en-US") + "</p>");
    document.write("<div style='clear:both;'></div>");
    document.write("</div>");
}
