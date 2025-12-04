const journals = [
    {
        title: "International Journal of Physical Science",
        description: "Covers research in physics, material sciences, and physical phenomena.",
        image: "WhatsApp Image 2025-04-20 at 10.53.35_dcdd1044.jpg" // Add the image path here
    },
    {
        title: "International Journal of Biological Science",
        description: `
          <h2 style="color: #2c3e50;">GIAR-International Journal of Biological Sciences</h2>
          <p>
            The <strong>GIAR-International Journal of Biological Sciences</strong> is regulated by a leading multidisciplinary scientific publication that aims for Scientists, Students, and Professionals to publish Scientific Papers, Manuscripts, etc. It delivers a comprehensive overview of the world’s largest outputs in the field of Science and Technology including:
          </p>
          <p>
            <em>Biotechnology, Medical Biology, Plant Biology, Animal Biology, Nanobiotechnology, Agriculture Biotechnology, Methods in Biotechnology, Applied Biology, Molecular Biology, Bioinformatics, Microbiology, Proteomics, Biostatistics, Genetics, Biochemistry, Cardiology, Cancer Biology, Pharmacology</em> etc.
          </p>
          <p>
            The journal works to deliver novel research and publish manuscripts/papers <strong>monthly</strong> to delve into advanced research undergoing at the <strong>GoldSmith Institute of Advanced Research (GIAR)</strong>.
          </p>
          <ul>
            <li>Free for GIARians</li>
            <li>Others need membership or payment for open access</li>
            <li>Publication time: <strong>2 months</strong> after rigorous review</li>
            <li>Editing guidelines must be followed</li>
            <li>First five publications are <strong>free</strong>; afterward, membership or fees apply</li>
          </ul>
      
          <h3 style="margin-top: 20px; color: #2c3e50;">Editorial Board Members</h3>
          <ul style="list-style: none; padding: 0;">
            <li>
              <img src="arli.jpg" class="editor-img">
              <strong>Dr. Arli Aditya Parikesit</strong> – Editor-in-Chief (Indonesia) <br>
              <em>Professor, International Institute for Life-Sciences (i3L), Indonesia</em><br>
              Specialization: Bioinformatics <br>
              Email: johnkecops@yahoo.co.uk
            </li>
            <hr>
            <li>
              <img src="rajan.jpg" class="editor-img">
              <strong>Dr. Rajan Sharma</strong> – Executive Editor (India) <br>
              <em>Assistant Professor, Guru Nanak Dev University, Amritsar, Punjab, India</em><br>
              Specialization: Biotechnology <br>
              Email: sharmarajans21@gmail.com
            </li>
            <hr>
            <li>
              <img src="bhavin.jpg" class="editor-img">
              <strong>Dr. Bhavin Kumar</strong> – Associate Editor (India) <br>
              <em>Assistant Professor, Madhav University, Rajasthan, India</em><br>
              Specialization: Biotechnology <br>
              Email: dr.bhavinsoni1505@gmail.com
            </li>
            <hr>
            <li>
              <img src="pranav.jpg" class="editor-img">
              <strong>Dr. Pranav Prabhakar</strong> – Associate Editor (India) <br>
              <em>Professor (Deputy Director Research), Parul University, Gujarat, India</em><br>
              Specialization: Biotechnology <br>
              Email: Prabhakar.iitm@gmail.com
            </li>
            <hr>
            <li>
              <img src="neerajgupta.jpg" class="editor-img">
              <strong>Dr. Niraj Gupta</strong> – Associate Editor (India) <br>
              <em>Assistant Professor, College for Pharmacy, Agara, Uttar Pradesh, India</em><br>
              Specialization: Pharmacy <br>
              Email: nirajg261@gmail.com
            </li>
            <hr>
            <li>
              <img src="utsav.jpg" class="editor-img">
              <strong>Dr. Utsav Nepal</strong> – Associate Editor (Nepal) <br>
              <em>Quality Control Manager, Kantipur Pharmaceuticals Lab Ltd., Nepal</em><br>
              Specialization: Pharmacy <br>
              Email: nep_utsav@yahoo.com
            </li>
            <hr>
            <li>
              <img src="poonamsingh.jpg" class="editor-img">
              <strong>Dr. Poonam Singh</strong> – Associate Editor (India) <br>
              <em>Assistant Professor, Amity University, Noida, Uttar Pradesh, India</em><br>
              Specialization: Biotechnology <br>
              Email: pssingh1@amity.edu
            </li>
          </ul>
      
          <h3 style="margin-top: 20px; color: #2c3e50;">Reviewers</h3>
          <ul>
            <li><strong>Ms. Sanjana Gupta</strong> – CEO GIAR – Biotechnology</li>
            <li><strong>Ms. Mansi Gupta</strong> – GIAR Corporate Ambassador (India) – Biotechnology</li>
          </ul>
        `,
        image: "WhatsApp Image 2025-04-20 at 10.53.35_373966f7.jpg"
      },
      
    
    {
        title: "International Journal of Chemical Science",
        description: "Publishes chemical research including organic, inorganic, and physical chemistry.",
        image: "WhatsApp Image 2025-04-20 at 10.53.35_55ffbb6c.jpg"
    },
    {
        title: "International Journal of Environment Science",
        description: "Discusses environmental studies, sustainability, and ecological research.",
        image: "WhatsApp Image 2025-04-20 at 10.53.36_6bc6d86e.jpg"
    },
    {
        title: "International Journal of Mathematical Science",
        description: "Dedicated to mathematics, statistics, and computational methods.",
        image: "WhatsApp Image 2025-04-20 at 10.53.36_9895f614.jpg"
    },
    {
        title: "International Journal of Applied Research",
        description: "Publishes applied research across multidisciplinary fields.",
        image: "WhatsApp Image 2025-04-20 at 11.09.45_28aeae85.jpg"
    }
];

const categoriesDiv = document.getElementById('categories');
const flipButton = document.getElementById('flipButton');
const detailsDiv = document.getElementById('details');
const journalTitle = document.getElementById('journalTitle');
const journalDescription = document.getElementById('journalDescription');
const journalImage = document.getElementById('journalImage'); // Add an image element in your HTML
const publishBtn = document.getElementById('publishBtn');

// Load categories dynamically
journals.forEach((journal, index) => {
    const div = document.createElement('div');
    div.className = 'category';
    div.innerText = journal.title;
    div.onclick = () => showDetails(index);
    categoriesDiv.appendChild(div);
});

// Flip Button functionality
flipButton.addEventListener('click', () => {
    categoriesDiv.style.display = 'flex';
    flipButton.style.display = 'none'; // Hide the button after flip
});

// Show details
function showDetails(index) {
    journalTitle.innerText = journals[index].title;
    journalDescription.innerHTML = journals[index].description;

    journalImage.src = journals[index].image; // Set the image source
    publishBtn.style.display = 'inline-block';
    
    // Smooth scroll to details
    detailsDiv.scrollIntoView({ behavior: 'smooth' });
}

// Publish button action
publishBtn.addEventListener('click', () => {
    window.location.href = "upload_paper.html"; 
});
