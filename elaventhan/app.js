/* ==========================================================================
   CYBER SECURITY PORTFOLIO SCRIPT - ELAVENTHAN
   ========================================================================== */

$(document).ready(function() {
    
    // ==========================================
    // 1. MATRIX RAIN EFFECT
    // ==========================================
    const canvas = document.getElementById('matrix-canvas');
    const ctx = canvas.getContext('2d');

    // Resize canvas
    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Characters & variables
    const katakana = 'ｱｲｳｴｵｶｷｸｹｺｻｼｽｾｿﾀﾁﾂﾃﾄﾅﾆﾇﾈﾉﾊﾋﾌﾍﾎﾏﾐﾑﾒﾓﾔﾕﾖﾗﾘﾙﾚﾛﾜﾝ1234567890ABCDEFGHIJKLMNOPQRSTUVWXYZ$#@%&*+-/=';
    const alphabet = katakana.split('');

    const fontSize = 16;
    let columns = canvas.width / fontSize;

    const rainDrops = [];
    for (let x = 0; x < columns; x++) {
        rainDrops[x] = 1;
    }

    // Color toggle variable
    let matrixColor = '#00ff66'; // Default green

    // Animation loop
    function draw() {
        // Subtle black fill to create trailing effect
        ctx.fillStyle = 'rgba(7, 8, 11, 0.05)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        ctx.fillStyle = matrixColor;
        ctx.font = fontSize + 'px monospace';

        for (let i = 0; i < rainDrops.length; i++) {
            const text = alphabet[Math.floor(Math.random() * alphabet.length)];
            ctx.fillText(text, i * fontSize, rainDrops[i] * fontSize);

            if (rainDrops[i] * fontSize > canvas.height && Math.random() > 0.975) {
                rainDrops[i] = 0;
            }
            rainDrops[i]++;
        }
    }
    
    let matrixInterval = setInterval(draw, 33);


    // ==========================================
    // 2. TERMINAL EMULATOR LOGIC
    // ==========================================
    const $terminalScreen = $('#terminal-screen');
    const $terminalInput = $('#terminal-input');
    
    // Command history
    const commandHistory = [];
    let historyIndex = -1;

    // Focus input on terminal click
    $('.terminal-widget').on('click', function() {
        $terminalInput.focus();
    });

    // Handle Input Commands
    $terminalInput.on('keydown', function(e) {
        if (e.key === 'Enter') {
            const fullCommand = $(this).val();
            const command = fullCommand.trim().toLowerCase();
            
            if (command) {
                commandHistory.push(fullCommand);
                historyIndex = commandHistory.length;
            }

            // Append user command output
            appendOutput(`<p class="mb-1"><span class="prompt-user text-green">guest@elaventhan-node:~$ </span>${escapeHtml(fullCommand)}</p>`);
            
            // Interpret command
            interpretCommand(command);
            
            // Clear input
            $(this).val('');
            scrollToBottom();
        } else if (e.key === 'ArrowUp') {
            e.preventDefault();
            if (historyIndex > 0) {
                historyIndex--;
                $(this).val(commandHistory[historyIndex]);
            }
        } else if (e.key === 'ArrowDown') {
            e.preventDefault();
            if (historyIndex < commandHistory.length - 1) {
                historyIndex++;
                $(this).val(commandHistory[historyIndex]);
            } else {
                historyIndex = commandHistory.length;
                $(this).val('');
            }
        }
    });

    function appendOutput(htmlContent) {
        // Insert content before the input line container
        $('.terminal-input-line').before(htmlContent);
    }

    function scrollToBottom() {
        $terminalScreen.scrollTop($terminalScreen[0].scrollHeight);
    }

    function escapeHtml(text) {
        return text
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;")
            .replace(/'/g, "&#039;");
    }

    // Command Interpreter
    function interpretCommand(cmd) {
        const parts = cmd.split(' ');
        const mainCmd = parts[0];

        switch(mainCmd) {
            case 'help':
                appendOutput(`
                    <p class="text-cyan mb-1">Available operational nodes:</p>
                    <p class="mb-0">&nbsp;&nbsp;<span class="text-green">about</span>&nbsp;&nbsp;&nbsp;&nbsp;- Decrypt dossier profile of Elaventhan.</p>
                    <p class="mb-0">&nbsp;&nbsp;<span class="text-green">skills</span>&nbsp;&nbsp;&nbsp;- View list of web & design tools in weapon arsenal.</p>
                    <p class="mb-0">&nbsp;&nbsp;<span class="text-green">projects</span>&nbsp;- Navigate to projects catalog database.</p>
                    <p class="mb-0">&nbsp;&nbsp;<span class="text-green">contact</span>&nbsp;&nbsp;- Display secure connection routes to sender.</p>
                    <p class="mb-0">&nbsp;&nbsp;<span class="text-green">matrix</span>&nbsp;&nbsp;&nbsp;- Toggle matrix rain colors [cyan / green].</p>
                    <p class="mb-0">&nbsp;&nbsp;<span class="text-green">clear</span>&nbsp;&nbsp;&nbsp;&nbsp;- Flush terminal buffer lines.</p>
                    <p class="mb-3">&nbsp;&nbsp;<span class="text-green">system</span>&nbsp;&nbsp;&nbsp;- View operational environment diagnostics.</p>
                `);
                break;
                
            case 'about':
                appendOutput(`
                    <p class="text-cyan mb-1">// IDENTITY DOSSIER DECRYPTED</p>
                    <p class="mb-0"><strong>NAME:</strong> Elaventhan</p>
                    <p class="mb-0"><strong>ROLES:</strong> Front-end Web Developer & Graphic Designer</p>
                    <p class="mb-0"><strong>EDUCATION:</strong> B.Sc (Bachelor of Science)</p>
                    <p class="mb-0"><strong>INSTITUTION:</strong> TBML College</p>
                    <p class="mb-3"><strong>PROFILE:</strong> Specialises in high-fidelity layout constructs, modern responsive grids, custom CSS logic, and vector visual designs. Dedicated to optimization and visual excellence.</p>
                `);
                break;

            case 'skills':
                appendOutput(`
                    <p class="text-cyan mb-1">// SKILLS INVENTORY</p>
                    <p class="mb-0"><span class="text-green">[Web Dev]:</span> HTML5, CSS3, JavaScript (ES6+), Bootstrap, jQuery.</p>
                    <p class="mb-3"><span class="text-green">[Graphics]:</span> UI/UX Layouts, Vector Art, Photoshop, Illustrator, Branding.</p>
                `);
                break;
                
            case 'projects':
                appendOutput(`<p class="text-cyan mb-3">Syncing interface... Scrolling down to Project database module.</p>`);
                $('html, body').animate({
                    scrollTop: $("#projects").offset().top - 70
                }, 500);
                break;

            case 'contact':
                appendOutput(`
                    <p class="text-cyan mb-1">// SECURE SIGNAL CHANNELS</p>
                    <p class="mb-0"><strong>EMAIL:</strong> contact@elaventhan.local (Simulated)</p>
                    <p class="mb-0"><strong>GITHUB:</strong> https://github.com/elaventhan</p>
                    <p class="mb-3"><strong>LINKEDIN:</strong> Professional network nodes linked in HUD footer.</p>
                `);
                break;

            case 'matrix':
                if (matrixColor === '#00ff66') {
                    matrixColor = '#00f3ff';
                    appendOutput(`<p class="text-cyan mb-3">[SYSTEM] Matrix rain updated to CYAN color scheme.</p>`);
                } else {
                    matrixColor = '#00ff66';
                    appendOutput(`<p class="text-green mb-3">[SYSTEM] Matrix rain reverted to GREEN color scheme.</p>`);
                }
                break;

            case 'clear':
                // Clear all elements except the banner and intro
                $terminalScreen.find('.terminal-output').html(`
                    <p class="text-success mb-3">[SYSTEM BUFFER FLUSHED - ONLINE]</p>
                `);
                // Remove any dynamically added outputs
                $terminalScreen.find('p').not('.prompt-user, .terminal-input-line p').remove();
                break;

            case 'system':
                appendOutput(`
                    <p class="text-cyan mb-1">// DIAGNOSTICS LOG</p>
                    <p class="mb-0">Host: elaventhan-node</p>
                    <p class="mb-0">Browser Agent: ${navigator.userAgent}</p>
                    <p class="mb-0">Status: Secure Sandbox</p>
                    <p class="mb-3">Environment: HTML5 / Bootstrap 5 / jQuery</p>
                `);
                break;

            case '':
                break;

            default:
                appendOutput(`<p class="text-danger mb-3">SYS_ERROR: Operational Node "${escapeHtml(cmd)}" not found. Type "help" for inventory.</p>`);
        }
    }


    // ==========================================
    // 3. PORTFOLIO FILTERING
    // ==========================================
    $('.filter-btn-group .btn-cyber').on('click', function() {
        // Remove active class from buttons
        $('.filter-btn-group .btn-cyber').removeClass('active');
        $(this).addClass('active');

        const filterValue = $(this).attr('data-filter');

        if (filterValue === 'all') {
            $('.project-item').fadeIn(300);
        } else {
            $('.project-item').each(function() {
                if ($(this).attr('data-category') === filterValue) {
                    $(this).fadeIn(300);
                } else {
                    $(this).fadeOut(300);
                }
            });
        }
    });


    // ==========================================
    // 4. CONTACT FORM SUBMISSION SIMULATION
    // ==========================================
    const $contactForm = $('#contact-form');
    const $contactFeedback = $('#contact-feedback');
    const $feedbackSuccess = $('#feedback-success-msg');

    $contactForm.on('submit', function(e) {
        e.preventDefault();

        // Get fields
        const senderName = $('#form-name').val();
        const senderEmail = $('#form-email').val();
        const subject = $('#form-subject').val();
        const message = $('#form-message').val();

        // Hide form button, show terminal uploading
        $contactForm.find('.btn-cyber-send').prop('disabled', true).html('<i class="fa-solid fa-spinner fa-spin me-2"></i>ESTABLISHING SECURE HANDSHAKE...');
        $contactFeedback.removeClass('d-none');
        
        const $lines = $contactFeedback.find('.feedback-line');
        $lines.eq(0).html('<i class="fa-solid fa-spinner fa-spin text-cyan me-1"></i> Running packet compiler on signal inputs...').removeClass('text-green text-danger').addClass('text-cyan');
        $lines.eq(1).html('<i class="fa-solid fa-spinner fa-spin text-muted me-1"></i> Packaging payload: ' + escapeHtml(subject) + '...').removeClass('d-none');
        $feedbackSuccess.addClass('d-none');

        // Step 1: Encrypting
        setTimeout(function() {
            $lines.eq(0).html('<i class="fa-solid fa-circle-check text-green me-1"></i> Signals compiled (Payload: ' + (senderName.length + message.length) * 8 + ' bits encrypted).').removeClass('text-cyan').addClass('text-green');
            $lines.eq(1).html('<i class="fa-solid fa-spinner fa-spin text-cyan me-1"></i> Handshaking secure terminal tunnel on contact@elaventhan.local...');
        }, 1200);

        // Step 2: Sending
        setTimeout(function() {
            $lines.eq(1).html('<i class="fa-solid fa-circle-check text-green me-1"></i> Tunnel established. Cryptographic hash verified.').removeClass('text-cyan').addClass('text-green');
            $feedbackSuccess.removeClass('d-none').html('<i class="fa-solid fa-satellite text-green me-1"></i> [SUCCESS] Package uploaded securely! Transmission ID: ' + Math.random().toString(36).substring(2, 9).toUpperCase());
            
            // Reset form
            $contactForm[0].reset();
            $contactForm.find('.btn-cyber-send').prop('disabled', false).html('<i class="fa-solid fa-paper-plane me-2"></i>TRANSMIT SIGNAL');
        }, 2500);
    });

    // Smooth Scroll Navigation Highlights
    $(window).on('scroll', function() {
        const scrollPos = $(document).scrollTop();
        $('.nav-cyber').each(function() {
            const currLink = $(this);
            const refElement = $(currLink.attr("href"));
            if (refElement.length) {
                if (refElement.position().top - 100 <= scrollPos && refElement.position().top + refElement.height() > scrollPos) {
                    $('.nav-cyber').removeClass("active");
                    currLink.addClass("active");
                }
            }
        });
    });
});
