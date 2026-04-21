document.addEventListener('DOMContentLoaded', () => {
    const accordionContainer = document.getElementById('accordion-container');

    // Generate Accordions
    webDevData.forEach((section, index) => {
        // Create the main item wrapper
        const accordionItem = document.createElement('div');
        accordionItem.classList.add('accordion-item');

        // Create the header button
        const accordionHeader = document.createElement('button');
        accordionHeader.classList.add('accordion-header');
        
        // Header inner HTML with text and SVG icon
        accordionHeader.innerHTML = `
            <span>${section.category}</span>
            <span class="accordion-icon">
                <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M6 9L12 15L18 9" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
            </span>
        `;

        // Create the content container
        const accordionContent = document.createElement('div');
        accordionContent.classList.add('accordion-content');
        
        // Generate the links list
        const linkList = document.createElement('ul');
        linkList.classList.add('link-list');
        
        section.links.forEach(link => {
            const listItem = document.createElement('li');
            listItem.classList.add('link-item');
            
            const anchor = document.createElement('a');
            anchor.classList.add('link-anchor');
            anchor.href = link.url !== '#' ? link.url : '#';
            anchor.textContent = link.name;
            
            // Add target blank if it's a real link
            if (link.url !== '#') {
                anchor.target = "_blank";
                anchor.rel = "noopener noreferrer";
            }
            
            listItem.appendChild(anchor);
            linkList.appendChild(listItem);
        });
        
        accordionContent.appendChild(linkList);
        
        // Append header and content to the item
        accordionItem.appendChild(accordionHeader);
        accordionItem.appendChild(accordionContent);
        
        // Event Listener for the accordion toggle
        accordionHeader.addEventListener('click', () => {
            const isActive = accordionItem.classList.contains('active');
            
            // Close all other accordions (Optional UI/UX choice, keeping it standard accordion)
            /*
            document.querySelectorAll('.accordion-item').forEach(item => {
                item.classList.remove('active');
                item.querySelector('.accordion-content').style.maxHeight = null;
            });
            */
            
            if (!isActive) {
                accordionItem.classList.add('active');
                accordionContent.style.maxHeight = accordionContent.scrollHeight + "px";
            } else {
                accordionItem.classList.remove('active');
                accordionContent.style.maxHeight = null;
            }
        });

        // Append to container
        accordionContainer.appendChild(accordionItem);
    });
});
