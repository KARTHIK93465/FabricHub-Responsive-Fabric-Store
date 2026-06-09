    function sub(e) {
        event.preventDefault()
        alert("Form Submitted")
        console.log(data);

    }
    var data = {
        "email": "",
    }
    function change(e) {
        data.email = e.target.value
    }
    
    function pspk() {
      document.getElementById("pspk").textContent="sign out"
      
    }
    function log() {
      alert("Logout successfull ")
      
    }


    const form = document.getElementById('form');
  
  function sai(){
    document.getElementById("thik").style.display = "none" ;
    document.getElementById("kar").style.display = "block" ;
  }
  if (form) {
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const username = document.getElementById('username').value;
      const password = document.getElementById('password').value;
      const email = document.getElementById('email').value;
    
      console.log(`Username: ${username}`);
      console.log(`Password: ${password}`);
      console.log(`Email: ${email}`);
      alert("You've successfully signed in")
      document.getElementById("kar").style.display = "none" ;
      document.getElementById("thik").style.display = "block" ;
    });
  }



  function fe() {
    alert("Your details have noted")
    
  }







document.addEventListener('DOMContentLoaded', () => {
    const progressBars = document.querySelectorAll('.progress-bar');
    progressBars.forEach(bar => {
        const width = bar.style.width;
        bar.style.setProperty('--progress-width', width);
        bar.style.width = '0';
        setTimeout(() => {
            bar.style.width = width;
        }, 100);
    });
});


function sortProducts() {
  const container = document.getElementById('productContainer');
  const products = Array.from(container.getElementsByClassName('product'));
  const sortValue = document.getElementById('sort').value;

  let sortedProducts;
  if (sortValue === 'lowToHigh') {
      sortedProducts = products.sort((a, b) => parseFloat(a.dataset.price) - parseFloat(b.dataset.price));
  } else if (sortValue === 'highToLow') {
      sortedProducts = products.sort((a, b) => parseFloat(b.dataset.price) - parseFloat(a.dataset.price));
  } else {
      sortedProducts = products.sort((a, b) => parseInt(a.dataset.index) - parseInt(b.dataset.index));
  }

  container.innerHTML = '';
  sortedProducts.forEach(product => container.appendChild(product));
}

document.addEventListener('DOMContentLoaded', () => {
  const products = document.querySelectorAll('.product');
  products.forEach((product, index) => {
      product.dataset.index = index;
  });

  sortProducts();
});









            function sub() {
                const email = document.getElementById('email').value;
                const errorMessage = document.getElementById('error-message');
                const emailPattern = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/;
    
                if (!emailPattern.test(email)) {
                    errorMessage.textContent = 'Please enter a valid email address.';
                } else {
                    errorMessage.textContent = '';
                    alert('Email submitted successfully!');
                    console.log(email)
                }
            }
 
    
