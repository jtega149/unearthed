
const renderGifts = async () => {
    const response = await fetch('/gifts');
    const data = await response.json();

    const mainContent = document.getElementById('main-content')

    if (data) {
        data.map(gift => {
            const card = document.createElement('div')
            card.classList.add("card")

            const topContainer = document.createElement('div')
            topContainer.classList.add("top-container")

            const bottomContainer = document.createElement('div')
            bottomContainer.classList.add("bottom-container")

            topContainer.style.backgroundImage = `url(${gift.image})`;

            const giftName = document.createElement('h3')
            giftName.textContent = gift.name
            bottomContainer.appendChild(giftName)

            const giftPrice = document.createElement('p')
            giftPrice.textContent = `Price: $${gift.pricePoint}`
            bottomContainer.appendChild(giftPrice)

            const giftAudience = document.createElement('p')
            giftAudience.textContent = `Great for: ${gift.audience}`
            bottomContainer.appendChild(giftAudience)

            const readMore = document.createElement('a')
            readMore.textContent = 'Read More >'
            readMore.href = `/gifts/${gift.id}`
            readMore.setAttribute('role', 'button')
            bottomContainer.appendChild(readMore)

            card.appendChild(topContainer)
            card.appendChild(bottomContainer)
            
            mainContent.appendChild(card)
        })
    } else {
        const notAvailable = document.createElement('h2')
        notAvailable.textContent = 'No Gifts Available 😞'
        mainContent.appendChild(notAvailable)
    }
}

let requestedUrl = window.location.href.split('/').pop()
if (requestedUrl) {
    window.location.href = '../404.html'
    console.log('requestedUrl: ', requestedUrl)
}
else {
    renderGifts()
}