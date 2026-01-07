const users = [
    {
      "name": "Aryan Mehta",
      "pic": "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&auto=format&fit=crop&q=80",
      "bio": "Dreamer with a plan 🌌 | coffee fuels my code ☕"
    },
    {
      "name": "Riya Sharma",
      "pic": "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=800&auto=format&fit=crop&q=80",
      "bio": "Lost in books 📚 | finding myself in words ✨"
    },
    {
      "name": "Kabir Singh",
      "pic": "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=800&auto=format&fit=crop&q=80",
      "bio": "Silent observer 👀 | loud thinker 💭"
    },
    {
      "name": "Sneha Verma",
      "pic": "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=800&auto=format&fit=crop&q=80",
      "bio": "Chaos wrapped in kindness 🌸 | not everyone's cup of tea 🍵"
    },
    {
      "name": "Rahul Nair",
      "pic": "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=800&auto=format&fit=crop&q=80",
      "bio": "Tech geek 🤖 | chasing sunsets 🌅"
    },
    {
      "name": "Ananya Gupta",
      "pic": "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=800&auto=format&fit=crop&q=80",
      "bio": "Music in my veins 🎶 | wanderlust soul 🌍"
    },
    {
      "name": "Dev Patel",
      "pic": "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=800&auto=format&fit=crop&q=80",
      "bio": "Building dreams with code 💻 | living life in pixels 🎨"
    }
  ]

// Wait for DOM to be ready
document.addEventListener("DOMContentLoaded", () => {
  // Get the container for cards
  const cardsContainer = document.getElementById("cardsContainer");
  const searchInput = document.getElementById("searchInput");
  const clearBtn = document.getElementById("clearBtn");
  const resultcount = document.createElement("div");
  resultcount.classList.add("resultcount");
  cardsContainer.parentNode.insertBefore(resultcount, cardsContainer);
  let debounceTimer;
  function debounce() {
    clearTimeout(debounceTimer);
    debounceTimer = setTimeout(() => {
      const searchTerm = searchInput.value.trim(); // Read current value when timer completes
      filterUsers(searchTerm);      
      toggleClearButton();
    }, 500);
  }

  function showUsers(usersToShow) {
    // Clear existing cards
    cardsContainer.innerHTML = "";
    
    usersToShow.forEach(user => {
      // Card
      const card = document.createElement("div");
      card.className = "card";
      card.setAttribute("data-name", user.name.toLowerCase()); // For filtering
      
      // Image - use user's pic with fallback
      const img = document.createElement("img");
      img.src = user.pic || "https://images.unsplash.com/photo-1766860986005-5c66cf37671e?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHwyOHx8fGVufDB8fHx8fA%3D%3D";
      img.className = "bg-img";
      // Handle image loading errors
      img.onerror = function() {
        this.src = "https://images.unsplash.com/photo-1766860986005-5c66cf37671e?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHwyOHx8fGVufDB8fHx8fA%3D%3D";
      };
    
    // Blurred layer
    const blurredLayer = document.createElement("div");
    blurredLayer.className = "blurred-layer";
    
    // Content
    const content = document.createElement("div");
    content.className = "content";
    
    // Heading
    const heading = document.createElement("h2");
    heading.textContent = user.name;
    
    // Paragraph
    const paragraph = document.createElement("p");
    paragraph.innerHTML = user.bio;
    
    // Build hierarchy
    content.appendChild(heading);
    content.appendChild(paragraph);
    
    card.appendChild(img);
    card.appendChild(blurredLayer);
    card.appendChild(content);
    
      // Append card to container
      cardsContainer.appendChild(card);
    });
  }
  function updateResultCount(filteredcount, totalcount) {
    if(filteredcount === 0) {
      resultcount.textContent = "No results found";
    } else {
      resultcount.textContent = `Showing ${filteredcount} results of ${totalcount} users`;
    }
  }

  // Search filter function
  function filterUsers(searchTerm) {
    const filteredUsers = users.filter(user => {
      const name = user.name.toLowerCase();
      const bio = user.bio.toLowerCase();
      return name.includes(searchTerm.toLowerCase()) || bio.includes(searchTerm.toLowerCase());
    });
    showUsers(filteredUsers);
    updateResultCount(filteredUsers.length, users.length);
  }

  // Function to toggle clear button visibility
  function toggleClearButton() {
    if (searchInput.value.trim() !== "") {
      clearBtn.style.display = "block";
    } else {
      clearBtn.style.display = "none";
    }
  }

  // Event listener for search input
  searchInput.addEventListener("input", () => {
    const searchTerm = searchInput.value.trim();
    if (searchTerm !== "") {
      debounce();
    } else {
      clearTimeout(debounceTimer); // Clear any pending debounce
      filterUsers("");
      toggleClearButton();
    }
  });

  // Clear button click handler
  clearBtn.addEventListener("click", () => {
    clearTimeout(debounceTimer); // Clear any pending debounce timer
    searchInput.value = ""; // Clear the input
    filterUsers(""); // Show all users
    clearBtn.style.display = "none"; // Hide the button
    searchInput.focus(); // Keep focus on input
  });
  
  searchInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      clearTimeout(debounceTimer); // Cancel debounce if Enter is pressed
      filterUsers(searchInput.value.trim());
      toggleClearButton();
    }
    if (e.key === "Delete") {
      clearBtn.click();
    }
  });

  // Initially show all users
  showUsers(users);
  updateResultCount(users.length, users.length);
});