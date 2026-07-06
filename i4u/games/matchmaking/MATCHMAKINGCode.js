
function goToPage2() {
    const page1 = document.getElementById('page-1');
    const page2 = document.getElementById('page-2');
    
    page1.classList.remove('active-page');
    page1.style.display = 'none'; 
    
    page2.classList.add('active-page');
}

function calculateMatch() {
    const name1 = document.getElementById('name1').value.trim().toLowerCase();
    const name2 = document.getElementById('name2').value.trim().toLowerCase();
    const resultDiv = document.getElementById('result');

    if (name1 === "" || name2 === "") {
        alert("Please enter both names!");
        return;
    }

    let combinedString = name1 + name2;
    let sum = 0;
    
    for (let i = 0; i < combinedString.length; i++) {
        sum += combinedString.charCodeAt(i);
    }

    let score = (sum % 61) + 40; 

    // Reveal result text
    resultDiv.innerHTML = `❤️ ${score}% ❤️`;
    resultDiv.style.display = 'block';
}