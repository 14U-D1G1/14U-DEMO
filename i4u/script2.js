document.addEventListener('DOMContentLoaded', () => {
    const hotspotLinks = document.querySelectorAll('.hotspot-link');
    const contents = document.querySelectorAll('.tab-content');
    const wrappers = document.querySelectorAll('.image-hotspot-wrapper');
    let activeVideo = document.querySelector('.tab-content.active .frame-video');
    let activeScrubber = document.querySelector('.tab-content.active .video-scrubber');


    hotspotLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            const targetTabId = link.getAttribute('data-next-tab');
            if (!targetTabId) return; 

            e.preventDefault(); 
            const targetTab = document.getElementById(targetTabId);

            if (targetTab) {
                contents.forEach(content => {
                    content.classList.remove('active');
                    const video = content.querySelector('.frame-video');
                    const scrubber = content.querySelector('.video-scrubber');
                    if (video) {
                        video.pause();
                        video.currentTime = 0; 
                    }
                    if (scrubber) scrubber.value = 0; 
                });
                hotspotLinks.forEach(l => l.classList.remove('active-hotspot'));

                targetTab.classList.add('active');
                activeVideo = targetTab.querySelector('.frame-video'); 
                activeScrubber = targetTab.querySelector('.video-scrubber');

                const matchingLinks = targetTab.querySelectorAll(`.hotspot-link[data-next-tab="${targetTabId}"]`);
                matchingLinks.forEach(match => match.classList.add('active-hotspot'));
            }
        });
    });


    wrappers.forEach(wrapper => {
        const video = wrapper.querySelector('.frame-video');
        const scrubber = wrapper.querySelector('.video-scrubber');
        const fsBtn = wrapper.querySelector('.fullscreen-btn');

      
        wrapper.addEventListener('click', (e) => {
            if (
                e.target.classList.contains('hotspot-link') || 
                e.target.classList.contains('video-scrubber') || 
                e.target.classList.contains('fullscreen-btn')
            ) {
                return;
            }
            if (video.paused) {
                video.play();
            } else {
                video.pause();
            }
        });


        if (fsBtn && video) {
            fsBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                
                if (video.requestFullscreen) {
                    video.requestFullscreen();
                } else if (video.webkitRequestFullscreen) { /* Safari support */
                    video.webkitRequestFullscreen();
                }
            });
        }

        // Automatic progress tracking updater
        if (video && scrubber) {
            video.addEventListener('timeupdate', () => {
                if (!isNaN(video.duration)) {
                    scrubber.value = (video.currentTime / video.duration) * 100;
                }
            });

            scrubber.addEventListener('input', () => {
                video.currentTime = (scrubber.value / 100) * video.duration;
            });
        }
    });

   
    document.addEventListener('keydown', (e) => {
        if (!activeVideo) return;

        if (e.key === 'ArrowLeft') {
            e.preventDefault();
            activeVideo.currentTime = Math.max(0, activeVideo.currentTime - 5);
        }
        if (e.key === 'ArrowRight') {
            e.preventDefault();
            activeVideo.currentTime = Math.min(activeVideo.duration, activeVideo.currentTime + 5);
        }
    });
});

document.addEventListener("DOMContentLoaded", function () {
  
    const exitLinks = document.querySelectorAll('a[href="page10.html"]');

    exitLinks.forEach(link => {
        link.addEventListener("click", function (event) {
           
            event.preventDefault();
            
            const destination = this.href;
          
            const currentWrapper = this.closest('.image-hotspot-wrapper');
            
            if (currentWrapper) {
                currentWrapper.classList.add('glitch-active');
            }

    
            setTimeout(() => {
                window.location.href = destination;
            }, 400);
        });
    });
});