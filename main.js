// <!--
// Name: Hrigdev Thapa
// INFT1206 – Web Development Fundamentals
// File: main.js
// Date: 7 august 2025
// his JavaScript file provides basic interactivity for toggling the comment section visibility and handling new comment submissions. It currently lacks keyboard accessibility and ARIA enhancements, which will be added in future commits.
// functionality for showing/hiding the comments section

// functionality for showing/hiding the comments section

// functionality for showing/hiding the comments section with keyboard accessibility

const showHideBtn = document.querySelector('.show-hide');
const commentWrapper = document.querySelector('.comment-wrapper');

commentWrapper.style.display = 'none';

showHideBtn.setAttribute('tabindex', '0');
showHideBtn.setAttribute('role', 'button');
showHideBtn.setAttribute('aria-expanded', 'false');
showHideBtn.setAttribute('aria-controls', 'comments-section');

showHideBtn.addEventListener('click', toggleComments);
showHideBtn.addEventListener('keydown', function(e) {
  if(e.key === 'Enter' || e.key === ' ' || e.key === 'Spacebar') {
    e.preventDefault();
    toggleComments();
  }
});

function toggleComments() {
  let isHidden = commentWrapper.style.display === 'none';
  if(isHidden) {
    showHideBtn.textContent = 'Hide comments';
    showHideBtn.setAttribute('aria-expanded', 'true');
    commentWrapper.style.display = 'block';
  } else {
    showHideBtn.textContent = 'Show comments';
    showHideBtn.setAttribute('aria-expanded', 'false');
    commentWrapper.style.display = 'none';
  }
}

// functionality for adding a new comment via the comments form

const form = document.querySelector('.comment-form');
const nameField = document.querySelector('#name');
const commentField = document.querySelector('#comment');
const list = document.querySelector('.comment-container');

form.onsubmit = function(e) {
  e.preventDefault();
  submitComment();
};

function submitComment() {
  const listItem = document.createElement('li');
  const namePara = document.createElement('p');
  const commentPara = document.createElement('p');
  const nameValue = nameField.value;
  const commentValue = commentField.value;

  namePara.textContent = nameValue;
  commentPara.textContent = commentValue;

  list.appendChild(listItem);
  listItem.appendChild(namePara);
  listItem.appendChild(commentPara);

  nameField.value = '';
  commentField.value = '';
}
