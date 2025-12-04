document.getElementById('submission-form').addEventListener('submit', function(event) {
    event.preventDefault();

   
    const section = document.getElementById('section').value;
    const principalAuthor = document.getElementById('principal-author').value;
    const correspondingAuthor = document.getElementById('corresponding-author').value;
    const correspondingEmail = document.getElementById('corresponding-email').value;
    const manuscriptTitle = document.getElementById('manuscript-title').value;
    const manuscriptFile = document.getElementById('manuscript-file').files[0];
    const copyrightFile = document.getElementById('copyright-file').files[0];
    const message = document.getElementById('message').value;

    
    const formData = new FormData();
    formData.append('section', section);
    formData.append('principalAuthor', principalAuthor);
    formData.append('correspondingAuthor', correspondingAuthor);
    formData.append('correspondingEmail', correspondingEmail);
    formData.append('manuscriptTitle', manuscriptTitle);
    formData.append('manuscriptFile', manuscriptFile);
    formData.append('copyrightFile', copyrightFile);
    formData.append('message', message);

    
    console.log('Form submission successful!', section, principalAuthor, correspondingAuthor, correspondingEmail, manuscriptTitle);
    alert('Your submission has been sent to the admin!');
    
    
});