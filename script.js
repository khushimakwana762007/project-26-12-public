
// SHOW A SPECIFIC PAGE

function showPage(pageId) {
    document.querySelectorAll("section").forEach(page => {
        page.classList.remove("active");
    });

    const nextPage = document.getElementById(pageId);

    if (nextPage) {
        nextPage.classList.add("active");
        nextPage.scrollTop = 0;
    }
}
// OPEN GIFT
function openGift() {

    const gift = document.querySelector(".gift");
    const message = document.getElementById("giftMessage");
    const continueButton = document.getElementById("giftContinue");

    if (!gift || !message || !continueButton) {
        console.error("Gift elements are missing!");
        return;
    }

    if (gift.classList.contains("opened")) {
        return;
    }

    gift.classList.add("opened");

    setTimeout(() => {

        message.style.display = "block";
        continueButton.style.setProperty(
    "display",
    "block",
    "important"
);
    }, 500);

}
// SHOW SECRET LOCK

function showLock() {

    document.getElementById("secretForm")
        .style.display = "block";

}

// UNLOCK SECRET NOTE
function unlockNote() {

    const enteredDate =
        document.getElementById("birthday").value.trim();

    const correctDate = "26/12";

    const secretMessage =
        document.getElementById("secretMessage");

    const secretForm =
        document.getElementById("secretForm");

    const error =
        document.getElementById("error");

    if (enteredDate === correctDate) {

        error.innerText = "";
        secretForm.style.display = "none";

        secretMessage.style.display = "block";

        // Smoothly move to the revealed collection
        requestAnimationFrame(() => {

            secretMessage.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

        });

    } else {

        error.innerText =
            "Oops! Try your birthday again 💗";

    }

}
// REVEAL INDIVIDUAL SECRET MESSAGES

function revealSecret(messageId) {

    const secretPage = document.getElementById("secret");
    const selectedMessage = document.getElementById(messageId);

    if (!secretPage || !selectedMessage) return;

    document.querySelectorAll("#secret .secret-note").forEach(note => {
        note.style.display = "none";
    });

    selectedMessage.style.display = "block";

    secretPage.classList.add("has-open-note");
}


// CLOSE SECRET MESSAGE

function closeSecret(messageId) {

    const selectedMessage = document.getElementById(messageId);

    if (selectedMessage) {
        selectedMessage.style.display = "none";
    }

    const secretPage = document.getElementById("secret");

    if (secretPage) {
        secretPage.classList.remove("has-open-note");
    }

}

function startCakeCountdown() {
    const wishButton = document.getElementById("wishButton");
    const countdown = document.getElementById("countdown");
    const candle = document.getElementById("candle");
    const blowText = document.getElementById("blowText");

    wishButton.style.display = "none";
    countdown.style.display = "block";

    candle.classList.remove("lit", "blown");
    candle.style.pointerEvents = "auto";

    let count = 5;
    countdown.innerText = count;

    blowText.innerText = "Close your eyes and make a wish! 💗";

    window.cakeTimer = setInterval(() => {
        count--;

        if (count > 0) {
            countdown.innerText = count;
        } else {
            clearInterval(window.cakeTimer);

            countdown.innerText = "Make a Wish! ✨";
            blowText.innerText = "Now click the candle to blow it out!";

            candle.classList.add("lit");
        }
    }, 1000);
}

function blowCandle() {
    const candle = document.getElementById("candle");
    const blowText = document.getElementById("blowText");
    const countdown = document.getElementById("countdown");

    if (!candle.classList.contains("lit")) {
        return;
    }

    candle.classList.remove("lit");
    candle.classList.add("blown");

    blowText.innerText = "Your wish is on its way! 💗";
    countdown.innerText = "Wish made! ✨";

    candle.style.pointerEvents = "none";

    document.getElementById("cakeNextButton").style.display = "inline-block";
}
// Handle missing childhood photos

function prepareMemoryPlaceholders() {

    document.querySelectorAll(
    "#memories .photo img, #friendship .year-photos .photo img"
)
        .forEach(img => {

            function hideMissingPhoto() {
                if (img.naturalWidth === 0) {
                    const card = img.closest(".photo");

                    img.style.display = "none";

                    if (card) {
                        card.classList.add("photo-placeholder");
                    }
                }
            }

            img.addEventListener("error", hideMissingPhoto);

            if (img.complete && img.naturalWidth === 0) {
                hideMissingPhoto();
            }

        });
}

prepareMemoryPlaceholders();
window.addEventListener("load", prepareMemoryPlaceholders);
// K-POP PHOTO PLACEHOLDERS

function prepareKpopPlaceholders() {

    document.querySelectorAll("#kpop img").forEach(img => {

        if (img.dataset.placeholderListener) return;

        img.dataset.placeholderListener = "true";

        function showKpopPlaceholder() {

            if (img.naturalWidth !== 0) return;
            if (img.dataset.placeholderShown) return;

            img.dataset.placeholderShown = "true";

            img.style.display = "none";

            const placeholder = document.createElement("div");

            placeholder.className = "kpop-photo-placeholder";

            if (
                img.classList.contains("blackpink-group-photo") ||
                img.classList.contains("bts-group-photo")
            ) {
                placeholder.classList.add("kpop-group-placeholder");
            } else {
                placeholder.classList.add("kpop-gallery-placeholder");
            }

            placeholder.textContent = "PHOTO COMING SOON ♡";

            placeholder.setAttribute("role", "img");
            placeholder.setAttribute(
                "aria-label",
                img.alt || "Photo coming soon"
            );

            img.insertAdjacentElement("afterend", placeholder);
        }

        img.addEventListener("error", showKpopPlaceholder);

        if (img.complete && img.naturalWidth === 0) {
            showKpopPlaceholder();
        }

    });
}

prepareKpopPlaceholders();

window.addEventListener("load", prepareKpopPlaceholders);