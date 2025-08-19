document.addEventListener('DOMContentLoaded', () => {

    const convertersGrid = document.getElementById('converters-grid');
    const searchInput = document.getElementById('search-input');
    const categoryFilter = document.getElementById('category-filter');
    const darkModeToggle = document.getElementById('dark-mode-toggle');
    const mobileMenuButton = document.getElementById('mobile-menu-button');
    const mobileMenu = document.getElementById('mobile-menu');
    const darkIcon = document.getElementById('theme-toggle-dark-icon');
    const lightIcon = document.getElementById('theme-toggle-light-icon');

    // --- Dark Mode ---
    const applyTheme = (theme) => {
        if (theme === 'dark') {
            document.documentElement.classList.add('dark');
            darkIcon.classList.remove('hidden');
            lightIcon.classList.add('hidden');
        } else {
            document.documentElement.classList.remove('dark');
            darkIcon.classList.add('hidden');
            lightIcon.classList.remove('hidden');
        }
    };

    const currentTheme = localStorage.getItem('theme') || 'light';
    applyTheme(currentTheme);

    darkModeToggle.addEventListener('click', () => {
        const newTheme = document.documentElement.classList.contains('dark') ? 'light' : 'dark';
        localStorage.setItem('theme', newTheme);
        applyTheme(newTheme);
    });

    // --- Mobile Menu ---
    mobileMenuButton.addEventListener('click', () => {
        mobileMenu.classList.toggle('hidden');
    });

    // --- Slug Generation ---
    const toSlug = (str) => {
        return str.toLowerCase()
            .replace(/\s+/g, '-')           // Replace spaces with -
            .replace(/[^\w\-]+/g, '')       // Remove all non-word chars
            .replace(/\-\-+/g, '-')         // Replace multiple - with single -
            .replace(/^-+/, '')             // Trim - from start of text
            .replace(/-+$/, '');            // Trim - from end of text
    };

    // --- Populate UI ---
    const populateCategories = () => {
        if (!window.converters) return;
        const categories = [...new Set(window.converters.map(c => c.category))];
        categories.sort().forEach(category => {
            const option = document.createElement('option');
            option.value = category;
            option.textContent = category;
            categoryFilter.appendChild(option);
        });
    };

    const populateConverters = (filter = '', category = 'all') => {
        if (!window.converters || !convertersGrid) return;

        convertersGrid.innerHTML = ''; // Clear existing grid

        const lowerCaseFilter = filter.toLowerCase();
        const filteredConverters = window.converters.filter(c => {
            const matchesCategory = category === 'all' || c.category === category;
            const matchesSearch = c.from.toLowerCase().includes(lowerCaseFilter) ||
                                  c.to.toLowerCase().includes(lowerCaseFilter) ||
                                  `${c.from} to ${c.to}`.toLowerCase().includes(lowerCaseFilter);
            return matchesCategory && matchesSearch;
        });

        if (filteredConverters.length === 0) {
            convertersGrid.innerHTML = `<p class="text-slate-500 dark:text-slate-400 col-span-full text-center">No converters found.</p>`;
            return;
        }

        filteredConverters.forEach(converter => {
            const slug = `${toSlug(converter.from)}-to-${toSlug(converter.to)}`;
            const card = document.createElement('a');
            card.href = `/converters/${slug}.html`;
            card.className = 'block p-4 bg-white dark:bg-slate-800 rounded-lg shadow hover:shadow-md hover:scale-105 transition-transform duration-200';

            card.innerHTML = `
                <h3 class="font-bold text-sky-700 dark:text-sky-400">${converter.from} &harr; ${converter.to}</h3>
                <p class="text-sm text-slate-500 dark:text-slate-400">${converter.category}</p>
            `;
            convertersGrid.appendChild(card);
        });
    };

    // --- Event Listeners ---
    searchInput.addEventListener('input', () => {
        populateConverters(searchInput.value, categoryFilter.value);
    });

    categoryFilter.addEventListener('change', () => {
        populateConverters(searchInput.value, categoryFilter.value);
    });

    // --- Initial Population ---
    populateCategories();
    populateConverters();

});
