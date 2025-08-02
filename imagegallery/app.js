const filterItem = document.querySelector('.items');
const filterImg = document.querySelectorAll('.images');
const searchBox = document.getElementById('search-box');
const noResult = document.getElementById('no-result');

window.onload = () => {
  filterImg.forEach(img => img.classList.add("show"));

  filterItem.addEventListener("click", (selectedItem) => {
    if (selectedItem.target.classList.contains('item')) {
      filterItem.querySelector('.active').classList.remove('active');
      selectedItem.target.classList.add('active');

      // Reset search box
      searchBox.value = '';

      let filterName = selectedItem.target.getAttribute('data-name');
      let visibleCount = 0;

      filterImg.forEach((image) => {
        let filterImages = image.getAttribute('data-name');
        if ((filterImages === filterName) || filterName === 'all') {
          image.classList.add('show');
          image.classList.remove('hide');
          visibleCount++;
        } else {
          image.classList.remove('show');
          image.classList.add('hide');
        }
      });

      noResult.style.display = (visibleCount === 0) ? 'block' : 'none';
    }
  });

  // Search functionality
  searchBox.addEventListener('input', () => {
    const searchValue = searchBox.value.trim().toLowerCase();
    let matchCount = 0;

    // Remove active tag highlight when searching
    const activeTag = document.querySelector('.items .active');
    if (activeTag) activeTag.classList.remove('active');

    filterImg.forEach((image) => {
      const name = image.getAttribute('data-name').toLowerCase();
      if (name.includes(searchValue)) {
        image.classList.add('show');
        image.classList.remove('hide');
        matchCount++;
      } else {
        image.classList.remove('show');
        image.classList.add('hide');
      }
    });

    noResult.style.display = (matchCount === 0) ? 'block' : 'none';
  });

  // Lightbox logic
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const closeBtn = document.getElementById('close-btn');

  filterImg.forEach(image => {
    image.querySelector('img').addEventListener('click', () => {
      const imgSrc = image.querySelector('img').getAttribute('src');
      lightboxImg.setAttribute('src', imgSrc);
      lightbox.style.display = 'flex';
    });
  });

  closeBtn.addEventListener('click', () => {
    lightbox.style.display = 'none';
  });

  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) {
      lightbox.style.display = 'none';
    }
  });
};
