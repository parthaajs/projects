"use strict";

(function () {
	const CORRECT_PASSWORD = "cartoon123";

	const form = document.getElementById("login-form");
	const username = document.getElementById("username");
	const password = document.getElementById("password");
	const error = document.getElementById("error");
	const toggle = document.querySelector(".password-wrapper .toggle");
	const owl = document.getElementById("owl");

	function setError(message) {
		error.textContent = message || "";
		if (message) {
			owl.classList.add("surprised");
			shake(form);
		} else {
			owl.classList.remove("surprised");
		}
	}

	function shake(element) {
		const keyframes = [
			{ transform: "translateX(0)" },
			{ transform: "translateX(-6px)" },
			{ transform: "translateX(6px)" },
			{ transform: "translateX(-6px)" },
			{ transform: "translateX(6px)" },
			{ transform: "translateX(0)" }
		];
		element.animate(keyframes, { duration: 300, easing: "ease-in-out" });
	}

	function updateOwlLook() {
		// simple look-at for pupils: move towards caret position
		const active = document.activeElement;
		if (active === username) {
			owl.classList.remove("hide-eyes", "wings-cover");
			const value = username.value;
			if (value.endsWith(".com")) {
				owl.classList.add("look-right");
				owl.classList.remove("look-left");
			} else if (value.length > 0 && value[0] < "n") {
				owl.classList.add("look-left");
				owl.classList.remove("look-right");
			} else {
				owl.classList.remove("look-left", "look-right");
			}
		} else if (active === password) {
			owl.classList.add("wings-cover");
			owl.classList.add("hide-eyes");
			owl.classList.remove("look-left", "look-right");
		} else {
			owl.classList.remove("hide-eyes", "wings-cover", "look-left", "look-right");
		}
	}

	function validateEmail(value) {
		return /.+@.+\..+/.test(value);
	}

	function validatePassword(value) {
		return value && value.length >= 6;
	}

	username.addEventListener("input", updateOwlLook);
	password.addEventListener("input", updateOwlLook);
	username.addEventListener("focus", updateOwlLook);
	password.addEventListener("focus", updateOwlLook);
	username.addEventListener("blur", updateOwlLook);
	password.addEventListener("blur", updateOwlLook);

	toggle.addEventListener("click", function () {
		const type = password.getAttribute("type") === "password" ? "text" : "password";
		password.setAttribute("type", type);
		this.setAttribute("aria-pressed", type === "text");
		updateOwlLook();
	});

	form.addEventListener("submit", function (e) {
		e.preventDefault();
		setError("");

		const emailValid = validateEmail(username.value.trim());
		const passValid = validatePassword(password.value);

		if (!emailValid) {
			setError("Enter a valid email.");
			username.focus();
			return;
		}

		if (!passValid) {
			setError("Password must be 6+ characters.");
			password.focus();
			return;
		}

		if (password.value !== CORRECT_PASSWORD) {
			setError("Incorrect password. Try 'cartoon123'.");
			password.focus();
			return;
		}

		// success state
		owl.classList.remove("surprised");
		owl.classList.add("look-right");
		form.querySelector(".cta").disabled = true;
		form.querySelector(".cta").textContent = "Logging in...";

		setTimeout(() => {
			form.innerHTML = '<h1>Welcome 🎉</h1><p>You have successfully logged in.</p>';
		}, 700);
	});
})();