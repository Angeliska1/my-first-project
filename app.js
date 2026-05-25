const searchInput = document.getElementById("searchInput")
const searchBtn = document.getElementById("searchBtn")
const result = document.getElementById("result")
const errorMsg = document.getElementById("errorMsg")
const loading = document.getElementById("loading")

async function searchCountry() {
  const countryName = searchInput.value.trim()

  // if input is empty, do nothing
  if (!countryName) return

  // hide previous results, show loading
  result.classList.add("hidden")
  errorMsg.classList.add("hidden")
  loading.classList.remove("hidden")

  try {
    const response = await fetch(`https://restcountries.com/v3.1/name/${countryName}`)

    // if country not found, API returns error status
    if (!response.ok) {
      throw new Error("Country not found. Check your spelling!")
    }

    const data = await response.json()
    const country = data[0]

    // fill in all the cards with real data
    document.getElementById("countryName").textContent = country.name.common
    document.getElementById("capital").textContent = country.capital[0]
    document.getElementById("population").textContent = country.population.toLocaleString()
    document.getElementById("region").textContent = country.region
    document.getElementById("currency").textContent = Object.values(country.currencies)[0].name
    document.getElementById("flag").src = country.flags.svg

    // hide loading, show result
    loading.classList.add("hidden")
    result.classList.remove("hidden")

  } catch (error) {
    loading.classList.add("hidden")
    errorMsg.textContent = error.message
    errorMsg.classList.remove("hidden")
  }
}

// search when button is clicked
searchBtn.addEventListener("click", searchCountry)

// search when Enter key is pressed
searchInput.addEventListener("keypress", function(e) {
  if (e.key === "Enter") searchCountry()
})