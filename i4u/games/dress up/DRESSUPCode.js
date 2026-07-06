const items = document.querySelectorAll('.clothing-item');
const canvas = document.getElementById('game-canvas');


const hitCanvas = document.createElement('canvas');
const hitCtx = hitCanvas.getContext('2d', { willReadFrequently: true });

items.forEach(item => {
    let isDragging = false;
    let startX, startY, initialX, initialY;
    let baseZIndex = item.style.zIndex || getComputedStyle(item).zIndex;
    const getCoordinates = (e) => {
        if (e.touches && e.touches.length > 0) {
            return { x: e.touches[0].clientX, y: e.touches[0].clientY };
        } else if (e.changedTouches && e.changedTouches.length > 0) {
            return { x: e.changedTouches[0].clientX, y: e.changedTouches[0].clientY };
        }
        return { x: e.clientX, y: e.clientY };
    };

   
    const isPixelOpaque = (e) => {
        try {
            if (!item.complete || item.naturalWidth === 0) return true;
            const rect = item.getBoundingClientRect();
            const coords = getCoordinates(e);
            const x = coords.x - rect.left;
            const y = coords.y - rect.top;
            const scaleX = item.naturalWidth / rect.width;
            const scaleY = item.naturalHeight / rect.height;
            const pixelX = x * scaleX;
            const pixelY = y * scaleY;

            hitCanvas.width = 1;
            hitCanvas.height = 1;
            hitCtx.clearRect(0, 0, 1, 1);
            hitCtx.drawImage(item, pixelX, pixelY, 1, 1, 0, 0, 1, 1);

            const alpha = hitCtx.getImageData(0, 0, 1, 1).data[3];
            return alpha > 10;
        } catch (error) {
            return true; 
        }
    };

    const startDrag = (e) => {
        
        if (!isPixelOpaque(e)) {
            item.style.pointerEvents = 'none';
            
            const coords = getCoordinates(e);
            const underlyingElement = document.elementFromPoint(coords.x, coords.y);
            
            if (underlyingElement && underlyingElement.classList.contains('clothing-item')) {
                underlyingElement.dispatchEvent(new e.constructor(e.type, e));
            }
            
            item.style.pointerEvents = 'auto'; 
            return; 
        }

        
        isDragging = true;
        const coords = getCoordinates(e);
        const canvasRect = canvas.getBoundingClientRect();
        const itemRect = item.getBoundingClientRect();

        startX = coords.x;
        startY = coords.y;
        
        const scaleFactor = 1920 / canvasRect.width;
        initialX = (itemRect.left - canvasRect.left) * scaleFactor;
        initialY = (itemRect.top - canvasRect.top) * scaleFactor;

        item.style.left = initialX + 'px';
        item.style.top = initialY + 'px';
        item.style.zIndex = 100; 
    };

    const doDrag = (e) => {
        if (!isDragging) return;
        if (e.cancelable) e.preventDefault();

        const coords = getCoordinates(e);
        const scaleFactor = 1920 / canvas.getBoundingClientRect().width;

        const dx = (coords.x - startX) * scaleFactor;
        const dy = (coords.y - startY) * scaleFactor;

        item.style.left = (initialX + dx) + 'px';
        item.style.top = (initialY + dy) + 'px';
    };

    const stopDrag = () => {
        if (!isDragging) return;
        isDragging = false;
        item.style.zIndex = baseZIndex; 
    };

    item.addEventListener('mousedown', startDrag);
    document.addEventListener('mousemove', doDrag);
    document.addEventListener('mouseup', stopDrag);

    item.addEventListener('touchstart', startDrag, { passive: false });
    document.addEventListener('touchmove', doDrag, { passive: false });
    document.addEventListener('touchend', stopDrag);
});


document.addEventListener("DOMContentLoaded", () => {
    const secretNote = document.getElementById("secret-note");
    const gameCanvas = document.getElementById("game-canvas");

    if (secretNote && gameCanvas) {
        gameCanvas.addEventListener("dblclick", (e) => {
          
            const noteRect = secretNote.getBoundingClientRect();
            
            
            const clickedInsideNote = 
                e.clientX >= noteRect.left &&
                e.clientX <= noteRect.right &&
                e.clientY >= noteRect.top &&
                e.clientY <= noteRect.bottom;

            if (clickedInsideNote) {
                secretNote.classList.toggle("enlarged");
            }
        });
    }
});

