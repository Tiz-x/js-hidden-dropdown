 var button = document.getElementById('supportBtn');
        var dropdown = document.getElementById('dropdown');
        
        // Toggle dropdown on button click
        button.addEventListener('click', function() {
            this.classList.toggle('active');
            dropdown.classList.toggle('active');
        });

        // Close dropdown when clicking outside
        document.addEventListener('click', function(event) {
            var wrapper = document.querySelector('.support-wrapper');
            if (!wrapper.contains(event.target)) {
                button.classList.remove('active');
                dropdown.classList.remove('active');
            }
        });

        // Add click handlers to support options
        var supportOptions = document.querySelectorAll('.support-option');
        supportOptions.forEach(function(option) {
            option.addEventListener('click', function() {
                var title = this.querySelector('h3').textContent;
                alert('You selected: ' + title);
            });
        });