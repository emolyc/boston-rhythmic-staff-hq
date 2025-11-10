// Navigation functionality
document.addEventListener('DOMContentLoaded', function() {
    // Get all navigation links and sections
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('.page-section');
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('navMenu');

    // Mobile menu toggle
    if (hamburger) {
        hamburger.addEventListener('click', function() {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
    }

    // Close mobile menu when clicking on a link
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            if (window.innerWidth <= 768) {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            }
        });
    });

    // Navigation click handler
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href').substring(1);
            
            // Remove active class from all links and sections
            navLinks.forEach(l => l.classList.remove('active'));
            sections.forEach(s => s.classList.remove('active'));
            
            // Add active class to clicked link
            this.classList.add('active');
            
            // Show target section
            const targetSection = document.getElementById(targetId);
            if (targetSection) {
                targetSection.classList.add('active');
                
                // Scroll to top of page
                window.scrollTo({
                    top: 0,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Handle hash in URL on page load
    const hash = window.location.hash.substring(1);
    if (hash) {
        const targetSection = document.getElementById(hash);
        if (targetSection) {
            // Remove active from all
            navLinks.forEach(l => l.classList.remove('active'));
            sections.forEach(s => s.classList.remove('active'));
            
            // If it's a full-page section, highlight Staff Hub nav link
            if (hash.includes('-page')) {
                const staffHubLink = document.querySelector('a[href="#staff-hub"]');
                if (staffHubLink) {
                    staffHubLink.classList.add('active');
                }
            } else if (hash === 'staff-hub' || hash === 'onboarding-page' || hash === 'staff-onboarding-page' || hash === 'student-onboarding-page') {
                // For Staff Hub and onboarding pages, highlight Staff Hub nav link
                const staffHubLink = document.querySelector('a[href="#staff-hub"]');
                if (staffHubLink) {
                    staffHubLink.classList.add('active');
                }
            } else {
                // Add active to target nav link
                const targetLink = document.querySelector(`a[href="#${hash}"]`);
                if (targetLink && targetLink.classList.contains('nav-link')) {
                    targetLink.classList.add('active');
                }
            }
            targetSection.classList.add('active');
        }
    }

    // Update URL hash when section changes
    sections.forEach(section => {
        const observer = new MutationObserver(function(mutations) {
            mutations.forEach(function(mutation) {
                if (mutation.type === 'attributes' && mutation.attributeName === 'class') {
                    if (section.classList.contains('active')) {
                        const sectionId = section.getAttribute('id');
                        if (sectionId) {
                            window.history.pushState(null, null, `#${sectionId}`);
                        }
                    }
                }
            });
        });
        
        observer.observe(section, {
            attributes: true,
            attributeFilter: ['class']
        });
    });

    // Accordion functionality - toggle buttons only
    const accordionToggles = document.querySelectorAll('.accordion-toggle');
    
    accordionToggles.forEach(toggle => {
        toggle.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            
            const targetId = this.getAttribute('data-accordion');
            const content = document.getElementById(targetId);
            
            if (content) {
                // Toggle active state
                this.classList.toggle('active');
                content.classList.toggle('active');
            }
        });
    });

    // Sub-accordion functionality
    const subAccordionHeaders = document.querySelectorAll('.sub-accordion-header');
    
    subAccordionHeaders.forEach(header => {
        header.addEventListener('click', function(e) {
            e.stopPropagation(); // Prevent parent accordion from toggling
            const targetId = this.getAttribute('data-sub-accordion');
            const content = document.getElementById(targetId);
            
            if (content) {
                // Toggle active state
                this.classList.toggle('active');
                content.classList.toggle('active');
            }
        });
    });

    // Handle accordion title links, back links, onboarding section links, and admin portal link navigation
    document.querySelectorAll('a.accordion-title-link, a.back-link, a.onboarding-section-link, a.admin-portal-link').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href').substring(1);
            const targetSection = document.getElementById(targetId);
            
            if (targetSection && targetSection.classList.contains('page-section')) {
                // Remove active from all sections and nav links
                sections.forEach(s => s.classList.remove('active'));
                navLinks.forEach(l => l.classList.remove('active'));
                
                // If navigating to a full-page section, highlight Staff Hub nav link
                if (targetId.includes('-page')) {
                    const staffHubLink = document.querySelector('a[href="#staff-hub"]');
                    if (staffHubLink) {
                        staffHubLink.classList.add('active');
                    }
                }
                
                // Show target section
                targetSection.classList.add('active');
                
                // Update URL
                window.history.pushState(null, null, `#${targetId}`);
                
                // Scroll to top
                window.scrollTo({
                    top: 0,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Handle "View Full Calendar" and other page section links
    document.querySelectorAll('a.view-all-events-btn, a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href !== '#' && href.length > 1) {
                const targetId = href.substring(1);
                const targetSection = document.getElementById(targetId);
                
                if (targetSection && targetSection.classList.contains('page-section')) {
                    e.preventDefault();
                    
                    // Remove active from all sections and nav links
                    sections.forEach(s => s.classList.remove('active'));
                    navLinks.forEach(l => l.classList.remove('active'));
                    
                    // Add active to target nav link if it exists
                    const targetNavLink = document.querySelector(`a.nav-link[href="#${targetId}"]`);
                    if (targetNavLink) {
                        targetNavLink.classList.add('active');
                    }
                    
                    // Show target section
                    targetSection.classList.add('active');
                    
                    // Update URL
                    window.history.pushState(null, null, `#${targetId}`);
                    
                    // Scroll to top
                    window.scrollTo({
                        top: 0,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });

    // Close mobile menu when clicking outside
    document.addEventListener('click', function(e) {
        if (window.innerWidth <= 768) {
            if (!hamburger.contains(e.target) && !navMenu.contains(e.target)) {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            }
        }
    });

    // Sync Calendar Button Toggle
    const syncCalendarBtn = document.getElementById('syncCalendarBtn');
    const syncInstructions = document.getElementById('syncInstructions');
    
    if (syncCalendarBtn && syncInstructions) {
        syncCalendarBtn.addEventListener('click', function() {
            syncInstructions.classList.toggle('active');
            
            // Scroll to instructions if opening
            if (syncInstructions.classList.contains('active')) {
                setTimeout(() => {
                    syncInstructions.scrollIntoView({ 
                        behavior: 'smooth', 
                        block: 'nearest' 
                    });
                }, 100);
            }
        });
    }

    // Archive Month Accordion Functionality
    const archiveMonthHeaders = document.querySelectorAll('.archive-month-header');
    
    archiveMonthHeaders.forEach(header => {
        header.addEventListener('click', function() {
            const targetId = this.getAttribute('data-archive');
            const content = document.getElementById(targetId);
            
            if (content) {
                // Toggle active state
                this.classList.toggle('active');
                content.classList.toggle('active');
            }
        });
    });

    // Admin Portal Functionality
    const adminLogin = document.getElementById('adminLogin');
    const adminEditor = document.getElementById('adminEditor');
    const adminLoginError = document.getElementById('adminLoginError');
    const announcementEditorForm = document.getElementById('announcementEditorForm');
    const cancelAnnouncementBtn = document.getElementById('cancelAnnouncement');
    const createAnnouncementBtn = document.getElementById('createAnnouncementBtn');
    const signOutBtn = document.getElementById('signOutBtn');
    
    // Admin email list - Add authorized admin email addresses here
    const ADMIN_EMAILS = [
        'admin@bostonrhythmic.com',
        // Add more admin emails as needed
        // 'coach@bostonrhythmic.com',
    ];
    
    // Google OAuth Client ID - REPLACE WITH YOUR ACTUAL CLIENT ID
    // To get a Client ID:
    // 1. Go to https://console.cloud.google.com/
    // 2. Create a new project or select existing one
    // 3. Enable Google Identity Services API
    // 4. Go to Credentials > Create Credentials > OAuth client ID
    // 5. Configure consent screen if needed
    // 6. Add authorized JavaScript origins (e.g., http://localhost, your domain)
    // 7. Copy the Client ID and paste it below
    const GOOGLE_CLIENT_ID = 'YOUR_GOOGLE_CLIENT_ID_HERE';
    
    // Check if user is admin (stored in localStorage after Google Sign-In)
    function isAdmin() {
        const adminData = localStorage.getItem('adminAuth');
        if (!adminData) return false;
        
        try {
            const auth = JSON.parse(adminData);
            // Check if email is in admin list and token hasn't expired (24 hours)
            if (auth.email && ADMIN_EMAILS.includes(auth.email.toLowerCase())) {
                const tokenExpiry = auth.expiry || 0;
                if (Date.now() < tokenExpiry) {
                    return true;
                } else {
                    // Token expired, clear auth
                    localStorage.removeItem('adminAuth');
                    return false;
                }
            }
        } catch (e) {
            localStorage.removeItem('adminAuth');
        }
        return false;
    }
    
    // Get current admin email
    function getAdminEmail() {
        const adminData = localStorage.getItem('adminAuth');
        if (!adminData) return null;
        try {
            const auth = JSON.parse(adminData);
            return auth.email || null;
        } catch (e) {
            return null;
        }
    }
    
    // Show/hide admin button based on admin status
    function updateAdminButtonVisibility() {
        if (createAnnouncementBtn) {
            createAnnouncementBtn.style.display = isAdmin() ? 'block' : 'none';
        }
    }
    
    // Initialize admin button visibility
    updateAdminButtonVisibility();
    
    // Create announcement button click handler
    if (createAnnouncementBtn) {
        createAnnouncementBtn.addEventListener('click', function() {
            // Navigate to admin portal
            const adminPortalSection = document.getElementById('admin-portal');
            if (adminPortalSection) {
                sections.forEach(s => s.classList.remove('active'));
                navLinks.forEach(l => l.classList.remove('active'));
                adminPortalSection.classList.add('active');
                window.history.pushState(null, null, '#admin-portal');
                window.scrollTo({ top: 0, behavior: 'smooth' });
                
                // If already logged in, show editor directly
                if (isAdmin() && adminEditor) {
                    if (adminLogin) adminLogin.style.display = 'none';
                    adminEditor.style.display = 'block';
                } else {
                    // Not logged in, show login
                    if (adminLogin) adminLogin.style.display = 'block';
                    if (adminEditor) adminEditor.style.display = 'none';
                }
            }
        });
    }
    
    // Initialize Google Sign-In
    function initializeGoogleSignIn() {
        if (typeof google === 'undefined' || !google.accounts) {
            console.error('Google Identity Services not loaded');
            if (adminLoginError) {
                adminLoginError.textContent = 'Google Sign-In service is not available. Please refresh the page.';
                adminLoginError.classList.add('show');
            }
            return;
        }
        
        if (GOOGLE_CLIENT_ID === 'YOUR_GOOGLE_CLIENT_ID_HERE') {
            if (adminLoginError) {
                adminLoginError.textContent = 'Google Sign-In is not configured. Please set up your Google Client ID.';
                adminLoginError.classList.add('show');
            }
            return;
        }
        
        google.accounts.id.initialize({
            client_id: GOOGLE_CLIENT_ID,
            callback: handleGoogleSignIn,
            auto_select: false,
            cancel_on_tap_outside: true
        });
        
        // Render the sign-in button
        google.accounts.id.renderButton(
            document.getElementById('google-signin-button'),
            {
                theme: 'outline',
                size: 'large',
                width: '100%',
                text: 'signin_with',
                locale: 'en'
            }
        );
    }
    
    // Handle Google Sign-In callback
    function handleGoogleSignIn(response) {
        try {
            // Decode the JWT token to get user info
            const payload = JSON.parse(atob(response.credential.split('.')[1]));
            const userEmail = payload.email;
            
            // Check if email is in admin list
            if (ADMIN_EMAILS.includes(userEmail.toLowerCase())) {
                // Store admin authentication
                const rememberMe = document.getElementById('rememberMe')?.checked !== false;
                const expiry = rememberMe ? Date.now() + (30 * 24 * 60 * 60 * 1000) : Date.now() + (24 * 60 * 60 * 1000); // 30 days if remember me, else 24 hours
                const authData = {
                    email: userEmail,
                    name: payload.name || userEmail,
                    expiry: expiry,
                    rememberMe: rememberMe
                };
                localStorage.setItem('adminAuth', JSON.stringify(authData));
                
                // Hide login, show editor
                if (adminLogin) adminLogin.style.display = 'none';
                if (adminEditor) adminEditor.style.display = 'block';
                if (adminLoginError) adminLoginError.classList.remove('show');
                
                // Update admin button visibility
                updateAdminButtonVisibility();
            } else {
                // User signed in but is not an admin
                if (adminLoginError) {
                    adminLoginError.textContent = 'This Google account does not have admin access. Please contact an administrator.';
                    adminLoginError.classList.add('show');
                }
                // Sign out the user
                if (typeof google !== 'undefined' && google.accounts) {
                    google.accounts.id.disableAutoSelect();
                }
            }
        } catch (error) {
            console.error('Error processing Google Sign-In:', error);
            if (adminLoginError) {
                adminLoginError.textContent = 'An error occurred during sign-in. Please try again.';
                adminLoginError.classList.add('show');
            }
        }
    }
    
    // Sign out function
    function signOut() {
        localStorage.removeItem('adminAuth');
        if (adminEditor) adminEditor.style.display = 'none';
        if (adminLogin) adminLogin.style.display = 'block';
        if (adminLoginError) adminLoginError.classList.remove('show');
        updateAdminButtonVisibility();
        
        // Clear Google session
        if (typeof google !== 'undefined' && google.accounts) {
            google.accounts.id.disableAutoSelect();
            google.accounts.id.prompt();
        }
    }
    
    // Sign out button handler
    if (signOutBtn) {
        signOutBtn.addEventListener('click', function() {
            signOut();
        });
    }
    
    // Initialize Google Sign-In when DOM is ready and Google script is loaded
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', function() {
            // Wait for Google script to load
            const checkGoogle = setInterval(function() {
                if (typeof google !== 'undefined' && google.accounts) {
                    clearInterval(checkGoogle);
                    initializeGoogleSignIn();
                }
            }, 100);
            
            // Timeout after 5 seconds
            setTimeout(function() {
                clearInterval(checkGoogle);
                if (typeof google === 'undefined' || !google.accounts) {
                    console.error('Google Identity Services failed to load');
                }
            }, 5000);
        });
    } else {
        // DOM already loaded
        const checkGoogle = setInterval(function() {
            if (typeof google !== 'undefined' && google.accounts) {
                clearInterval(checkGoogle);
                initializeGoogleSignIn();
            }
        }, 100);
        
        setTimeout(function() {
            clearInterval(checkGoogle);
        }, 5000);
    }
    
    if (cancelAnnouncementBtn) {
        cancelAnnouncementBtn.addEventListener('click', function() {
            adminEditor.style.display = 'none';
            adminLogin.style.display = 'block';
            announcementEditorForm.reset();
        });
    }
    
    // Helper function to get tag class name
    function getTagClassName(tag) {
        return `tag-${tag.toLowerCase().replace(' ', '-')}`;
    }
    
    // Helper function to archive current announcement
    function archiveCurrentAnnouncement() {
        const currentAnnouncement = document.getElementById('currentAnnouncement');
        if (!currentAnnouncement) return;
        
        const title = currentAnnouncement.querySelector('.announcement-content h4')?.textContent || '';
        const message = currentAnnouncement.querySelector('.announcement-content p')?.textContent || '';
        const tags = Array.from(currentAnnouncement.querySelectorAll('.announcement-tag')).map(tag => tag.textContent);
        const link = currentAnnouncement.querySelector('.archive-link')?.href || '';
        const date = new Date();
        const monthYear = date.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
        const dayMonthYear = date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
        
        // Store archived announcement in localStorage
        const archived = JSON.parse(localStorage.getItem('archivedAnnouncements') || '[]');
        archived.push({
            title,
            message,
            tags,
            link,
            date: dayMonthYear,
            monthYear,
            timestamp: date.toISOString()
        });
        localStorage.setItem('archivedAnnouncements', JSON.stringify(archived));
    }
    
    // Helper function to render tags
    function renderTags(container, tags) {
        container.innerHTML = '';
        tags.forEach(tag => {
            const tagSpan = document.createElement('span');
            tagSpan.className = 'announcement-tag';
            tagSpan.textContent = tag;
            // Get tag name without brackets for class
            const tagName = tag.replace(/[\[\]]/g, '');
            tagSpan.classList.add(getTagClassName(tagName));
            container.appendChild(tagSpan);
        });
    }
    
    if (announcementEditorForm) {
        announcementEditorForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const title = document.getElementById('announcementTitle').value;
            const message = document.getElementById('announcementMessage').value;
            const link = document.getElementById('announcementLink').value;
            
            // Get selected tags from checkboxes
            const selectedTags = Array.from(document.querySelectorAll('input[name="announcementTags"]:checked'))
                .map(checkbox => `[${checkbox.value}]`);
            
            if (selectedTags.length === 0) {
                alert('Please select at least one role tag.');
                return;
            }
            
            // Archive current announcement
            archiveCurrentAnnouncement();
            
            // Update the announcement on the homepage
            const currentAnnouncement = document.getElementById('currentAnnouncement');
            if (currentAnnouncement) {
                const announcementContent = currentAnnouncement.querySelector('.announcement-content');
                const announcementTagsContainer = currentAnnouncement.querySelector('.announcement-tags');
                
                announcementContent.querySelector('h4').textContent = title;
                announcementContent.querySelector('p').textContent = message;
                
                // Update tags
                renderTags(announcementTagsContainer, selectedTags);
                
                // Update optional link if provided
                if (link) {
                    const confirmBtn = currentAnnouncement.querySelector('.confirm-read-btn');
                    if (confirmBtn) {
                        confirmBtn.href = link;
                    }
                }
            }
            
            // Reset form
            announcementEditorForm.reset();
            
            // Show success message
            alert('Announcement updated successfully!');
            
            // Navigate back to home to see the update
            const homeSection = document.getElementById('home');
            if (homeSection) {
                sections.forEach(s => s.classList.remove('active'));
                navLinks.forEach(l => l.classList.remove('active'));
                homeSection.classList.add('active');
                const homeLink = document.querySelector('a[href="#home"]');
                if (homeLink) {
                    homeLink.classList.add('active');
                }
                window.history.pushState(null, null, '#home');
                window.scrollTo({ top: 0, behavior: 'smooth' });
            }
        });
    }

    // ============================================
    // SUB BOARD FUNCTIONALITY
    // ============================================
    
    const createSubRequestBtn = document.getElementById('createSubRequestBtn');
    const subRequestForm = document.getElementById('subRequestForm');
    const subRequestFormElement = document.getElementById('subRequestFormElement');
    const cancelSubRequestBtn = document.getElementById('cancelSubRequestBtn');
    const addShiftBtn = document.getElementById('addShiftBtn');
    const shiftsContainer = document.getElementById('shiftsContainer');
    const subRequestsList = document.getElementById('subRequestsList');
    let shiftCount = 1;
    
    // Toggle sub request form
    if (createSubRequestBtn) {
        createSubRequestBtn.addEventListener('click', function() {
            if (subRequestForm) {
                subRequestForm.style.display = subRequestForm.style.display === 'none' ? 'block' : 'none';
            }
        });
    }
    
    if (cancelSubRequestBtn) {
        cancelSubRequestBtn.addEventListener('click', function() {
            if (subRequestForm) subRequestForm.style.display = 'none';
            if (subRequestFormElement) subRequestFormElement.reset();
            shiftCount = 1;
            // Reset to single shift
            if (shiftsContainer) {
                const shifts = shiftsContainer.querySelectorAll('.shift-entry');
                shifts.forEach((shift, index) => {
                    if (index > 0) shift.remove();
                });
            }
        });
    }
    
    // Add shift entry
    if (addShiftBtn) {
        addShiftBtn.addEventListener('click', function() {
            shiftCount++;
            const shiftEntry = document.createElement('div');
            shiftEntry.className = 'shift-entry';
            shiftEntry.innerHTML = `
                <div class="shift-row">
                    <div class="form-group-inline">
                        <label>Date *</label>
                        <input type="date" class="shift-date" required>
                    </div>
                    <div class="form-group-inline">
                        <label>Time *</label>
                        <input type="time" class="shift-time" required>
                    </div>
                    <div class="form-group-inline">
                        <label>Class/Shift Name *</label>
                        <input type="text" class="shift-name" required placeholder="e.g., Toddler Class">
                    </div>
                    <button type="button" class="remove-shift-btn">×</button>
                </div>
            `;
            if (shiftsContainer) {
                shiftsContainer.appendChild(shiftEntry);
                // Add remove functionality
                const removeBtn = shiftEntry.querySelector('.remove-shift-btn');
                if (removeBtn) {
                    removeBtn.addEventListener('click', function() {
                        shiftEntry.remove();
                    });
                }
            }
        });
    }
    
    // Submit sub request
    if (subRequestFormElement) {
        subRequestFormElement.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const name = document.getElementById('requesterName').value;
            const email = document.getElementById('requesterEmail').value;
            const phone = document.getElementById('requesterPhone').value;
            const roles = Array.from(document.querySelectorAll('input[name="subRoles"]:checked')).map(cb => cb.value);
            const location = document.getElementById('subLocation').value;
            const notes = document.getElementById('subNotes').value;
            
            // Collect shifts
            const shifts = [];
            const shiftEntries = shiftsContainer.querySelectorAll('.shift-entry');
            shiftEntries.forEach(entry => {
                const date = entry.querySelector('.shift-date').value;
                const time = entry.querySelector('.shift-time').value;
                const name = entry.querySelector('.shift-name').value;
                if (date && time && name) {
                    shifts.push({ date, time, name });
                }
            });
            
            if (roles.length === 0) {
                alert('Please select at least one role.');
                return;
            }
            
            if (shifts.length === 0) {
                alert('Please add at least one shift.');
                return;
            }
            
            // Create sub request object
            const subRequest = {
                id: Date.now().toString(),
                requester: { name, email, phone },
                roles,
                location,
                shifts,
                notes,
                status: 'open',
                createdAt: new Date().toISOString(),
                reactions: { canSub: [], cannotSub: [] },
                comments: [],
                filledBy: null
            };
            
            // Save to localStorage
            const subRequests = JSON.parse(localStorage.getItem('subRequests') || '[]');
            subRequests.push(subRequest);
            localStorage.setItem('subRequests', JSON.stringify(subRequests));
            
            // Reset form
            subRequestFormElement.reset();
            if (subRequestForm) subRequestForm.style.display = 'none';
            shiftCount = 1;
            if (shiftsContainer) {
                const shifts = shiftsContainer.querySelectorAll('.shift-entry');
                shifts.forEach((shift, index) => {
                    if (index > 0) shift.remove();
                });
            }
            
            // Refresh display
            displaySubRequests();
            
            // Update alert banner
            updateSubAlertBanner();
            
            // Show success message
            alert('Sub request submitted successfully!');
        });
    }
    
    // Display sub requests
    function displaySubRequests(filteredRequests = null) {
        if (!subRequestsList) return;
        
        const requests = filteredRequests || JSON.parse(localStorage.getItem('subRequests') || '[]');
        const openRequests = requests.filter(r => r.status === 'open');
        
        if (openRequests.length === 0) {
            subRequestsList.innerHTML = '<p class="no-requests">No open sub requests at this time.</p>';
            return;
        }
        
        subRequestsList.innerHTML = openRequests.map(request => {
            const shiftsHtml = request.shifts.map(shift => 
                `<div class="shift-display"><strong>${shift.name}</strong> - ${new Date(shift.date).toLocaleDateString()} at ${shift.time}</div>`
            ).join('');
            
            const rolesHtml = request.roles.map(role => `<span class="role-badge">${role}</span>`).join('');
            
            return `
                <div class="sub-request-card" data-id="${request.id}" data-location="${request.location}" data-roles="${request.roles.join(',')}">
                    <div class="sub-request-header">
                        <div>
                            <h4>${request.requester.name}</h4>
                            <div class="sub-request-meta">
                                <span class="location-badge">${request.location}</span>
                                ${rolesHtml}
                            </div>
                        </div>
                        ${isAdmin() ? `<button class="mark-filled-btn" data-id="${request.id}">Mark as Filled</button>` : ''}
                    </div>
                    <div class="sub-request-shifts">
                        ${shiftsHtml}
                    </div>
                    ${request.notes ? `<p class="sub-request-notes">${request.notes}</p>` : ''}
                    <div class="sub-request-actions">
                        <button class="reaction-btn can-sub-btn" data-id="${request.id}" data-type="canSub">
                            <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" style="width: 1rem; height: 1rem;"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 10h4.764a2 2 0 011.789 2.894l-3.5 7A2 2 0 0115.263 21h-4.017c-.163 0-.326-.02-.485-.06L7 20m7-10V5a2 2 0 00-2-2h-.095c-.5 0-.905.405-.905.905 0 .714-.211 1.412-.608 2.006L7 11v9m7-10h-2M7 20H5a2 2 0 01-2-2v-6a2 2 0 012-2h2.5" /></svg>
                            I can sub (${request.reactions.canSub.length})
                        </button>
                        <button class="reaction-btn cannot-sub-btn" data-id="${request.id}" data-type="cannotSub">
                            <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" style="width: 1rem; height: 1rem;"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 14H5.236a2 2 0 01-1.789-2.894l3.5-7A2 2 0 018.736 3h4.018a2 2 0 01.485.06l3.76.94m-7 10v5a2 2 0 002 2h.096c.5 0 .905-.405.905-.904 0-.715.211-1.413.608-2.008L17 13V4m-7 10h2m5-10h2a2 2 0 012 2v6a2 2 0 01-2 2h-2.5" /></svg>
                            Can't sub (${request.reactions.cannotSub.length})
                        </button>
                        <button class="comment-btn" data-id="${request.id}">Add Comment</button>
                    </div>
                    <div class="sub-request-comments" id="comments-${request.id}">
                        ${request.comments.map(comment => `
                            <div class="comment-item">
                                <strong>${comment.author}:</strong> ${comment.text}
                            </div>
                        `).join('')}
                    </div>
                </div>
            `;
        }).join('');
        
        // Add event listeners
        attachSubRequestListeners();
    }
    
    // Attach event listeners to sub request cards
    function attachSubRequestListeners() {
        // Reaction buttons
        document.querySelectorAll('.reaction-btn').forEach(btn => {
            btn.addEventListener('click', function() {
                const requestId = this.dataset.id;
                const type = this.dataset.type;
                handleReaction(requestId, type);
            });
        });
        
        // Comment buttons
        document.querySelectorAll('.comment-btn').forEach(btn => {
            btn.addEventListener('click', function() {
                const requestId = this.dataset.id;
                handleComment(requestId);
            });
        });
        
        // Mark as filled buttons (admin only)
        document.querySelectorAll('.mark-filled-btn').forEach(btn => {
            btn.addEventListener('click', function() {
                const requestId = this.dataset.id;
                markRequestAsFilled(requestId);
            });
        });
    }
    
    // Handle reaction
    function handleReaction(requestId, type) {
        const subRequests = JSON.parse(localStorage.getItem('subRequests') || '[]');
        const request = subRequests.find(r => r.id === requestId);
        if (!request) return;
        
        const userEmail = getAdminEmail() || 'anonymous';
        const otherType = type === 'canSub' ? 'cannotSub' : 'canSub';
        
        // Remove from other type if exists
        request.reactions[otherType] = request.reactions[otherType].filter(r => r.email !== userEmail);
        
        // Toggle in current type
        const existingIndex = request.reactions[type].findIndex(r => r.email === userEmail);
        if (existingIndex >= 0) {
            request.reactions[type].splice(existingIndex, 1);
        } else {
            request.reactions[type].push({ email: userEmail, timestamp: new Date().toISOString() });
            
            // If "I can sub", notify requester and volunteer
            if (type === 'canSub') {
                notifySubAcceptance(request, userEmail);
            }
        }
        
        localStorage.setItem('subRequests', JSON.stringify(subRequests));
        displaySubRequests();
    }
    
    // Handle comment
    function handleComment(requestId) {
        const commentText = prompt('Enter your comment:');
        if (!commentText) return;
        
        const subRequests = JSON.parse(localStorage.getItem('subRequests') || '[]');
        const request = subRequests.find(r => r.id === requestId);
        if (!request) return;
        
        const userEmail = getAdminEmail() || 'Anonymous';
        request.comments.push({
            author: userEmail.split('@')[0],
            text: commentText,
            timestamp: new Date().toISOString()
        });
        
        localStorage.setItem('subRequests', JSON.stringify(subRequests));
        displaySubRequests();
    }
    
    // Mark request as filled (admin only)
    function markRequestAsFilled(requestId) {
        if (!isAdmin()) return;
        
        const subRequests = JSON.parse(localStorage.getItem('subRequests') || '[]');
        const request = subRequests.find(r => r.id === requestId);
        if (!request) return;
        
        request.status = 'filled';
        request.filledAt = new Date().toISOString();
        
        localStorage.setItem('subRequests', JSON.stringify(subRequests));
        displaySubRequests();
        updateSubAlertBanner();
    }
    
    // Notify sub acceptance
    function notifySubAcceptance(request, volunteerEmail) {
        // Get volunteer info (in real app, this would come from user database)
        const volunteerName = volunteerEmail.split('@')[0];
        
        // Store notification for requester
        const notifications = JSON.parse(localStorage.getItem('notifications') || '[]');
        notifications.push({
            type: 'sub-accepted',
            to: request.requester.email,
            message: `${volunteerName} can cover your shift!`,
            details: {
                requester: request.requester,
                volunteer: { name: volunteerName, email: volunteerEmail },
                shifts: request.shifts,
                location: request.location
            },
            timestamp: new Date().toISOString(),
            read: false
        });
        localStorage.setItem('notifications', JSON.stringify(notifications));
        
        // Show alert to both parties
        alert(`Sub request accepted! Contact details:\n\nRequester: ${request.requester.name}\nEmail: ${request.requester.email}\nPhone: ${request.requester.phone}\n\nPlease reach out directly to coordinate.`);
    }
    
    // Check for unfilled requests after 24 hours
    function checkUnfilledRequests() {
        const subRequests = JSON.parse(localStorage.getItem('subRequests') || '[]');
        const now = Date.now();
        const oneDay = 24 * 60 * 60 * 1000;
        
        subRequests.forEach(request => {
            if (request.status === 'open') {
                const createdAt = new Date(request.createdAt).getTime();
                if (now - createdAt > oneDay && request.reactions.canSub.length === 0) {
                    // Notify admin
                    const notifications = JSON.parse(localStorage.getItem('adminNotifications') || '[]');
                    const alreadyNotified = notifications.some(n => n.requestId === request.id);
                    if (!alreadyNotified) {
                        notifications.push({
                            type: 'unfilled-sub',
                            requestId: request.id,
                            message: `⚠️ Sub request from ${request.requester.name} (${request.roles.join(', ')}) for ${request.shifts[0].date} at ${request.shifts[0].time} is still unfilled.`,
                            timestamp: new Date().toISOString(),
                            read: false
                        });
                        localStorage.setItem('adminNotifications', JSON.stringify(notifications));
                    }
                }
            }
        });
    }
    
    // Filter sub requests
    function filterSubRequests() {
        const locationFilter = document.querySelector('.filter-tag[data-filter="location"].active')?.dataset.value || 'all';
        const roleFilter = document.querySelector('.filter-tag[data-filter="role"].active')?.dataset.value || 'all';
        const searchTerm = document.getElementById('subSearch')?.value.toLowerCase() || '';
        
        const allRequests = JSON.parse(localStorage.getItem('subRequests') || '[]');
        let filtered = allRequests.filter(request => {
            if (request.status !== 'open') return false;
            if (locationFilter !== 'all' && request.location !== locationFilter) return false;
            if (roleFilter !== 'all' && !request.roles.includes(roleFilter)) return false;
            if (searchTerm) {
                const searchable = `${request.requester.name} ${request.shifts.map(s => s.name).join(' ')} ${request.shifts.map(s => s.date).join(' ')}`.toLowerCase();
                if (!searchable.includes(searchTerm)) return false;
            }
            return true;
        });
        
        displaySubRequests(filtered);
    }
    
    // Filter event listeners
    document.querySelectorAll('.filter-tag').forEach(btn => {
        btn.addEventListener('click', function() {
            const filterType = this.dataset.filter;
            document.querySelectorAll(`.filter-tag[data-filter="${filterType}"]`).forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            filterSubRequests();
        });
    });
    
    if (document.getElementById('subSearch')) {
        document.getElementById('subSearch').addEventListener('input', filterSubRequests);
    }
    
    // Update sub alert banner on homepage
    function updateSubAlertBanner() {
        const subAlertBanner = document.getElementById('subAlertBanner');
        const unfilledCountEl = document.getElementById('unfilledCount');
        if (!subAlertBanner || !unfilledCountEl) return;
        
        const subRequests = JSON.parse(localStorage.getItem('subRequests') || '[]');
        const unfilledCount = subRequests.filter(r => r.status === 'open').length;
        
        if (unfilledCount > 0) {
            unfilledCountEl.textContent = unfilledCount;
            subAlertBanner.style.display = 'block';
        } else {
            subAlertBanner.style.display = 'none';
        }
    }
    
    // Initial display
    displaySubRequests();
    
    // Check for unfilled requests every hour
    setInterval(checkUnfilledRequests, 60 * 60 * 1000);
    checkUnfilledRequests();
    
    // Initial check for alert banner
    updateSubAlertBanner();
    
    // Update admin button visibility for shoutouts
    function updateShoutoutEditButton() {
        const editBtn = document.getElementById('editShoutoutBtn');
        if (editBtn && isAdmin()) {
            editBtn.style.display = 'block';
        } else if (editBtn) {
            editBtn.style.display = 'none';
        }
    }
    
    updateShoutoutEditButton();
    
    // ============================================
    // MOCK JACKRABBIT DATA ADAPTER
    // ============================================
    
    // Toggle this to switch between mock and real data
    const USE_REAL_JACKRABBIT = false; // Set to TRUE when ready to test real API
    
    // Mock JackRabbit Classes Data
    const mockJRClasses = [
        {
            id: 'C101',
            name: 'Rhythmic Level 3',
            level: 'Level 3',
            location: 'Needham - Studio A',
            startTime: '2025-11-15T15:30:00',
            endTime: '2025-11-15T17:00:00',
            assignedCoach: 'Emily Chow',
            ageGroup: '8-10 years',
            capacity: 12,
            enrolled: 10
        },
        {
            id: 'C102',
            name: 'Pre-Team Advanced',
            level: 'Pre-Team',
            location: 'Waltham - Studio B',
            startTime: '2025-11-16T16:00:00',
            endTime: '2025-11-16T17:30:00',
            assignedCoach: 'Jacob Li',
            ageGroup: '10-12 years',
            capacity: 15,
            enrolled: 14
        },
        {
            id: 'C103',
            name: 'Toddler Gymnastics',
            level: 'Toddler',
            location: 'Needham - Studio A',
            startTime: '2025-11-17T10:00:00',
            endTime: '2025-11-17T11:00:00',
            assignedCoach: 'Sarah Martinez',
            ageGroup: '3-5 years',
            capacity: 8,
            enrolled: 6
        },
        {
            id: 'C104',
            name: 'XCEL Silver',
            level: 'XCEL',
            location: 'Waltham - Studio C',
            startTime: '2025-11-18T17:00:00',
            endTime: '2025-11-18T18:30:00',
            assignedCoach: 'Emily Chow',
            ageGroup: '11-14 years',
            capacity: 10,
            enrolled: 9
        },
        {
            id: 'C105',
            name: 'Rising Stars',
            level: 'Beginner',
            location: 'Needham - Studio B',
            startTime: '2025-11-19T14:00:00',
            endTime: '2025-11-19T15:00:00',
            assignedCoach: 'Sarah Martinez',
            ageGroup: '6-8 years',
            capacity: 12,
            enrolled: 11
        },
        {
            id: 'C106',
            name: 'JO Competitive Team',
            level: 'JO Level 6',
            location: 'Waltham - Main Gym',
            startTime: '2025-11-20T16:30:00',
            endTime: '2025-11-20T19:00:00',
            assignedCoach: 'Emily Chow',
            ageGroup: '12-16 years',
            capacity: 8,
            enrolled: 8
        }
    ];
    
    // Mock JackRabbit API Adapter
    const JackRabbitAPI = {
        // Configuration - Replace these with your actual JackRabbit API details
        config: {
            apiKey: 'YOUR_JACKRABBIT_API_KEY_HERE',
            apiBaseUrl: 'https://api.jackrabbitclass.com/v1', // Replace with real URL
            classesEndpoint: '/classes' // Adjust based on JR API docs
        },
        
        // Simulate fetching classes (eventually replace with real API call)
        async getClasses() {
            if (USE_REAL_JACKRABBIT) {
                // REAL JACKRABBIT API CALL
                return await this.getRealClasses();
            } else {
                // MOCK DATA (for testing)
                await new Promise(resolve => setTimeout(resolve, 300)); // Simulate delay
                return mockJRClasses;
            }
        },
        
        // Real JackRabbit API call
        async getRealClasses() {
            try {
                console.log('📡 Fetching from real JackRabbit API...');
                
                const response = await fetch(`${this.config.apiBaseUrl}${this.config.classesEndpoint}`, {
                    method: 'GET',
                    headers: {
                        'Authorization': `Bearer ${this.config.apiKey}`,
                        'Content-Type': 'application/json'
                    }
                });
                
                if (!response.ok) {
                    throw new Error(`JackRabbit API error: ${response.status} ${response.statusText}`);
                }
                
                const data = await response.json();
                console.log('✅ JackRabbit data received:', data);
                
                // Transform JackRabbit data to match our format
                return this.transformJRData(data);
                
            } catch (error) {
                console.error('❌ Error fetching JackRabbit classes:', error);
                console.warn('⚠️ Falling back to mock data');
                // Fall back to mock data if API fails
                return mockJRClasses;
            }
        },
        
        // Transform JackRabbit's data format to match what our UI expects
        transformJRData(jrData) {
            console.log('🔄 Transforming JackRabbit data...');
            
            // Adjust this based on JackRabbit's actual API response structure
            // This is a guess - you'll need to update based on real data
            const classes = jrData.classes || jrData.data || jrData;
            
            return classes.map(cls => ({
                id: cls.classId || cls.id || cls.ClassID,
                name: cls.className || cls.name || cls.ClassName,
                level: cls.level || cls.classLevel || cls.Level,
                location: cls.location || `${cls.facility || cls.Facility} - ${cls.room || cls.Room}`,
                startTime: cls.startDateTime || cls.startTime || cls.StartTime,
                endTime: cls.endDateTime || cls.endTime || cls.EndTime,
                assignedCoach: cls.instructorName || cls.coach || cls.Instructor,
                ageGroup: cls.ageRange || cls.ageGroup || cls.AgeGroup || 'All ages',
                capacity: cls.maxStudents || cls.capacity || cls.MaxStudents || 12,
                enrolled: cls.enrolledCount || cls.enrolled || cls.EnrolledCount || 0
            }));
        },
        
        // Get classes for a specific coach
        async getClassesByCoach(coachName) {
            const allClasses = await this.getClasses();
            return allClasses.filter(cls => cls.assignedCoach === coachName);
        },
        
        // Get classes by location
        async getClassesByLocation(location) {
            const allClasses = await this.getClasses();
            return allClasses.filter(cls => cls.location.includes(location));
        }
    };
    
    // ============================================
    // SCHEDULE/CLASSES DISPLAY
    // ============================================
    
    let scheduleFilter = 'all'; // 'all' or 'my'
    let currentUserName = 'Emily Chow'; // This should come from Google Sign-In eventually
    
    // Display classes on calendar page
    async function displaySchedule() {
        const scheduleContainer = document.getElementById('scheduleDisplay');
        if (!scheduleContainer) return;
        
        // Show loading
        scheduleContainer.innerHTML = '<p class="loading-text">Loading classes...</p>';
        
        try {
            let classes;
            if (scheduleFilter === 'my') {
                classes = await JackRabbitAPI.getClassesByCoach(currentUserName);
            } else {
                classes = await JackRabbitAPI.getClasses();
            }
            
            if (classes.length === 0) {
                scheduleContainer.innerHTML = '<p class="no-classes-message">No classes found</p>';
                return;
            }
            
            // Sort classes by start time
            classes.sort((a, b) => new Date(a.startTime) - new Date(b.startTime));
            
            // Generate HTML for classes
            const classesHTML = classes.map(cls => {
                const startDate = new Date(cls.startTime);
                const endDate = new Date(cls.endTime);
                
                const dateStr = startDate.toLocaleDateString('en-US', { 
                    weekday: 'short', 
                    month: 'short', 
                    day: 'numeric',
                    year: 'numeric'
                });
                const startTimeStr = startDate.toLocaleTimeString('en-US', { 
                    hour: 'numeric', 
                    minute: '2-digit' 
                });
                const endTimeStr = endDate.toLocaleTimeString('en-US', { 
                    hour: 'numeric', 
                    minute: '2-digit' 
                });
                
                const spotsLeft = cls.capacity - cls.enrolled;
                const spotsClass = spotsLeft <= 2 ? 'spots-low' : 'spots-ok';
                
                return `
                    <div class="class-card">
                        <div class="class-header">
                            <h4 class="class-name">${cls.name}</h4>
                            <span class="class-level-badge">${cls.level}</span>
                        </div>
                        <div class="class-details">
                            <div class="class-detail-row">
                                <svg class="detail-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                                <span>${dateStr}</span>
                            </div>
                            <div class="class-detail-row">
                                <svg class="detail-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                                <span>${startTimeStr} - ${endTimeStr}</span>
                            </div>
                            <div class="class-detail-row">
                                <svg class="detail-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                                <span>${cls.location}</span>
                            </div>
                            <div class="class-detail-row">
                                <svg class="detail-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
                                <span>${cls.assignedCoach}</span>
                            </div>
                            <div class="class-detail-row">
                                <svg class="detail-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" /></svg>
                                <span>${cls.ageGroup} • ${cls.enrolled}/${cls.capacity} enrolled</span>
                                <span class="spots-indicator ${spotsClass}">${spotsLeft} spots left</span>
                            </div>
                        </div>
                    </div>
                `;
            }).join('');
            
            scheduleContainer.innerHTML = classesHTML;
            
        } catch (error) {
            console.error('Error loading classes:', error);
            scheduleContainer.innerHTML = '<p class="error-message">Error loading classes. Please try again.</p>';
        }
    }
    
    // Filter button handlers
    const filterAllBtn = document.getElementById('filterAll');
    const filterMyBtn = document.getElementById('filterMy');
    
    if (filterAllBtn) {
        filterAllBtn.addEventListener('click', function() {
            scheduleFilter = 'all';
            filterAllBtn.classList.add('active');
            filterMyBtn.classList.remove('active');
            displaySchedule();
        });
    }
    
    if (filterMyBtn) {
        filterMyBtn.addEventListener('click', function() {
            scheduleFilter = 'my';
            filterMyBtn.classList.add('active');
            filterAllBtn.classList.remove('active');
            displaySchedule();
        });
    }
    
    // Load schedule when calendar section is active
    const calendarSection = document.getElementById('calendar');
    if (calendarSection) {
        // Initial load if calendar is the active section
        if (calendarSection.classList.contains('active')) {
            displaySchedule();
        }
        
        // Reload when navigating to calendar
        document.querySelectorAll('a[href="#calendar"]').forEach(link => {
            link.addEventListener('click', function() {
                setTimeout(displaySchedule, 100);
            });
        });
    }
    
    // ============================================
    // AI ASSISTANT FUNCTIONALITY
    // ============================================
    
    const aiInput = document.getElementById('aiInput');
    const aiSendBtn = document.getElementById('aiSendBtn');
    const aiMessages = document.getElementById('aiMessages');
    
    // Knowledge base (in production, this would be loaded from files)
    const knowledgeBase = {
        'xcel warmup': 'The Xcel warmup typically includes: 5-10 minutes of light cardio, dynamic stretching, and skill-specific preparation. Refer to the Xcel curriculum guide for detailed warmup protocols.',
        'toddler meltdown': 'For toddler meltdowns: 1) Stay calm and patient, 2) Redirect attention to a favorite activity, 3) Use simple language, 4) Offer choices when possible, 5) Ensure safety first. See the Behavior Management section for more strategies.',
        'dress code': 'Staff dress code: Athletic wear in brand colors (purple, pink, royal blue), closed-toe athletic shoes, and Boston Rhythmic branded apparel when available. See the Staff Handbook for complete dress code guidelines.',
        'sop': 'Standard Operating Procedures (SOPs) are available in the SOP Library section of the Staff Hub. These cover front desk procedures, safety protocols, and operational guidelines.',
        'curriculum': 'Curriculum resources are available in the Curriculum section, including guides for Toddler, Rising Stars, XCEL, JO, and Competition/Boston Cup programs.',
        'spotting': 'Spotting techniques and safety guidelines are available in the Resources section under Spotting. Always prioritize athlete safety and use proper spotting techniques for all skills.',
        'first aid': 'First aid procedures and safety protocols are available in the Resources section. In case of emergency, call 911 immediately and follow emergency protocols.',
        'onboarding': 'Onboarding materials for both staff and students are available in the Staff Hub under Onboarding. This includes checklists, training videos, and required documents.'
    };
    
    function sendAIMessage() {
        if (!aiInput || !aiMessages) return;
        
        const question = aiInput.value.trim();
        if (!question) return;
        
        // Add user message
        const userMessage = document.createElement('div');
        userMessage.className = 'ai-message ai-user-message';
        userMessage.innerHTML = `<p>${question}</p>`;
        aiMessages.appendChild(userMessage);
        aiInput.value = '';
        
        // Scroll to bottom
        aiMessages.scrollTop = aiMessages.scrollHeight;
        
        // Simulate AI thinking
        const thinkingMessage = document.createElement('div');
        thinkingMessage.className = 'ai-message ai-bot-message ai-thinking';
        thinkingMessage.innerHTML = '<p>Thinking...</p>';
        aiMessages.appendChild(thinkingMessage);
        aiMessages.scrollTop = aiMessages.scrollHeight;
        
        // Generate response (simple keyword matching - in production, use actual AI API)
        setTimeout(() => {
            thinkingMessage.remove();
            const botMessage = document.createElement('div');
            botMessage.className = 'ai-message ai-bot-message';
            
            const questionLower = question.toLowerCase();
            let answer = 'I can help you find information about SOPs, curriculum, policies, behavior management, and more. Could you be more specific about what you\'re looking for?';
            
            // Simple keyword matching
            for (const [key, value] of Object.entries(knowledgeBase)) {
                if (questionLower.includes(key)) {
                    answer = value;
                    break;
                }
            }
            
            botMessage.innerHTML = `<p>${answer}</p>`;
            aiMessages.appendChild(botMessage);
            aiMessages.scrollTop = aiMessages.scrollHeight;
        }, 1000);
    }
    
    if (aiSendBtn) {
        aiSendBtn.addEventListener('click', sendAIMessage);
    }
    
    if (aiInput) {
        aiInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                sendAIMessage();
            }
        });
    }
    
    // ============================================
    // REMEMBER ME FUNCTIONALITY
    // ============================================
    
    const rememberMeCheckbox = document.getElementById('rememberMe');
    
    // Update remember me setting when checkbox changes
    if (rememberMeCheckbox) {
        rememberMeCheckbox.addEventListener('change', function() {
            localStorage.setItem('rememberMe', this.checked);
        });
    }
    
    // Load remember me setting
    const rememberMe = localStorage.getItem('rememberMe') !== 'false';
    if (rememberMeCheckbox) {
        rememberMeCheckbox.checked = rememberMe;
    }
    
    // Update Google Sign-In to respect remember me
    // (This is handled in the handleGoogleSignIn function)
    
    // ============================================
    // PWA SERVICE WORKER REGISTRATION
    // ============================================
    
    if ('serviceWorker' in navigator) {
        window.addEventListener('load', function() {
            navigator.serviceWorker.register('/sw.js')
                .then(function(registration) {
                    console.log('ServiceWorker registration successful');
                })
                .catch(function(err) {
                    console.log('ServiceWorker registration failed: ', err);
                });
        });
    }
    
    // Auto-fill user info if logged in
    function autoFillSubRequestForm() {
        const adminData = localStorage.getItem('adminAuth');
        if (adminData && document.getElementById('requesterName')) {
            try {
                const auth = JSON.parse(adminData);
                if (auth.email) {
                    document.getElementById('requesterEmail').value = auth.email;
                    document.getElementById('requesterName').value = auth.name || auth.email.split('@')[0];
                }
            } catch (e) {
                // Ignore errors
            }
        }
    }
    
    // Auto-fill when form is shown
    if (createSubRequestBtn) {
        createSubRequestBtn.addEventListener('click', function() {
            setTimeout(autoFillSubRequestForm, 100);
        });
    }

});

