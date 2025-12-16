document.getElementById("orderForm").addEventListener("submit", function(e) {
    e.preventDefault();
  
    const name = document.getElementById("name").value;
    const phone = document.getElementById("phone").value;
    const dish = document.getElementById("dish").value;
    const quantity = document.getElementById("quantity").value;
    const address = document.getElementById("address").value;
  
    // Simple confirmation message
    document.getElementById("confirmation").innerText =
      `Thank you, ${name}! Your order for ${quantity} ${dish}(s) has been placed. 
       We will deliver to: ${address}. Contact: ${phone}`;
  });
  