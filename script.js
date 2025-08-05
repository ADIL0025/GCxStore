// --- Global Functions (accessible from HTML onclick) ---
feather.replace();

// Mobile Menu Toggle
const mobileMenuButton = document.getElementById('mobile-menu-button');
const mobileMenu = document.getElementById('mobile-menu');
if(mobileMenuButton){
    mobileMenuButton.addEventListener('click', () => {
        mobileMenu.classList.toggle('hidden');
    });
}

// Modal Handling
function openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.remove('hidden');
        modal.classList.add('flex');
        feather.replace(); // This ensures icons in modals are rendered
    }
}

function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.add('hidden');
        modal.classList.remove('flex');
    }
}

// Close modal with Escape key
document.addEventListener('keydown', function (event) {
    if (event.key === "Escape") {
        closeModal('confirmationModal');
        closeModal('paymentInstructionModal');
    }
});

// Purchase Confirmation Modal Logic
let currentProductPrice = 0;
const quantityInput = document.getElementById('quantity-input');
const productNameEl = document.getElementById('modal-product-name');
const totalPriceEl = document.getElementById('modal-total-price');

function openConfirmationModal(productName, price) {
    currentProductPrice = price;
    productNameEl.textContent = productName;
    quantityInput.value = 1;
    updateTotalPrice();
    openModal('confirmationModal');
}

function updateQuantity(amount) {
    let currentQuantity = parseInt(quantityInput.value);
    currentQuantity += amount;
    if (currentQuantity < 1) {
        currentQuantity = 1;
    }
    quantityInput.value = currentQuantity;
    updateTotalPrice();
}

function updateTotalPrice() {
    const quantity = parseInt(quantityInput.value);
    const total = quantity * currentProductPrice;
    totalPriceEl.textContent = `₹${total}`;
}

if(quantityInput){
    quantityInput.addEventListener('change', updateTotalPrice);
}

function handleProceedToTelegram() {
    const productName = productNameEl.textContent;
    const quantity = quantityInput.value;
    const totalPrice = totalPriceEl.textContent;
    
    const message = `Hello! I would like to purchase ${quantity}x ${productName}. Total amount: ${totalPrice}.`;
    const encodedMessage = encodeURIComponent(message);
    const telegramUrl = `https://t.me/GUPPI1233?text=${encodedMessage}`;

    window.open(telegramUrl, '_blank');
    closeModal('confirmationModal');
    openModal('paymentInstructionModal');
}


// --- MODIFIED: Typewriter Effect for looping animation ---
document.addEventListener('DOMContentLoaded', () => {
    // The element where the text will be typed
    const typingElement = document.getElementById('hero-text-animated');
    // Don't run if the element doesn't exist
    if (!typingElement) return;

    // The text to animate
    const textToType = "Your <span class=\"gradient-text\">Valorant</span> Experience";
    
    // Animation settings
    const typingSpeed = 100; // Time in ms between each character
    const erasingSpeed = 50; // Time in ms between each character erased
    const delayAfterTyping = 2000; // Time in ms to wait before erasing
    const delayAfterErasing = 500; // Time in ms to wait before re-typing

    // This function will run in a continuous loop
    function typeAndEraseLoop() {
        
        // --- Typing Part of the loop ---
        function type() {
            // Create a temporary element to safely parse the HTML string.
            // This allows us to handle both text and HTML tags correctly.
            const tempDiv = document.createElement('div');
            tempDiv.innerHTML = textToType;
            const nodes = Array.from(tempDiv.childNodes);
            typingElement.innerHTML = ''; // Clear the element before typing

            let nodeIndex = 0;
            let textIndex = 0;

            function typeCharacter() {
                // Check if we've finished typing all nodes
                if (nodeIndex >= nodes.length) {
                    // Typing is complete, wait a moment then start erasing
                    setTimeout(erase, delayAfterTyping);
                    return;
                }

                const currentNode = nodes[nodeIndex];

                // If the current node is just text, type it out character by character
                if (currentNode.nodeType === Node.TEXT_NODE) {
                    if (textIndex < currentNode.textContent.length) {
                        typingElement.innerHTML += currentNode.textContent[textIndex];
                        textIndex++;
                        setTimeout(typeCharacter, typingSpeed);
                    } else {
                        // Finished with this text node, move to the next node
                        nodeIndex++;
                        textIndex = 0;
                        setTimeout(typeCharacter, 50); // A short delay between nodes
                    }
                } 
                // If the current node is an HTML element (our <span>), append it all at once
                else if (currentNode.nodeType === Node.ELEMENT_NODE) {
                    typingElement.appendChild(currentNode.cloneNode(true));
                    nodeIndex++;
                    setTimeout(typeCharacter, 50); // A short delay between nodes
                }
            }
            typeCharacter(); // Start the character-by-character typing
        }

        // --- Erasing Part of the loop ---
        function erase() {
            let currentText = typingElement.textContent;
            if (currentText.length > 0) {
                // Remove the last character from the text content
                typingElement.textContent = currentText.slice(0, -1);
                setTimeout(erase, erasingSpeed);
            } else {
                // Erasing is complete, wait then start the loop again
                setTimeout(typeAndEraseLoop, delayAfterErasing);
            }
        }

        type(); // Start the typing part of the loop
    }

    // Start the infinite loop
    typeAndEraseLoop();
});
