document.addEventListener('DOMContentLoaded', () => {
    const hotspotLinks = document.querySelectorAll('.hotspot-link');
    const contents = document.querySelectorAll('.tab-content');

    hotspotLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            const targetTabId = link.getAttribute('data-next-tab');

            if (!targetTabId) {
                return; 
            }

            e.preventDefault(); 
            const targetTab = document.getElementById(targetTabId);

            if (targetTab) {
                contents.forEach(content => content.classList.remove('active'));
                hotspotLinks.forEach(l => l.classList.remove('active-hotspot'));

                targetTab.classList.add('active');

                const matchingLinks = targetTab.querySelectorAll(`.hotspot-link[data-next-tab="${targetTabId}"]`);
                matchingLinks.forEach(match => match.classList.add('active-hotspot'));
            }
        });
    });
});