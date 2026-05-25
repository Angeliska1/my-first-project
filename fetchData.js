// async keyword means "this function does internet stuff"
// await keyword means "wait for this to finish before continuing"

async function getCountryInfo(countryName) {
  try {
    console.log(`Fetching data for ${countryName}...`)

    // fetch talks to the internet
    const response = await fetch(`https://restcountries.com/v3.1/name/${countryName}`)

    // .json() reads the response — also needs await
    const data = await response.json()

    // data is an array, we want the first result
    const country = data[0]

    console.log("Country name:", country.name.common)
    console.log("Capital:", country.capital[0])
    console.log("Population:", country.population.toLocaleString())
    console.log("Region:", country.region)
    console.log("Currency:", Object.values(country.currencies)[0].name)

  } catch (error) {
    // if anything goes wrong, catch it here
    console.log("Something went wrong:", error.message)
  }
}

// call the function
getCountryInfo("Nigeria")


async function compareTwoCountries(country1, country2) {
  try {
    // fetch both countries at the same time -- powerful!
    const [response1, response2] = await Promise.all([
      fetch(`https://restcountries.com/v3.1/name/${country1}`),
      fetch(`https://restcountries.com/v3.1/name/${country2}`)
    ])

    const data1 = await response1.json()
    const data2 = await response2.json()

    const c1 = data1[0]
    const c2 = data2[0]

    console.log("\n--- COUNTRY COMPARISON ---")
    console.log(`${c1.name.common} vs ${c2.name.common}`)
    console.log(`Population: ${c1.population.toLocaleString()} vs ${c2.population.toLocaleString()}`)
    console.log(`Region: ${c1.region} vs ${c2.region}`)
    console.log(`Currency: ${Object.values(c1.currencies)[0].name} vs ${Object.values(c2.currencies)[0].name}`)
    
    // YOUR CHALLENGE: add one more comparison line
    // compare their capitals using c1.capital[0] and c2.capital[0]
    console.log(`Capital:  ${c1.capital[0]} vs ${c2.capital[0]}`)

  } catch (error) {
    console.log("Error:", error.message)
  }
}

compareTwoCountries("Nigeria", "Ghana")
