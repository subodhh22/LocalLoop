/**
 * LocalLoop - Interactive Frontend Prototype
 * Features:
 * 1. Mobile hamburger navigation menu
 * 2. Search button with smooth scroll & filter
 * 3. Heart/favorite toggle button active state
 * 4. Category card hover and interactive filter
 * 5. Experience modal with dynamic data injection & Book alert
 */

document.addEventListener('DOMContentLoaded', () => {
  // --- 1. EXPERIENCES DATA REPOSITORY ---
  const experiencesData = {
    "1": {
      id: 1,
      title: "Kathmandu Street Food Adventure",
      category: "Food & Drink",
      location: "Kathmandu",
      rating: "4.9",
      reviews: "128 reviews",
      price: "$35",
      image: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=900&auto=format&fit=crop&q=80",
      description: "Dive into the vibrant alleys of Ason and Indra Chowk with a passionate local foodie. Sample steaming momos, crispy sel roti, savory spiced lassi, and authentic Newari street delicacies. Uncover hidden eateries tucked away in historic courtyards that only locals know about."
    },
    "2": {
      id: 2,
      title: "Sunrise at Nagarkot",
      category: "Adventure",
      location: "Nagarkot",
      rating: "4.8",
      reviews: "94 reviews",
      price: "$30",
      image: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=900&auto=format&fit=crop&q=80",
      description: "Wake up early and travel to Nagarkot ridge to witness a breathtaking panoramic Himalayan sunrise illuminating the snow-capped peaks. Follow your local trail guide along tranquil pine forest pathways, concluding with a hearty farmhouse breakfast and authentic masala tea."
    },
    "3": {
      id: 3,
      title: "Traditional Pottery Workshop",
      category: "Art & Culture",
      location: "Bhaktapur",
      rating: "4.9",
      reviews: "112 reviews",
      price: "$25",
      image: "https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?w=900&auto=format&fit=crop&q=80",
      description: "Step onto the cobblestones of historic Pottery Square in Bhaktapur. Work side-by-side with a fourth-generation master potter to spin raw clay on a traditional wheel, carve intricate designs, and take home your own handmade ceramic souvenir."
    },
    "4": {
      id: 4,
      title: "Newari Cooking Class",
      category: "Food & Drink",
      location: "Lalitpur",
      rating: "5.0",
      reviews: "86 reviews",
      price: "$40",
      image: "https://images.unsplash.com/photo-1507048331197-7d4ac70811cf?w=900&auto=format&fit=crop&q=80",
      description: "Join an intimate cooking masterclass inside a traditional Newari courtyard kitchen in Patan. Learn the heritage spice blends, prepare authentic Choila, Bara, and Yomari from scratch, and feast together in a warm family dining setting."
    },
    "5": {
      id: 5,
      title: "Himalayan Photography Walk",
      category: "Photography",
      location: "Kathmandu",
      rating: "4.8",
      reviews: "77 reviews",
      price: "$28",
      image: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=900&auto=format&fit=crop&q=80",
      description: "Explore the golden hour magic around Swayambhunath (Monkey Temple) and Boudhanath Stupa with an experienced documentary photographer. Master composition techniques, capture spinning prayer wheels, and learn how to photograph portraits respectfully in sacred spaces."
    },
    "6": {
      id: 6,
      title: "Hidden Temples of Patan",
      category: "Culture",
      location: "Patan",
      rating: "4.9",
      reviews: "104 reviews",
      price: "$22",
      image: "https://images.unsplash.com/photo-1544644181-1484b3fdfc62?w=900&auto=format&fit=crop&q=80",
      description: "Venture away from the crowded squares into secret residential bahals, medieval water fountains (hiti), and hidden Buddhist monasteries. Hear folklore, architectural secrets, and oral histories directly from a local heritage conservationist."
    }
  };
  // --- 2. TOAST NOTIFICATION UTILITY ---
  const toast = document.getElementById('toastNotification');
  const toastMessage = document.getElementById('toastMessage');
  let toastTimer = null;

  function showToast(message) {
    if (!toast) return;
    if (toastMessage) toastMessage.textContent = message;
    toast.classList.add('show');

    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove('show');
    }, 3200);
  }

  // --- 3. MOBILE HAMBURGER MENU ---
  const hamburgerBtn = document.getElementById('hamburgerBtn');
  const mobileDrawer = document.getElementById('mobileDrawer');
  const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');

  if (hamburgerBtn && mobileDrawer) {
    hamburgerBtn.addEventListener('click', () => {
      const isOpen = mobileDrawer.classList.contains('open');
      if (isOpen) {
        mobileDrawer.classList.remove('open');
        hamburgerBtn.classList.remove('active');
        hamburgerBtn.setAttribute('aria-expanded', 'false');
      } else {
        mobileDrawer.classList.add('open');
        hamburgerBtn.classList.add('active');
        hamburgerBtn.setAttribute('aria-expanded', 'true');
      }
    });

    mobileNavLinks.forEach(link => {
      link.addEventListener('click', () => {
        mobileDrawer.classList.remove('open');
        hamburgerBtn.classList.remove('active');
        hamburgerBtn.setAttribute('aria-expanded', 'false');
      });
    });

    // Close when clicking outside
    document.addEventListener('click', (e) => {
      if (!mobileDrawer.contains(e.target) && !hamburgerBtn.contains(e.target) && mobileDrawer.classList.contains('open')) {
        mobileDrawer.classList.remove('open');
        hamburgerBtn.classList.remove('active');
        hamburgerBtn.setAttribute('aria-expanded', 'false');
      }
    });
  }

  // --- 4. SEARCH FUNCTIONALITY (SMOOTH SCROLL & FILTER) ---
  const searchForm = document.getElementById('searchForm');
  const searchWhereInput = document.getElementById('searchWhere');
  const searchWhatInput = document.getElementById('searchWhat');
  const experiencesSection = document.getElementById('experiences');
  const cards = document.querySelectorAll('.experience-card');

  if (searchForm) {
    searchForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const whereTerm = (searchWhereInput ? searchWhereInput.value : '').trim().toLowerCase();
      const whatTerm = (searchWhatInput ? searchWhatInput.value : '').trim().toLowerCase();

      // Filter cards if input provided
      if (whereTerm || whatTerm) {
        let matchCount = 0;
        cards.forEach(card => {
          const location = (card.getAttribute('data-location') || '').toLowerCase();
          const category = (card.getAttribute('data-category') || '').toLowerCase();
          const title = (card.querySelector('.card-title')?.textContent || '').toLowerCase();

          const matchesWhere = !whereTerm || location.includes(whereTerm);
          const matchesWhat = !whatTerm || category.includes(whatTerm) || title.includes(whatTerm);

          if (matchesWhere && matchesWhat) {
            card.style.display = 'flex';
            matchCount++;
          } else {
            card.style.display = 'none';
          }
        });

        if (matchCount === 0) {
          showToast('No matching experiences found. Showing all experiences.');
          cards.forEach(c => c.style.display = 'flex');
        } else {
          showToast(`Found ${matchCount} matching experience${matchCount > 1 ? 's' : ''}!`);
        }
      } else {
        cards.forEach(c => c.style.display = 'flex');
      }

      // Smooth scroll to experiences section
      if (experiencesSection) {
        experiencesSection.scrollIntoView({ behavior: 'smooth' });
      }
    });
  }
  // --- 5. FAVORITE BUTTONS TOGGLE ---
  const favoriteButtons = document.querySelectorAll('.favorite-btn');
  favoriteButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      btn.classList.toggle('active');
      const isSaved = btn.classList.contains('active');
      const cardTitle = btn.closest('.experience-card')?.querySelector('.card-title')?.textContent || 'Experience';
      
      if (isSaved) {
        showToast(`Saved "${cardTitle}" to your favorites!`);
      } else {
        showToast(`Removed from favorites.`);
      }
    });
  });

  // --- 6. CATEGORY CARDS INTERACTION ---
  const categoryCards = document.querySelectorAll('.category-card');
  categoryCards.forEach(catCard => {
    catCard.addEventListener('click', () => {
      const selectedCategory = catCard.getAttribute('data-category');
      const isAlreadyActive = catCard.classList.contains('active');

      // Toggle active class
      categoryCards.forEach(c => c.classList.remove('active'));

      if (!isAlreadyActive && selectedCategory) {
        catCard.classList.add('active');
        
        let matchCount = 0;
        cards.forEach(card => {
          const cardCat = card.getAttribute('data-category');
          if (cardCat && cardCat.toLowerCase().includes(selectedCategory.toLowerCase())) {
            card.style.display = 'flex';
            matchCount++;
          } else {
            card.style.display = 'none';
          }
        });

        showToast(`Showing ${matchCount} ${selectedCategory} experience${matchCount > 1 ? 's' : ''}`);
        if (experiencesSection) {
          experiencesSection.scrollIntoView({ behavior: 'smooth' });
        }
      } else {
        // Reset filter
        cards.forEach(c => c.style.display = 'flex');
        showToast('Showing all experiences');
      }
    });
  });

  // --- 7. EXPERIENCE MODAL POPUP ---
  const modalOverlay = document.getElementById('experienceModal');
  const modalCloseBtn = document.getElementById('modalCloseBtn');
  const modalImage = document.getElementById('modalImage');
  const modalCategory = document.getElementById('modalCategory');
  const modalLocationText = document.getElementById('modalLocationText');
  const modalRatingValue = document.getElementById('modalRatingValue');
  const modalTitle = document.getElementById('modalTitle');
  const modalPrice = document.getElementById('modalPrice');
  const modalDescription = document.getElementById('modalDescription');
  const bookExperienceBtn = document.getElementById('bookExperienceBtn');
  const viewButtons = document.querySelectorAll('.view-experience-btn');

  function openModal(id) {
    const data = experiencesData[id];
    if (!data || !modalOverlay) return;

    if (modalImage) modalImage.src = data.image;
    if (modalCategory) modalCategory.textContent = data.category;
    if (modalLocationText) modalLocationText.textContent = data.location;
    if (modalRatingValue) modalRatingValue.textContent = data.rating;
    if (modalTitle) modalTitle.textContent = data.title;
    if (modalPrice) modalPrice.textContent = data.price;
    if (modalDescription) modalDescription.textContent = data.description;

    modalOverlay.classList.add('active');
    modalOverlay.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden'; // Prevent background scrolling
  }

  function closeModal() {
    if (!modalOverlay) return;
    modalOverlay.classList.remove('active');
    modalOverlay.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  // Open modal on View Experience button click
  viewButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const id = btn.getAttribute('data-experience-id');
      openModal(id);
    });
  });

  // Also allow clicking card itself to open modal
  cards.forEach(card => {
    card.addEventListener('click', (e) => {
      // Ignore if clicking the favorite button or view button
      if (e.target.closest('.favorite-btn') || e.target.closest('.view-experience-btn')) return;
      const id = card.getAttribute('data-id');
      openModal(id);
    });
  });

  if (modalCloseBtn) {
    modalCloseBtn.addEventListener('click', closeModal);
  }

  if (modalOverlay) {
    modalOverlay.addEventListener('click', (e) => {
      if (e.target === modalOverlay) {
        closeModal();
      }
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modalOverlay && modalOverlay.classList.contains('active')) {
      closeModal();
    }
  });

  // Book Experience Button interaction
  if (bookExperienceBtn) {
    bookExperienceBtn.addEventListener('click', () => {
      alert('Booking feature coming soon!');
      closeModal();
    });
  }

  // Extra CTA and buttons feedback
  const becomeHostBtns = document.querySelectorAll('#becomeHostBtn, a[href="#become-host"]');
  becomeHostBtns.forEach(btn => {
    if (btn.tagName === 'BUTTON') {
      btn.addEventListener('click', () => {
        showToast('Host registration portal opening soon! Thank you for your interest.');
      });
    }
  });

  const signInBtns = document.querySelectorAll('#signInBtn, #mobileSignInBtn');
  signInBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      showToast('Sign In & Profile portal coming soon!');
    });
  });

  const contactLink = document.getElementById('contactLink');
  if (contactLink) {
    contactLink.addEventListener('click', (e) => {
      e.preventDefault();
      showToast('Contact us at: hello@localloop.travel');
    });
  }
});
