// ---------- GET STARTED (SHOW ABOUT) ----------
function scrollToAbout() {
  const section = document.getElementById("aboutSection");

  // show section
  section.style.display = "block";

  setTimeout(() => {
    section.style.opacity = "1";
    section.style.transform = "translateY(0)";
  }, 100);

  // scroll
  section.scrollIntoView({
    behavior: "smooth",
    block: "center"
  });
}

// ---------- SECTION SWITCH ----------
function showSection(id) {
  const user = localStorage.getItem("user");

  // 🔒 Only payment protected
  if (id === "payment" && !user) {
    alert("Please login first 🔒");
    openModal();
    return;
  }

  document.querySelectorAll(".section").forEach(sec => {
    sec.classList.remove("active");
  });

  document.getElementById(id).classList.add("active");

  window.scrollTo({ top: 0, behavior: "smooth" });

  if (id === "memberships") loadMemberships();
}

// ---------- REGISTER TOGGLE ----------
let isRegister = false;

function switchToRegister() {
  isRegister = !isRegister;

  const title = document.getElementById("modalTitle");
  const btn = document.getElementById("authBtn");
  const text = document.getElementById("toggleText");

  if (isRegister) {
    title.innerText = "Register";
    btn.innerText = "Register";
    text.innerHTML =
      'Already have an account? <a href="#" onclick="switchToRegister()">Login here</a>';
  } else {
    title.innerText = "Login";
    btn.innerText = "Login";
    text.innerHTML =
      'Don\'t have an account? <a href="#" onclick="switchToRegister()">Register here</a>';
  }
}

// ---------- LOGIN / REGISTER ----------
async function login() {
  const username = document.getElementById("username").value;
  const password = document.getElementById("password").value;

  if (!username || !password) {
    alert("Enter username & password ❌");
    return;
  }

  if (isRegister) {
    // REGISTER
    try {
      const res = await fetch("http://localhost:5000/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password })
      });

      const data = await res.json();
      alert(data.message);

      switchToRegister();
    } catch {
      alert("Register failed ❌");
    }
  } else {
    // LOGIN
    try {
      const res = await fetch("http://localhost:5000/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password })
      });

      const data = await res.json();

      if (data.success) {
        alert("Welcome " + username + " 💪");

        localStorage.setItem("user", username);

        document.getElementById("loginBtn").style.display = "none";
        document.getElementById("logoutBtn").style.display = "block";

        closeModal();
      } else {
        alert(data.message);
      }
    } catch {
      alert("Login failed ❌");
    }
  }
}

// ---------- MEMBERSHIP ----------
function loadMemberships() {
  const list = document.getElementById("membershipList");

  const plans = [
    { name: "Basic Plan", price: "₹1000" },
    { name: "Standard Plan", price: "₹2000" },
    { name: "Premium Plan", price: "₹3000" }
  ];

  list.innerHTML = "";

  plans.forEach(plan => {
    const div = document.createElement("div");

    div.innerHTML = `
      <h3>${plan.name}</h3>
      <p>${plan.price}/month</p>
      <button onclick="selectPlan('${plan.name}', '${plan.price}')">Choose</button>
    `;

    list.appendChild(div);
  });
}

// ---------- SELECT PLAN ----------
function selectPlan(name, price) {
  localStorage.setItem("plan", name);
  localStorage.setItem("price", price);

  document.getElementById("paymentPlan").innerText =
    `Selected: ${name} - ${price}`;

  showSection("payment"); // login check inside
}

// ---------- PAYMENT ----------
function payNow() {
  const plan = localStorage.getItem("plan");
  const price = localStorage.getItem("price");
  const user = localStorage.getItem("user");

  if (!plan) {
    alert("Select plan first ❌");
    return;
  }

  const receipt = `
🎉 PAYMENT SUCCESSFUL 🎉

User: ${user}
Plan: ${plan}
Amount: ${price}

Date: ${new Date().toLocaleString()}

Thank you 💪
  `;

  alert(receipt);

  document.getElementById("subscribedPlanBox").style.display = "block";
  document.getElementById("subscribedPlanText").innerText = plan;

  showSection("home");
}

// ---------- DIET PLAN ----------
function suggestPlan() {
  const age = document.getElementById("age").value;
  const weight = document.getElementById("weight").value;
  const height = document.getElementById("height").value;
  const goal = document.getElementById("goal").value;

  if (!age || !weight || !height || !goal) {
    alert("Fill all details ❌");
    return;
  }

  let workout = "";
  let diet = "";

  if (goal === "weight loss") {
    workout = "🏃 Cardio + Low carb diet";
    diet = `
      <ul>
        <li>Oats + Fruits</li>
        <li>Brown rice + Veg</li>
        <li>Green tea + Nuts</li>
        <li>Salad + Soup</li>
      </ul>
    `;
  } else if (goal === "muscle gain") {
    workout = "💪 Strength training + Protein diet";
    diet = `
      <ul>
        <li>Eggs + Milk</li>
        <li>Chicken + Rice</li>
        <li>Banana + Peanut butter</li>
        <li>Paneer / Fish</li>
      </ul>
    `;
  } else {
    workout = "🔥 Mixed workout";
    diet = `
      <ul>
        <li>Balanced diet</li>
        <li>Fruits & veggies</li>
        <li>Stay hydrated</li>
      </ul>
    `;
  }

  document.getElementById("planResult").innerHTML = `
    <div class="plan-card">
      <h3>🎯 Your Plan</h3>
      <p><b>Age:</b> ${age}</p>
      <p><b>Weight:</b> ${weight} kg</p>
      <p><b>Height:</b> ${height} cm</p>
      <hr>
      <p><b>Workout:</b> ${workout}</p>
      ${diet}
    </div>
  `;
}

// ---------- LOGOUT ----------
function logout() {
  localStorage.clear();
  location.reload();
}

// ---------- MODAL ----------
function openModal() {
  document.getElementById("loginModal").style.display = "flex";
}

function closeModal() {
  document.getElementById("loginModal").style.display = "none";
}

// ---------- ON LOAD ----------
window.onload = function () {
  const user = localStorage.getItem("user");
  const plan = localStorage.getItem("plan");

  if (user) {
    document.getElementById("loginBtn").style.display = "none";
    document.getElementById("logoutBtn").style.display = "block";
  }

  if (plan) {
    document.getElementById("subscribedPlanBox").style.display = "block";
    document.getElementById("subscribedPlanText").innerText = plan;
  }
};