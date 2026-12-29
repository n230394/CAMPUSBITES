
/* =========================================
   CAMPUS BITES - COMPLETE JAVASCRIPT
   ========================================= */

document.addEventListener("DOMContentLoaded", function () {

    // ======================================
    // 1. VARIABLES AND SCOPE PLAYGROUND
    // ======================================

    const variableExamples = {
        var: {
            title: "var — Function Scoped",
            code: 'var food = "Veg Biryani";\nconsole.log(food);',
            output: "Veg Biryani",
            explanation: "var declares a function-scoped variable. It can be redeclared."
        },
        let: {
            title: "let — Block Scoped",
            code: 'let price = 129;\nprice = 149;\nconsole.log(price);',
            output: "149",
            explanation: "let allows reassignment but cannot be redeclared in the same scope."
        },
        const: {
            title: "const — Block Scoped",
            code: 'const canteen = "Campus Bites";\nconsole.log(canteen);',
            output: "Campus Bites",
            explanation: "const declares a block-scoped variable that cannot be reassigned."
        },
        global: {
            title: "Global Scope",
            code: 'let canteen = "Campus Bites";\nfunction showCanteen() {\n  console.log(canteen);\n}\nshowCanteen();',
            output: "Campus Bites",
            explanation: "A global variable can be accessed from different functions."
        },
        function: {
            title: "Function Scope",
            code: 'function orderFood() {\n  let food = "Veg Burger";\n  console.log(food);\n}\norderFood();',
            output: "Veg Burger",
            explanation: "A variable declared inside a function is available within that function."
        },
        block: {
            title: "Block Scope",
            code: 'if (true) {\n  let price = 99;\n  console.log(price);\n}',
            output: "99",
            explanation: "Variables declared with let and const inside a block stay within that block."
        },
        lexical: {
            title: "Lexical Scope",
            code: 'function canteen() {\n  let food = "Pizza";\n  function order() {\n    console.log(food);\n  }\n  order();\n}\ncanteen();',
            output: "Pizza",
            explanation: "An inner function can access variables from its outer function."
        }
    };

    let selectedVariable = "var";

    function showVariable(type) {
        selectedVariable = type;

        const example = variableExamples[type];

        document.getElementById("variable-title").textContent = example.title;
        document.getElementById("variable-code").textContent = example.code;
        document.getElementById("variable-output").textContent = example.output;
        document.getElementById("variable-explanation").textContent = example.explanation;

        document.querySelectorAll(".choice-btn").forEach(button => {
            button.classList.remove("active");
        });

        const selectedButton = document.querySelector(
            `[data-variable="${type}"], [data-scope="${type}"]`
        );

        if (selectedButton) {
            selectedButton.classList.add("active");
        }
    }

    document.querySelectorAll("[data-variable]").forEach(button => {
        button.addEventListener("click", function () {
            showVariable(this.dataset.variable);
        });
    });

    document.querySelectorAll("[data-scope]").forEach(button => {
        button.addEventListener("click", function () {
            showVariable(this.dataset.scope);
        });
    });

    document.getElementById("run-variable").addEventListener("click", function () {
        const example = variableExamples[selectedVariable];
        document.getElementById("variable-output").textContent =
            "Output: " + example.output;
        console.log("Variable example:", example.output);
    });


    // ======================================
    // 2. JAVASCRIPT FUNCTIONS PLAYGROUND
    // ======================================

    const functionExamples = {
        declaration: {
            title: "Function Declaration",
            code: 'function calculateBill(price) {\n  return price + 20;\n}\nconsole.log(calculateBill(129));',
            output: "149",
            explanation: "A named function declaration can be called by its name."
        },
        expression: {
            title: "Function Expression",
            code: 'const totalPrice = function(price) {\n  return price + 30;\n};\nconsole.log(totalPrice(129));',
            output: "159",
            explanation: "A function expression stores a function inside a variable."
        },
        arrow: {
            title: "Arrow Function",
            code: 'const studentDiscount = price => price * 0.10;\nconsole.log(studentDiscount(200));',
            output: "20",
            explanation: "Arrow functions provide a shorter way to write functions."
        },
        anonymous: {
            title: "Anonymous Function",
            code: 'setTimeout(function() {\n  console.log("Your food is ready!");\n}, 500);',
            output: "Your food is ready!",
            explanation: "An anonymous function has no name and can be passed as a callback."
        },
        iife: {
            title: "IIFE",
            code: '(function() {\n  console.log("Welcome to Campus Bites!");\n})();',
            output: "Welcome to Campus Bites!",
            explanation: "An IIFE runs immediately after it is defined."
        }
    };

    let selectedFunction = "declaration";

    function showFunction(type) {
        selectedFunction = type;

        const example = functionExamples[type];

        document.getElementById("function-title").textContent = example.title;
        document.getElementById("function-code").textContent = example.code;
        document.getElementById("function-output").textContent = example.output;
        document.getElementById("function-explanation").textContent = example.explanation;

        document.querySelectorAll(".function-choice").forEach(button => {
            button.classList.toggle("active", button.dataset.function === type);
        });
    }

    document.querySelectorAll(".function-choice").forEach(button => {
        button.addEventListener("click", function () {
            showFunction(this.dataset.function);
        });
    });

    document.getElementById("run-function").addEventListener("click", function () {
        const example = functionExamples[selectedFunction];

        if (selectedFunction === "anonymous") {
            document.getElementById("function-output").textContent = "Waiting...";
            setTimeout(function () {
                document.getElementById("function-output").textContent = example.output;
                console.log(example.output);
            }, 500);
        } else {
            document.getElementById("function-output").textContent = example.output;
            console.log("Function example:", example.output);
        }
    });


    // ======================================
    // 3. CART VARIABLES
    // ======================================

    let cart = [];
    let studentDiscountApplied = false;

    const cartItems = document.getElementById("cart-items");
    const cartCount = document.getElementById("cart-count");

    // ======================================
    // 4. CART FUNCTIONS
    // ======================================

    function addToCart(name, price) {

        const existingItem = cart.find(item => item.name === name);

        if (existingItem) {
            existingItem.quantity++;
        } else {
            cart.push({
                name: name,
                price: Number(price),
                quantity: 1
            });
        }

        renderCart();
    }

    function changeQuantity(name, amount) {

        const item = cart.find(food => food.name === name);

        if (!item) return;

        item.quantity += amount;

        if (item.quantity <= 0) {
            cart = cart.filter(food => food.name !== name);
        }

        renderCart();
    }

    function removeItem(name) {
        cart = cart.filter(food => food.name !== name);
        renderCart();
    }

    function calculateSubtotal() {
        return cart.reduce(
            (total, item) => total + item.price * item.quantity,
            0
        );
    }

    // Arrow function for student discount
    const calculateDiscount = subtotal =>
        studentDiscountApplied ? subtotal * 0.10 : 0;

    function calculateGrandTotal() {
        const subtotal = calculateSubtotal();
        const gst = subtotal * 0.05;
        const discount = calculateDiscount(subtotal);

        return {
            subtotal: subtotal,
            gst: gst,
            discount: discount,
            total: subtotal + gst - discount
        };
    }

    function renderCart() {

        cartItems.innerHTML = "";

        if (cart.length === 0) {

            cartItems.innerHTML =
                '<p class="empty-cart">Your cart is empty. Add something delicious!</p>';

        } else {

            cart.forEach(item => {

                const row = document.createElement("div");
                row.className = "cart-item";

                const details = document.createElement("div");

                const heading = document.createElement("h4");
                heading.textContent = item.name;

                const description = document.createElement("small");
                description.textContent =
                    `₹${item.price} × ${item.quantity} = ₹${item.price * item.quantity}`;

                details.append(heading, description);

                const controls = document.createElement("div");
                controls.className = "quantity-controls";

                const decrease = document.createElement("button");
                decrease.textContent = "−";
                decrease.dataset.action = "decrease";
                decrease.dataset.name = item.name;
                decrease.setAttribute("aria-label", "Decrease quantity");

                const quantity = document.createElement("strong");
                quantity.textContent = item.quantity;

                const increase = document.createElement("button");
                increase.textContent = "+";
                increase.dataset.action = "increase";
                increase.dataset.name = item.name;
                increase.setAttribute("aria-label", "Increase quantity");

                const remove = document.createElement("button");
                remove.textContent = "×";
                remove.className = "remove-item";
                remove.dataset.action = "remove";
                remove.dataset.name = item.name;
                remove.setAttribute("aria-label", "Remove item");

                controls.append(decrease, quantity, increase, remove);
                row.append(details, controls);
                cartItems.appendChild(row);
            });
        }

        const bill = calculateGrandTotal();

        document.getElementById("subtotal").textContent =
            "₹" + bill.subtotal.toFixed(2);

        document.getElementById("gst").textContent =
            "₹" + bill.gst.toFixed(2);

        document.getElementById("discount").textContent =
            "-₹" + bill.discount.toFixed(2);

        document.getElementById("grand-total").textContent =
            "₹" + bill.total.toFixed(2);

        const totalQuantity = cart.reduce(
            (total, item) => total + item.quantity, 0
        );

        cartCount.textContent =
            totalQuantity + (totalQuantity === 1 ? " item" : " items");

        document.dispatchEvent(new CustomEvent("cartUpdated", {
            detail: {
                quantity: totalQuantity,
                total: bill.total
            }
        }));
    }


    // ======================================
    // 5. ADD FOOD BUTTON EVENTS
    // ======================================

    document.addEventListener("click", function (event) {

        const button = event.target.closest(".add-btn");

        if (!button) return;

        addToCart(button.dataset.name, button.dataset.price);

        const originalText = button.textContent;
        button.textContent = "Added ✓";

        setTimeout(function () {
            button.textContent = originalText;
        }, 900);
    });


    // ======================================
    // 6. CART QUANTITY AND REMOVE EVENTS
    // ======================================

    cartItems.addEventListener("click", function (event) {

        const button = event.target.closest("button");

        if (!button) return;

        const name = button.dataset.name;
        const action = button.dataset.action;

        if (action === "increase") changeQuantity(name, 1);
        if (action === "decrease") changeQuantity(name, -1);
        if (action === "remove") removeItem(name);
    });


    // ======================================
    // 7. JAVASCRIPT EVENTS
    // ======================================

    const eventOutput = document.getElementById("event-output");

    document.getElementById("event-click").addEventListener("click", function () {
        eventOutput.textContent = "Click Event: You clicked the button!";
    });

    document.getElementById("event-double").addEventListener("dblclick", function () {
        eventOutput.textContent = "Double Click Event: You clicked twice!";
    });

    const eventNameInput = document.getElementById("event-name");

    eventNameInput.addEventListener("input", function () {
        document.getElementById("typing-output").textContent =
            "You are typing: " + eventNameInput.value;
    });

    eventNameInput.addEventListener("focus", function () {
        eventNameInput.style.outline = "2px solid #C6E56B";
    });

    eventNameInput.addEventListener("blur", function () {
        eventNameInput.style.outline = "none";
    });

    document.querySelectorAll(".event-card").forEach(card => {

        card.addEventListener("mouseover", function () {
            this.style.background = "#EAF2D6";
        });

        card.addEventListener("mouseout", function () {
            this.style.background = "white";
        });

        card.addEventListener("dblclick", function () {
            eventOutput.textContent = "You double-clicked a food card!";
        });
    });


    // ======================================
    // 8. EVENT TRIGGER: click()
    // ======================================

    document.getElementById("auto-click").addEventListener("click", function () {

        const firstFoodButton = document.querySelector("#events .add-btn");

        firstFoodButton.click();

        document.getElementById("trigger-output").textContent =
            "click(): JavaScript automatically clicked the Veg Biryani button!";
    });


    // ======================================
    // 9. EVENT TRIGGER: dispatchEvent()
    // ======================================

    document.getElementById("dispatch-btn").addEventListener("click", function () {

        const updateEvent = new Event("refreshCart");

        document.dispatchEvent(updateEvent);
    });

    document.addEventListener("refreshCart", function () {

        renderCart();

        document.getElementById("trigger-output").textContent =
            "dispatchEvent(): The cart refresh event was triggered!";
    });


    // ======================================
    // 10. EVENT TRIGGER: CustomEvent()
    // ======================================

    document.getElementById("custom-btn").addEventListener("click", function () {

        const specialOrder = new CustomEvent("specialFoodOrder", {
            detail: {
                name: "Campus Special Combo",
                price: 199
            }
        });

        document.dispatchEvent(specialOrder);
    });

    document.addEventListener("specialFoodOrder", function (event) {

        addToCart(event.detail.name, event.detail.price);

        document.getElementById("trigger-output").textContent =
            event.detail.name + " was added through CustomEvent()!";
    });


    // ======================================
    // 11. POPUP: ALERT()
    // ======================================

    document.getElementById("alert-btn").addEventListener("click", function () {

        alert("Welcome to Campus Bites! Enjoy your food.");

        document.getElementById("popup-output").textContent =
            "alert(): Displayed a welcome message.";
    });


    // ======================================
    // 12. POPUP: CONFIRM()
    // ======================================

    document.getElementById("confirm-btn").addEventListener("click", function () {

        const answer = confirm("Would you like to explore our food menu?");

        if (answer) {

            document.getElementById("popup-output").textContent =
                "confirm(): You selected OK.";

            document.getElementById("menu").scrollIntoView({
                behavior: "smooth"
            });

        } else {

            document.getElementById("popup-output").textContent =
                "confirm(): You selected Cancel.";
        }
    });


    // ======================================
    // 13. POPUP: PROMPT()
    // ======================================

    document.getElementById("prompt-btn").addEventListener("click", function () {

        const customerName = prompt("Please enter your name:");

        if (customerName !== null && customerName.trim() !== "") {

            document.getElementById("popup-output").textContent =
                "Welcome to Campus Bites, " + customerName.trim() + "!";

        } else {

            document.getElementById("popup-output").textContent =
                "You cancelled or did not enter a name.";
        }
    });


    // ======================================
    // 14. FOOD MENU SEARCH AND FILTER
    // ======================================

    const searchInput = document.getElementById("food-search");
    const filterButtons = document.querySelectorAll(".filter-btn");
    const menuCards = document.querySelectorAll(".menu-card");

    let selectedCategory = "all";

    function filterMenu() {

        const searchValue = searchInput.value.toLowerCase();

        menuCards.forEach(card => {

            const foodName = card.dataset.name.toLowerCase();

            const matchesSearch = foodName.includes(searchValue);

            const matchesCategory =
                selectedCategory === "all" ||
                card.dataset.category === selectedCategory;

            card.style.display =
                matchesSearch && matchesCategory ? "block" : "none";
        });
    }

    searchInput.addEventListener("input", filterMenu);

    filterButtons.forEach(button => {

        button.addEventListener("click", function () {

            filterButtons.forEach(btn => btn.classList.remove("active"));

            this.classList.add("active");

            selectedCategory = this.dataset.filter;

            filterMenu();
        });
    });


    // ======================================
    // 15. STUDENT DISCOUNT
    // ======================================

    document.getElementById("discount-btn").addEventListener("click", function () {

        const message = document.getElementById("checkout-message");

        if (cart.length === 0) {
            message.textContent = "Add food items before applying a discount.";
            return;
        }

        if (studentDiscountApplied) {
            message.textContent = "Student discount is already applied.";
            return;
        }

        studentDiscountApplied = true;

        renderCart();

        message.textContent = "Congratulations! 10% student discount applied.";

        this.textContent = "Discount Applied ✓";
        this.disabled = true;
    });


    // ======================================
    // 16. CHECKOUT
    // ======================================

    document.getElementById("checkout-btn").addEventListener("click", function () {

        const message = document.getElementById("checkout-message");

        if (cart.length === 0) {
            message.textContent = "Your cart is empty! Please add food first.";
            return;
        }

        const confirmOrder = confirm("Are you sure you want to place your order?");

        if (!confirmOrder) {
            message.textContent = "Your order was not placed.";
            return;
        }

        const customerName = prompt("Enter your name to complete the order:");

        if (customerName === null || customerName.trim() === "") {
            message.textContent = "Checkout cancelled. Please enter your name.";
            return;
        }

        const bill = calculateGrandTotal();

        const orderSummary = cart.map(item =>
            `${item.name} × ${item.quantity}`
        ).join(", ");

        document.getElementById("success-message").textContent =
            "Thank you, " + customerName.trim() +
            "! Your order (" + orderSummary +
            ") has been placed. Your total bill is ₹" +
            bill.total.toFixed(2) + ".";

        document.getElementById("order-success").hidden = false;

        message.textContent = "Your order has been confirmed!";

        document.getElementById("order-success").scrollIntoView({
            behavior: "smooth"
        });

        console.log("Order placed:", {
            customer: customerName.trim(),
            items: cart,
            bill: bill
        });
    });


    // ======================================
    // 17. NEW ORDER
    // ======================================

    document.getElementById("new-order-btn").addEventListener("click", function () {

        cart = [];
        studentDiscountApplied = false;

        renderCart();

        document.getElementById("order-success").hidden = true;

        document.getElementById("checkout-message").textContent =
            "Start choosing your favourite food!";

        const discountButton = document.getElementById("discount-btn");

        discountButton.textContent = "Apply Student Discount";
        discountButton.disabled = false;

        document.getElementById("menu").scrollIntoView({
            behavior: "smooth"
        });
    });


    // ======================================
    // 18. CUSTOM CART UPDATE EVENT
    // ======================================

    document.addEventListener("cartUpdated", function (event) {

        console.log("Cart Updated:", event.detail);
    });


    // ======================================
    // 19. INITIAL PAGE SETUP
    // ======================================

    showVariable("var");
    showFunction("declaration");
    renderCart();

    console.log("Campus Bites Website Loaded Successfully!");

});




const typingElement = document.getElementById("typing-text");

if (typingElement) {

    const words = [
        "Good Mood.",
        "Great Taste.",
        "Happy Moments."
    ];

    let wordIndex = 0;
    let charIndex = words[0].length;
    let deleting = false;

    function typeText() {

        const currentWord = words[wordIndex];

        if (deleting) {
            charIndex--;
        } else {
            charIndex++;
        }

        typingElement.textContent =
            currentWord.slice(0, charIndex);

        let speed = deleting ? 55 : 95;

        if (!deleting && charIndex === currentWord.length) {
            deleting = true;
            speed = 1300;
        }

        else if (deleting && charIndex === 0) {
            deleting = false;
            wordIndex = (wordIndex + 1) % words.length;
            speed = 350;
        }

        setTimeout(typeText, speed);
    }

    setTimeout(typeText, 900);
}



if (window.VanillaTilt) {

    VanillaTilt.init(
        document.querySelectorAll(".menu-card"),
        {
            max: 10,
            speed: 450,
            scale: 1.03,
            glare: true,
            "max-glare": 0.18,
            gyroscope: false
        }
    );

}



if (window.particlesJS &&
    document.getElementById("particles-js")) {

    particlesJS("particles-js", {

        particles: {

            number: {
                value: 45,
                density: {
                    enable: true,
                    value_area: 900
                }
            },

            color: {
                value: "#C6E56B"
            },

            shape: {
                type: "circle"
            },

            opacity: {
                value: 0.45,
                random: true
            },

            size: {
                value: 3,
                random: true
            },

            line_linked: {
                enable: true,
                distance: 140,
                color: "#F7F6F0",
                opacity: 0.22,
                width: 1
            },

            move: {
                enable: true,
                speed: 1.5,
                direction: "none",
                random: false,
                straight: false,
                out_mode: "out"
            }
        },

        interactivity: {

            detect_on: "canvas",

            events: {
                onhover: {
                    enable: true,
                    mode: "grab"
                },

                onclick: {
                    enable: true,
                    mode: "push"
                },

                resize: true
            },

            modes: {
                grab: {
                    distance: 130,
                    line_linked: {
                        opacity: 0.45
                    }
                },

                push: {
                    particles_nb: 3
                }
            }
        },

        retina_detect: true

    });

}








document.addEventListener("DOMContentLoaded", function () {

    // 1. Variables and Scope

    // 2. Functions

    // 3. Cart functionality

    // 4. Events

    // 5. Food Menu

    // 6. Checkout

    // Keep all your existing code above.

    // 7. Typewriter effect
    // Paste typewriter code here.

    // 8. VanillaTilt
    // Paste VanillaTilt code here.

    // 9. Particles.js
    // Paste particles code here.

    // 10. GSAP
    // Paste GSAP code here.

});

let element=document.getElementById('typing');
let text=element.textContent;
let index=0;
element.textContent="";
function typeWriter(){
    if(index<text.length){
        document.getElementById('typing').innerHTML +=text.charAt(index);
        index++;
        setTimeout(typeWriter,100);
    }


}
typeWriter();
