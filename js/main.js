const authForm = document.getElementById('authForm');

const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');

const nameError = document.getElementById('nameError');
const emailError = document.getElementById('emailError');
const passwordError = document.getElementById('passwordError');

const authSection = document.getElementById('authSection');
const quoteSection = document.getElementById('quoteSection');

const formMessage = document.getElementById('formMessage');

let isSignIn = false;
let account = null;
let lastQuoteIndex = -1;

// quotes

const quotes = [{
        text: "It always seems impossible until it's done.",
        author: "Nelson Mandela"
    },
    {
        text: "The secret of getting ahead is getting started.",
        author: "Mark Twain"
    },
    {
        text: "Believe you can and you're halfway there.",
        author: "Theodore Roosevelt"
    },
    {
        text: "Nothing will work unless you do.",
        author: "Maya Angelou"
    },
    {
        text: "A journey of a thousand miles begins with a single step.",
        author: "Lao Tzu"
    },
    {
        text: "Act as if what you do makes a difference. It does.",
        author: "William James"
    },
    {
        text: "Well done is better than well said.",
        author: "Benjamin Franklin"
    },
    {
        text: "The future depends on what you do today.",
        author: "Mahatma Gandhi"
    },
    {
        text: "Turn your wounds into wisdom.",
        author: "Oprah Winfrey"
    },
    {
        text: "Everything you've ever wanted is on the other side of fear.",
        author: "George Addair"
    },
    {
        text: "Dream big and dare to fail.",
        author: "Norman Vaughan"
    },
    {
        text: "Do what you can, with what you have, where you are.",
        author: "Theodore Roosevelt"
    },
    {
        text: "Happiness depends upon ourselves.",
        author: "Aristotle"
    },
    {
        text: "Keep your face always toward the sunshine.",
        author: "Walt Whitman"
    },
    {
        text: "The best way out is always through.",
        author: "Robert Frost"
    },
    {
        text: "You are never too old to set another goal.",
        author: "C. S. Lewis"
    },
    {
        text: "Simplicity is the ultimate sophistication.",
        author: "Leonardo da Vinci"
    },
    {
        text: "If you can dream it, you can do it.",
        author: "Walt Disney"
    },
    {
        text: "Small deeds done are better than great deeds planned.",
        author: "Peter Marshall"
    },
    {
        text: "Great things are done by a series of small things brought together.",
        author: "Vincent van Gogh"
    }
];

// form validation

function showError(input, errorElement, message) {
    input.classList.add('invalid');
    input.classList.remove('valid');
    errorElement.textContent = message;
}

function clearError(input, errorElement) {
    input.classList.remove('invalid');
    input.classList.remove('valid');
    errorElement.textContent = '';
}

function checkName() {
    const name = nameInput.value.trim();
    const namePattern = /^[a-zA-Z\u0600-\u06FF\s.'-]+$/;

    if (name === '') {
        showError(nameInput, nameError, 'Please enter your name.');
        return false;
    }

    if (name.length < 2 || !namePattern.test(name)) {
        showError(nameInput, nameError, 'Please enter a valid name.');
        return false;
    }

    clearError(nameInput, nameError);
    nameInput.classList.add('valid');

    return true;
}

function checkEmail() {
    const email = emailInput.value.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/;

    if (email === '') {
        showError(emailInput, emailError, 'Please enter your email.');
        return false;
    }

    if (!emailPattern.test(email)) {
        showError(emailInput, emailError, 'Please enter a valid email address.');
        return false;
    }

    clearError(emailInput, emailError);
    emailInput.classList.add('valid');

    return true;
}

function checkPassword() {
    const password = passwordInput.value;

    if (password === '') {
        showError(passwordInput, passwordError, 'Please enter your password.');
        return false;
    }

    if (password.length < 8) {
        showError(passwordInput, passwordError, 'Password must be at least 8 characters.');
        return false;
    }

    clearError(passwordInput, passwordError);
    passwordInput.classList.add('valid');

    return true;
}

// clear errors

function clearAllErrors() {
    clearError(nameInput, nameError);
    clearError(emailInput, emailError);
    clearError(passwordInput, passwordError);

    formMessage.textContent = '';
    formMessage.className = 'form-message';
}

// switch between forms

function changeForm() {
    isSignIn = !isSignIn;

    authForm.reset();
    clearAllErrors();

    passwordInput.type = 'password';
    document.getElementById('togglePassword').textContent = 'Show';

    if (isSignIn) {
        document.getElementById('formSubtitle').textContent = 'SIGN IN';

        document.getElementById('formTitle').textContent =
            'Welcome back';

        document.getElementById('formDescription').textContent =
            'Enter your details to sign in.';

        document.getElementById('nameGroup').hidden = true;

        document.getElementById('submitText').textContent = 'Sign in';

        document.getElementById('switchMessage').textContent =
            "Don't have an account?";

        document.getElementById('switchForm').textContent = 'Sign up';

    } else {
        document.getElementById('formSubtitle').textContent = 'SIGN UP';

        document.getElementById('formTitle').textContent =
            'Create an account';

        document.getElementById('formDescription').textContent =
            'Enter your details to get started.';

        document.getElementById('nameGroup').hidden = false;

        document.getElementById('submitText').textContent =
            'Create account';

        document.getElementById('switchMessage').textContent =
            'Already have an account?';

        document.getElementById('switchForm').textContent = 'Sign in';
    }
}

document.getElementById('switchForm').addEventListener('click', changeForm);

// show and hide password

document.getElementById('togglePassword').addEventListener('click', function() {
    if (passwordInput.type === 'password') {
        passwordInput.type = 'text';
        this.textContent = 'Hide';
    } else {
        passwordInput.type = 'password';
        this.textContent = 'Show';
    }
});

// validate while typing

nameInput.addEventListener('input', function() {
    if (!isSignIn) {
        checkName();
    }
});

emailInput.addEventListener('input', checkEmail);
passwordInput.addEventListener('input', checkPassword);

// submit form

authForm.addEventListener('submit', function(event) {
    event.preventDefault();

    const emailIsValid = checkEmail();
    const passwordIsValid = checkPassword();

    let nameIsValid = true;

    if (!isSignIn) {
        nameIsValid = checkName();
    }

    if (!nameIsValid || !emailIsValid || !passwordIsValid) {
        formMessage.textContent = 'Please check your information.';
        formMessage.className = 'form-message error-message';
        return;
    }

    const email = emailInput.value.trim().toLowerCase();
    const password = passwordInput.value;

    if (isSignIn) {

        if (account === null) {
            formMessage.textContent = 'No account found. Please sign up first.';
            formMessage.className = 'form-message error-message';
            return;
        }

        if (account.email !== email || account.password !== password) {
            formMessage.textContent = 'Email or password is incorrect.';
            formMessage.className = 'form-message error-message';
            return;
        }

        openQuotes(account.name, 'You are signed in successfully.');

    } else {

        account = {
            name: nameInput.value.trim(),
            email: email,
            password: password
        };

        openQuotes(account.name, 'Your account has been created successfully.');
    }
});

// open quote generator

function openQuotes(name, message) {
    document.getElementById('userName').textContent = name;

    authSection.hidden = true;
    quoteSection.hidden = false;

    generateQuote();

    document.getElementById('quoteStatus').textContent = message;
}

// generate random quote

function generateQuote() {
    let randomIndex;

    do {
        randomIndex = Math.floor(Math.random() * quotes.length);
    } while (randomIndex === lastQuoteIndex);

    lastQuoteIndex = randomIndex;

    document.getElementById('quoteText').textContent =
        quotes[randomIndex].text;

    document.getElementById('quoteAuthor').textContent =
        '— ' + quotes[randomIndex].author;

    document.getElementById('quoteStatus').textContent =
        'Here is another quote for you.';
}

// new quote button

document.getElementById('newQuote').addEventListener('click', generateQuote);

// copy quote

document.getElementById('copyQuote').addEventListener('click', async function() {
    const quote = document.getElementById('quoteText').textContent;
    const author = document.getElementById('quoteAuthor').textContent;

    const fullQuote = '"' + quote + '" ' + author;

    try {
        await navigator.clipboard.writeText(fullQuote);

        document.getElementById('quoteStatus').textContent =
            'Quote copied successfully.';

    } catch (error) {
        document.getElementById('quoteStatus').textContent =
            'Could not copy the quote. Try using Live Server.';
    }
});

// sign out

document.getElementById('signOut').addEventListener('click', function() {
    quoteSection.hidden = true;
    authSection.hidden = false;

    if (!isSignIn) {
        changeForm();
    }
});









// ........................................
// bonus 2

const x = "5";

const stu = {
    name: "ahmed",
    age: null,
    course: ["c++", "py"],
    grade: "a+",

    sayHi() {
        console.log("hi", stu.name);
    },

    gender: "male",
    x: x,

    address: {
        city: "cairo",
        cont: "egypt"
    }
};

stu.sayHi();




// ........................................
// bonus 2



function sum(...numbers) {
    return numbers.reduce(function(total, number) {
        return total + number;
    }, 0);
}

console.log(sum(2, 3));
console.log(sum(1, 2, 3, 4));
console.log(sum(10, 20, 30));