let apiQuotes = [];

// Show New Quote
function newQuotes() {
    // Pick a random quote from apiQuotes array
    const quote = apiQuotes[Math.floor(Math.random() * apiQuotes.length)];
    console.log(quote);
}


// Get Quotes from API
async function getQuotes() {
    const apiUrl = 'https://type.fit/api/quotes';
    try {
        const response = await fetch(apiUrl);
        newQuotes()
    } catch (error) {
        // Catch Error Here
    }
}

// On Load
getQuotes();