// <!--
// Name: Hrigdev Thapa
// INFT1206 – Web Development Fundamentals
// File: main.js
// Date: 7 august 2025
// his JavaScript file provides basic interactivity for toggling the comment section visibility and handling new comment submissions. It currently lacks keyboard accessibility and ARIA enhancements, which will be added in future commits.
// functionality for showing/hiding the comments section

// functionality for showing/hiding the comments section

// functionality for showing/hiding the comments section with keyboard accessibility

// Select elements for show/hide comments
const showHideBtn = document.querySelector('.show-hide');
const commentWrapper = document.querySelector('.comment-wrapper');

// Initially hide comments
commentWrapper.style.display = 'none';

// Make show/hide button keyboard accessible and toggle comments
showHideBtn.setAttribute('tabindex', '0'); // make focusable
showHideBtn.setAttribute('role', 'button');
showHideBtn.setAttribute('aria-expanded', 'false');

showHideBtn.onclick = toggleComments;
showHideBtn.onkeydown = function(e) {
  if (e.key === 'Enter' || e.key === ' ') {
    e.preventDefault();
    toggleComments();
  }
};

function toggleComments() {
  const isHidden = commentWrapper.style.display === 'none';
  if (isHidden) {
    commentWrapper.style.display = 'block';
    showHideBtn.textContent = 'Hide comments';
    showHideBtn.setAttribute('aria-expanded', 'true');
  } else {
    commentWrapper.style.display = 'none';
    showHideBtn.textContent = 'Show comments';
    showHideBtn.setAttribute('aria-expanded', 'false');
  }
}

// Handle comment form submission
const form = document.querySelector('.comment-form');
const nameField = document.querySelector('#name');
const commentField = document.querySelector('#comment');
const list = document.querySelector('.comment-container');

form.onsubmit = function(e) {
  e.preventDefault();
  submitComment();
};

function submitComment() {
  const nameValue = nameField.value.trim();
  const commentValue = commentField.value.trim();

  if (!nameValue || !commentValue) {
    alert('Please enter both your name and comment.');
    return;
  }

  const listItem = document.createElement('li');

  // Create name paragraph, bold for emphasis
  const namePara = document.createElement('p');
  namePara.textContent = nameValue;
  namePara.style.fontWeight = 'bold';

  // Create comment paragraph
  const commentPara = document.createElement('p');
  commentPara.textContent = commentValue;

  listItem.appendChild(namePara);
  listItem.appendChild(commentPara);

  list.appendChild(listItem);

  // Clear form fields after submission
  nameField.value = '';
  commentField.value = '';
  
  // Optionally, set focus back to name field for easier multiple comments
  nameField.focus();
}
