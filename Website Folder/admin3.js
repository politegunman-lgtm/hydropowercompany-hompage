document.addEventListener('DOMContentLoaded', () => {

    // --- Sidebar Toggle for Mobile ---
    const sidebar = document.getElementById('sidebar');
    const toggleBtn = document.getElementById('sidebar-toggle');
    const closeBtn = document.getElementById('close-sidebar');
    const mainContent = document.querySelector('.main-content');

    if (toggleBtn) {
        toggleBtn.addEventListener('click', () => {
            sidebar.classList.add('active');
        });
    }

    if (closeBtn) {
        closeBtn.addEventListener('click', () => {
            sidebar.classList.remove('active');
        });
    }

    // Close sidebar when clicking outside on mobile
    mainContent.addEventListener('click', () => {
        if (window.innerWidth <= 768) {
            sidebar.classList.remove('active');
        }
    });

    // --- Mock Functionality: Delete Row ---
    // This simulates removing a project from the database
    const deleteBtns = document.querySelectorAll('.delete-btn');

    deleteBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            if(confirm("Are you sure you want to delete this project?")) {
                const row = this.closest('tr');
                row.style.opacity = '0';
                setTimeout(() => {
                    row.remove();
                }, 300);
            }
        });
    });

    // --- Mock Functionality: Add News Update ---
    // This simulates submitting the form
    const newsForm = document.getElementById('news-form');
    
    if(newsForm) {
        newsForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const title = document.getElementById('news-title').value;
            
            // In a real app, this would send data to the server
            // Here we just show a success alert
            alert(`Success! News update "${title}" has been published to the live site.`);
            newsForm.reset();
        });
    }

});