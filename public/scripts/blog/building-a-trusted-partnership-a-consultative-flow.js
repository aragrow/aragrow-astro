document.addEventListener('DOMContentLoaded', () => {
    // Find the specific presentation container on the page
    const presentationContainer = document.querySelector('.david-presentation-container');

    // Only run the script if the container is found
    if (presentationContainer) {
        const slides = presentationContainer.querySelectorAll('.slide');
        const prevButton = presentationContainer.querySelector('.nav-button.prev');
        const nextButton = presentationContainer.querySelector('.nav-button.next');
        const currentSlideSpan = presentationContainer.querySelector('.slide-counter #current-slide'); // Select within the container
        const totalSlidesSpan = presentationContainer.querySelector('.slide-counter #total-slides'); // Select within the container

        let currentSlideIndex = 0; // Start with the first slide (index 0)

        // Set total slides counter
        if (totalSlidesSpan) {
            totalSlidesSpan.textContent = slides.length;
        }

        // Function to show a specific slide
        function showSlide(index) {
            slides.forEach((slide, i) => {
                if (i === index) {
                    slide.classList.add('active');
                } else {
                    slide.classList.remove('active');
                }
            });

            // Update slide counter
            if (currentSlideSpan) {
                currentSlideSpan.textContent = index + 1; // +1 because index is 0-based
            }

            // Update button states
            if (prevButton) {
                prevButton.disabled = index === 0;
            }
            if (nextButton) {
                nextButton.disabled = index === slides.length - 1;
            }
        }

        // Event listeners for navigation buttons
        if (nextButton) {
            nextButton.addEventListener('click', () => {
                if (currentSlideIndex < slides.length - 1) {
                    currentSlideIndex++;
                    showSlide(currentSlideIndex);
                }
            });
        }

        if (prevButton) {
            prevButton.addEventListener('click', () => {
                if (currentSlideIndex > 0) {
                    currentSlideIndex--;
                    showSlide(currentSlideIndex);
                }
            });
        }

        // Initialize the first slide only if there are slides
        if (slides.length > 0) {
           showSlide(currentSlideIndex);
        } else {
           // Handle case with no slides if necessary
           if(prevButton) prevButton.disabled = true;
           if(nextButton) nextButton.disabled = true;
           if(currentSlideSpan) currentSlideSpan.textContent = 0;
           if(totalSlidesSpan) totalSlidesSpan.textContent = 0;
        }
    }
});
