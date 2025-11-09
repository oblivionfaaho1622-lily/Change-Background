
        const colors = [
            '#4ECDC4', '#45B7D1', '#FFA07A', 
            '#98D8C8', '#F7DC6F', '#BB8FCE', '#85C1E2',
            '#F8B4D9', '#A9DFBF', '#FAD7A0', '#D7BDE2'
        ];

        let currentIndex = 0;

        // Get the button element
        const btn = document.querySelector('.changeBG');


        function change() {
            // Change background color
            document.body.style.backgroundColor = colors[currentIndex];
            
            // Move to next color (loop back to start if at the end)
            currentIndex = (currentIndex + 1) % colors.length;
        }


        // Add click event listener
        btn.addEventListener('click', change);