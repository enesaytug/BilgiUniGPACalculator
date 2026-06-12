document.addEventListener('DOMContentLoaded', () => {
    const courseList = document.getElementById('course-list');
    const addCourseBtn = document.getElementById('add-course-btn');
    const courseTemplate = document.getElementById('course-row-template');
    
    // Result elements
    const termGpaEl = document.getElementById('term-gpa');
    const termCreditsEl = document.getElementById('term-credits');
    const cumulativeGpaEl = document.getElementById('cumulative-gpa');
    const totalCreditsEl = document.getElementById('total-credits');
    
    // Previous GPA inputs
    const prevCreditsInput = document.getElementById('prev-credits');
    const prevGpaInput = document.getElementById('prev-gpa');

    // Add initial rows
    addCourseRow();
    addCourseRow();
    addCourseRow();
    addCourseRow();

    // Event Listeners
    addCourseBtn.addEventListener('click', addCourseRow);
    
    prevCreditsInput.addEventListener('input', calculateGPA);
    prevGpaInput.addEventListener('input', calculateGPA);

    function addCourseRow() {
        const clone = courseTemplate.content.cloneNode(true);
        const newRow = clone.querySelector('.course-row');
        
        // Add event listeners to new inputs
        const creditsInput = newRow.querySelector('.course-credits');
        const gradeSelect = newRow.querySelector('.course-grade');
        const removeBtn = newRow.querySelector('.btn-remove');
        
        creditsInput.addEventListener('input', calculateGPA);
        gradeSelect.addEventListener('change', calculateGPA);
        
        removeBtn.addEventListener('click', () => {
            newRow.style.opacity = '0';
            newRow.style.transform = 'translateX(20px)';
            setTimeout(() => {
                newRow.remove();
                calculateGPA();
            }, 300); // Wait for transition
        });
        
        courseList.appendChild(newRow);
        calculateGPA();
    }

    function calculateGPA() {
        let termTotalPoints = 0;
        let termTotalCredits = 0;

        // Iterate through course rows
        const rows = document.querySelectorAll('.course-row');
        rows.forEach(row => {
            const creditInput = row.querySelector('.course-credits').value;
            const gradeSelect = row.querySelector('.course-grade').value;

            const credit = parseFloat(creditInput);
            const grade = parseFloat(gradeSelect);

            if (!isNaN(credit) && !isNaN(grade)) {
                termTotalCredits += credit;
                termTotalPoints += (credit * grade);
            }
        });

        // Calculate Term GPA
        const termGpa = termTotalCredits > 0 ? (termTotalPoints / termTotalCredits) : 0;
        
        // Format and display Term GPA
        termGpaEl.textContent = termGpa.toFixed(2);
        termCreditsEl.textContent = termTotalCredits;

        // Calculate Cumulative GPA
        const prevCredits = parseFloat(prevCreditsInput.value) || 0;
        const prevGpa = parseFloat(prevGpaInput.value) || 0;

        let cumulativeGpa = 0;
        const totalCredits = prevCredits + termTotalCredits;

        if (totalCredits > 0) {
            const prevTotalPoints = prevCredits * prevGpa;
            const overallPoints = prevTotalPoints + termTotalPoints;
            cumulativeGpa = overallPoints / totalCredits;
        } else {
            cumulativeGpa = prevGpa;
        }

        // Format and display Cumulative GPA
        cumulativeGpaEl.textContent = cumulativeGpa.toFixed(2);
        totalCreditsEl.textContent = totalCredits;
        
        // Animate numbers for better UX
        animateValue(termGpaEl, parseFloat(termGpaEl.getAttribute('data-prev') || 0), termGpa, 300);
        termGpaEl.setAttribute('data-prev', termGpa);
        
        animateValue(cumulativeGpaEl, parseFloat(cumulativeGpaEl.getAttribute('data-prev') || 0), cumulativeGpa, 300);
        cumulativeGpaEl.setAttribute('data-prev', cumulativeGpa);
    }
    
    // Smooth number animation
    function animateValue(obj, start, end, duration) {
        let startTimestamp = null;
        const step = (timestamp) => {
            if (!startTimestamp) startTimestamp = timestamp;
            const progress = Math.min((timestamp - startTimestamp) / duration, 1);
            obj.innerHTML = (progress * (end - start) + start).toFixed(2);
            if (progress < 1) {
                window.requestAnimationFrame(step);
            }
        };
        window.requestAnimationFrame(step);
    }
});
