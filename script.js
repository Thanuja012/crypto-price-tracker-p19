const container = document.getElementById("cryptoContainer");
const statusText = document.getElementById("status");
const searchCoin = document.getElementById("searchCoin");

let cryptoData = [];

// ✅ Correct CoinGecko API URL
const API =
  "https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=10&page=1&sparkline=false";

// Fetch Live Crypto Prices
async function fetchCrypto() {
  try {
    statusText.innerText = "Updating live prices...";

    const res = await fetch(API);
    cryptoData = await res.json();

    displayCrypto(cryptoData);

    statusText.innerText =
      "Live Updated ✔ (" + new Date().toLocaleTimeString() + ")";
  } catch (error) {
    statusText.innerText =
      "API Blocked (Run with Live Server)";
  }
}

// Display Coins
function displayCrypto(data) {
  container.innerHTML = "";

  data.forEach((coin) => {
    let changeClass =
      coin.price_change_percentage_24h >= 0 ? "green" : "red";

    container.innerHTML += `
      <div class="card">
        <div class="coin-top">
          <img src="${coin.image}" alt="">
          <h2>${coin.name}</h2>
        </div>

        <p class="price">$${coin.current_price}</p>

        <p class="${changeClass}">
          24h Change: ${coin.price_change_percentage_24h.toFixed(2)}%
        </p>

        <p>Market Cap: $${coin.market_cap.toLocaleString()}</p>
      </div>
    `;
  });
}

// Search Feature
searchCoin.addEventListener("input", () => {
  let value = searchCoin.value.toLowerCase();

  let filtered = cryptoData.filter((coin) =>
    coin.name.toLowerCase().includes(value)
  );

  displayCrypto(filtered);
});

// Auto Refresh Every 5 Seconds
setInterval(fetchCrypto, 5000);

// Load First Time
fetchCrypto();
