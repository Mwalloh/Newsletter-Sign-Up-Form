# Frontend Mentor - Newsletter sign-up form with success message solution

This is a solution to the [Newsletter sign-up form with success message challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/newsletter-signup-form-with-success-message-3FC1AZbNrv). Frontend Mentor challenges help you improve your coding skills by building realistic projects.

## Table of contents

- [Overview](#overview)
  - [The challenge](#the-challenge)
  - [Screenshot](#screenshot)
  - [Links](#links)
- [My process](#my-process)
  - [Built with](#built-with)
  - [What I learned](#what-i-learned)
  - [Continued development](#continued-development)
  - [AI Collaboration](#ai-collaboration)
- [Author](#author)

## Overview

### The challenge

Users should be able to:

- Add their email and submit the form
- See a success message with their email after successfully submitting the form
- See form validation messages if:
  - The field is left empty
  - The email address is not formatted correctly
- View the optimal layout for the interface depending on their device's screen size
- See hover and focus states for all interactive elements on the page

### Screenshot

1. Mobile View<br />
![Mobile Screenshot](./screenshots/mobile.png)

2. Desktop View<br />
![Desktop Screenshot](./screenshots/desktop.png)



### Links

- Solution URL: [Newsletter Sign-Up Form With Success Message](https://www.frontendmentor.io/solutions/css-modules-for-local-styles-for-each-component-jBZHhcAYeG)
- Live Site URL: [Newsletter Sign Up Form](https://mwalloh.github.io/Newsletter-Sign-Up-Form/)

## My process

### Built with

- Semantic HTML5 markup
- CSS Modules
- Flexbox
- CSS Grid
- Mobile-first workflow
- [React](https://reactjs.org/) - JS library

### What I learned

I better understood how to work with React.js' _conditional rendering_. Example, in the code snippet below, I am rendering the _SuccessPage_ component based on a condition which is the value of _emailSent_ state.

```js
emailSent ? (
	<SuccessPage
		emailSent={emailSent}
		setEmailSent={setEmailSent}
		email={email}
		setEmail={setEmail}
	/>
) : (
	<>
		<ImageSection />
		<ContentSection
			email={email}
			setEmail={setEmail}
			emailSent={emailSent}
			setEmailSent={setEmailSent}
		/>
	</>
);
```

### Continued development

I would want to use _Tailwind CSS_ for styling my components in any future projects. At the moment I am using _CSS Modules_ since I haven't yet learnt how to integrate and utilize _Tailwind CSS_.


### AI Collaboration

I used _VS Code's GitHub Copilot_ for debugging purposes with the aim of understanding why I was not getting the output I expected on both the UI (how it looks) and the basic logic (the brain behind it) running the app.

## Author

- GitHub - [Jim](https://github.com/Mwalloh)
- Frontend Mentor - [@Mwalloh](https://www.frontendmentor.io/profile/Mwalloh)
