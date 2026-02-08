document.addEventListener("DOMContentLoaded", function () {
  // Navigation elements
  const navLinks = document.querySelectorAll(".nav-link");
  const pages = document.querySelectorAll(".page");

  // Inventory elements
  const itemForm = document.getElementById("itemForm");
  const inventoryList = document.getElementById("inventoryList");
  const userRoleSelect = document.getElementById("userRole");
  const loginForm = document.getElementById("loginForm");
  const loginBtn = document.getElementById("loginBtn");
  const usernameInput = document.getElementById("username");
  const passwordInput = document.getElementById("password");
  const loginError = document.getElementById("loginError");
  const cancelEditBtn = document.getElementById("cancelEdit");
  const searchInput = document.getElementById("searchInput");
  const exportBtn = document.getElementById("exportBtn");

  // Sponsors elements
  const sponsorCarousel = document.getElementById("sponsor-carousel");
  const ctaBtn = document.querySelector(".cta-btn");

  let items = [];
  let editIndex = -1;
  let currentRole = "user";
  let isAdminLoggedIn = false;
  let currentPage = "inventory";

  // Admin credentials
  const ADMIN_USERNAME = "shubham";
  const ADMIN_PASSWORD = "Bombka";

  // Load items from Firebase
  async function loadItems() {
    try {
      const querySnapshot = await getDocs(collection(db, "inventory"));
      items = [];
      querySnapshot.forEach((doc) => {
        items.push({ id: doc.id, ...doc.data() });
      });
      renderItems();
    } catch (error) {
      console.error("Error loading items: ", error);
      // Fallback to localStorage if Firebase fails
      items = JSON.parse(localStorage.getItem("inventoryItems")) || [];
      renderItems();
    }
  }

  // Sample sponsors data
  const sponsors = [
    {
      name: "Fashion Forward",
      logo: "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iODAiIGhlaWdodD0iODAiIHZpZXdCb3g9IjAgMCA4MCA4MCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPGNpcmNsZSBjeD0iNDAiIGN5PSI0MCIgcj0iNDAiIGZpbGw9IiM2NjdlZWEiLz4KPHBhdGggZD0iTTIwIDIwaDQwdjQwSDB6IiBmaWxsPSIjZmZmIi8+Cjx0ZXh0IHg9IjQwIiB5PSI0NSIgZm9udC1mYW1pbHk9IkFyaWFsLCBzYW5zLXNlcmlmIiBmb250LXNpemU9IjE0IiBmaWxsPSIjZmZmIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIj5GRjwvdGV4dD4KPHN2Zz4=",
      description: "Leading fashion trends and innovation",
    },
    {
      name: "Style Masters",
      logo: "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iODAiIGhlaWdodD0iODAiIHZpZXdCb3g9IjAgMCA4MCA4MCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPGNpcmNsZSBjeD0iNDAiIGN5PSI0MCIgcj0iNDAiIGZpbGw9IiM3NjRiYTIiLz4KPHBhdGggZD0iTTMwIDIwaDIwdjQwSDB6IiBmaWxsPSIjZmZmIi8+Cjx0ZXh0IHg9IjQwIiB5PSI0NSIgZm9udC1mYW1pbHk9IkFyaWFsLCBzYW5zLXNlcmlmIiBmb250LXNpemU9IjEwIiBmaWxsPSIjZmZmIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIj5TTTwvdGV4dD4KPHN2Zz4=",
      description: "Crafting timeless fashion pieces",
    },
    {
      name: "TrendSetters",
      logo: "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iODAiIGhlaWdodD0iODAiIHZpZXdCb3g9IjAgMCA4MCA4MCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPGNpcmNsZSBjeD0iNDAiIGN5PSI0MCIgcj0iNDAiIGZpbGw9IiNmZjZiYjIiLz4KPHBhdGggZD0iTTI1IDIwaDMwdjQwSDB6IiBmaWxsPSIjZmZmIi8+Cjx0ZXh0IHg9IjQwIiB5PSI0NSIgZm9udC1mYW1pbHk9IkFyaWFsLCBzYW5zLXNlcmlmIiBmb250LXNpemU9IjEwIiBmaWxsPSIjZmZmIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIj5UUzwvdGV4dD4KPHN2Zz4=",
      description: "Setting the standards in fashion",
    },
    {
      name: "Cloth Crafters",
      logo: "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iODAiIGhlaWdodD0iODAiIHZpZXdCb3g9IjAgMCA4MCA4MCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPGNpcmNsZSBjeD0iNDAiIGN5PSI0MCIgcj0iNDAiIGZpbGw9IiM0MmM0ODciLz4KPHBhdGggZD0iTTIwIDIwaDQwdjQwSDB6IiBmaWxsPSIjZmZmIi8+Cjx0ZXh0IHg9IjQwIiB5PSI0NSIgZm9udC1mYW1pbHk9IkFyaWFsLCBzYW5zLXNlcmlmIiBmb250LXNpemU9IjEwIiBmaWxsPSIjZmZmIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIj5DQwvdGV4dD4KPHN2Zz4=",
      description: "Artisan clothing craftsmanship",
    },
  ];

  // Navigation functionality
  navLinks.forEach((link) => {
    link.addEventListener("click", function (e) {
      e.preventDefault();
      const pageId = this.getAttribute("data-page");

      // Update active nav link
      navLinks.forEach((l) => l.classList.remove("active"));
      this.classList.add("active");

      // Show corresponding page
      pages.forEach((page) => {
        if (page.id === `${pageId}-page`) {
          page.classList.add("active");
        } else {
          page.classList.remove("active");
        }
      });

      currentPage = pageId;

      // Load sponsors if switching to sponsors page
      if (pageId === "sponsors") {
        loadSponsors();
      }
    });
  });

  // Load sponsors carousel
  function loadSponsors() {
    sponsorCarousel.innerHTML = "";
    sponsors.forEach((sponsor, index) => {
      const sponsorDiv = document.createElement("div");
      sponsorDiv.className = "sponsor-item";
      sponsorDiv.style.animationDelay = `${index * 0.2}s`;
      sponsorDiv.innerHTML = `
        <img src="${sponsor.logo}" alt="${sponsor.name}">
        <h4>${sponsor.name}</h4>
        <p>${sponsor.description}</p>
      `;
      sponsorCarousel.appendChild(sponsorDiv);
    });
  }

  // CTA button functionality
  ctaBtn.addEventListener("click", function () {
    alert("Thank you for your interest! We will contact you soon.");
  });

  // Show/hide login form based on role selection
  userRoleSelect.addEventListener("change", function () {
    if (this.value === "admin") {
      loginForm.style.display = "block";
      itemForm.style.display = "none";
      isAdminLoggedIn = false;
    } else {
      loginForm.style.display = "none";
      itemForm.style.display = "none";
      isAdminLoggedIn = false;
      currentRole = "user";
      renderItems();
    }
  });

  // Handle login
  loginBtn.addEventListener("click", function () {
    const username = usernameInput.value;
    const password = passwordInput.value;

    if (username === ADMIN_USERNAME && password === ADMIN_PASSWORD) {
      isAdminLoggedIn = true;
      currentRole = "admin";
      loginForm.style.display = "none";
      itemForm.style.display = "flex";
      loginError.style.display = "none";
      usernameInput.value = "";
      passwordInput.value = "";
      renderItems();
    } else {
      loginError.style.display = "block";
      isAdminLoggedIn = false;
    }
  });

  // Cancel edit
  cancelEditBtn.addEventListener("click", function () {
    editIndex = -1;
    itemForm.reset();
    cancelEditBtn.style.display = "none";
  });

  // Search functionality
  searchInput.addEventListener("input", function () {
    const searchTerm = this.value.toLowerCase();
    const filteredItems = items.filter(
      (item) =>
        item.name.toLowerCase().includes(searchTerm) ||
        item.price.toString().includes(searchTerm),
    );
    renderItems(filteredItems);
  });

  // Export functionality
  exportBtn.addEventListener("click", function () {
    if (items.length === 0) {
      alert("No items to export!");
      return;
    }

    const csvContent =
      "data:text/csv;charset=utf-8," +
      "Name,Quantity,Price\n" +
      items
        .map((item) => `${item.name},${item.quantity},${item.price}`)
        .join("\n");

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "inventory_export.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  });

  function renderItems(filteredItems = items) {
    inventoryList.innerHTML = "";
    filteredItems.forEach((item, index) => {
      const itemDiv = document.createElement("div");
      itemDiv.className = "item";
      let buttonsHtml = "";
      if (currentRole === "admin" && isAdminLoggedIn) {
        buttonsHtml = `
          <div class="item-buttons">
            <button class="edit-btn" onclick="editItem(${index})"><i class="fas fa-edit"></i> Edit</button>
            <button class="delete-btn" onclick="deleteItem(${index})"><i class="fas fa-trash"></i> Delete</button>
          </div>
        `;
      }
      itemDiv.innerHTML = `
        <img src="${item.image}" alt="${item.name}">
        <h3>${item.name}</h3>
        <p>Quantity: ${item.quantity}</p>
        <p>Price: $${item.price}</p>
        ${buttonsHtml}
      `;
      inventoryList.appendChild(itemDiv);
    });
  }

  async function saveItemToFirebase(itemData) {
    try {
      await addDoc(collection(db, "inventory"), itemData);
      loadItems();
    } catch (error) {
      console.error("Error adding item: ", error);
      alert("Error saving item. Please try again.");
    }
  }

  async function updateItemInFirebase(itemId, itemData) {
    try {
      await updateDoc(doc(db, "inventory", itemId), itemData);
      loadItems();
    } catch (error) {
      console.error("Error updating item: ", error);
      alert("Error updating item. Please try again.");
    }
  }

  async function deleteItemFromFirebase(itemId) {
    try {
      await deleteDoc(doc(db, "inventory", itemId));
      loadItems();
    } catch (error) {
      console.error("Error deleting item: ", error);
      alert("Error deleting item. Please try again.");
    }
  }

  itemForm.addEventListener("submit", function (e) {
    e.preventDefault();

    if (currentRole !== "admin" || !isAdminLoggedIn) {
      alert("Please login as admin first!");
      return;
    }

    const name = document.getElementById("itemName").value;
    const quantity = document.getElementById("itemQuantity").value;
    const price = document.getElementById("itemPrice").value;
    const imageFile = document.getElementById("itemImage").files[0];

    if (!name || !quantity || !price || !imageFile) {
      alert("Please fill all fields!");
      return;
    }

    if (imageFile) {
      const reader = new FileReader();
      reader.onload = function (e) {
        const imageData = e.target.result;
        const itemData = {
          name,
          quantity: parseInt(quantity),
          price: parseFloat(price),
          image: imageData,
        };

        if (editIndex === -1) {
          saveItemToFirebase(itemData);
        } else {
          const itemId = items[editIndex].id;
          updateItemInFirebase(itemId, itemData);
          editIndex = -1;
          cancelEditBtn.style.display = "none";
        }
        itemForm.reset();
      };
      reader.readAsDataURL(imageFile);
    }
  });

  window.editItem = function (index) {
    if (currentRole !== "admin" || !isAdminLoggedIn) {
      alert("Please login as admin first!");
      return;
    }

    const item = items[index];
    document.getElementById("itemName").value = item.name;
    document.getElementById("itemQuantity").value = item.quantity;
    document.getElementById("itemPrice").value = item.price;
    editIndex = index;
    cancelEditBtn.style.display = "inline-block";
  };

  window.deleteItem = function (index) {
    if (currentRole !== "admin" || !isAdminLoggedIn) {
      alert("Please login as admin first!");
      return;
    }

    if (confirm("Are you sure you want to delete this item?")) {
      const itemId = items[index].id;
      deleteItemFromFirebase(itemId);
    }
  };

  // Initial load from Firebase
  loadItems();
});
