document.addEventListener("DOMContentLoaded", () => {
    const invoiceTableBody = document.querySelector("#invoice-table tbody");
    const subtotalEl = document.getElementById("subtotal");
    const taxEl = document.getElementById("tax");
    const totalEl = document.getElementById("total");

    // Add product to the table
    document.getElementById("add-product").addEventListener("click", () => {
        const productName = document.getElementById("product-name").value;
        const quantity = parseInt(document.getElementById("quantity").value, 10);
        const price = parseFloat(document.getElementById("price").value);

        if (productName && quantity > 0 && price > 0) {
            const total = (quantity * price).toFixed(2);
            const row = document.createElement("tr");
            row.innerHTML = `
                <td>${productName}</td>
                <td>${quantity}</td>
                <td>₹${price.toFixed(2)}</td>
                <td>₹${total}</td>
                <td><button class="delete-btn">Delete</button></td>
            `;
            invoiceTableBody.appendChild(row);

            // Add event listener to the delete button
            row.querySelector(".delete-btn").addEventListener("click", () => {
                row.remove();
                updateTotals();
            });

            // Clear inputs
            document.getElementById("product-name").value = "";
            document.getElementById("quantity").value = 1;
            document.getElementById("price").value = "";

            updateTotals();
        } else {
            alert("Please fill out all fields correctly!");
        }
    });

    // Update subtotal, tax, and total
    function updateTotals() {
        let subtotal = 0;
        invoiceTableBody.querySelectorAll("tr").forEach(row => {
            const total = parseFloat(row.cells[3].textContent.replace("₹", ""));
            subtotal += total;
        });
        const tax = subtotal * 0.1; // 10% tax
        const total = subtotal + tax;

        subtotalEl.textContent = `₹${subtotal.toFixed(2)}`;
        taxEl.textContent = `₹${tax.toFixed(2)}`;
        totalEl.textContent = `₹${total.toFixed(2)}`;
    }

    // Generate invoice (placeholder for further functionality)
    document.getElementById("generate-invoice").addEventListener("click", () => {
        alert("Invoice Generated Successfully!");
        // Additional functionality can be added here (e.g., save/export)
    });
});



//delivery challan//
document.addEventListener("DOMContentLoaded", () => {
    // Add row to Delivery Challan table
    document.getElementById("add-row").addEventListener("click", (e) => {
        e.preventDefault();
        const tableBody = document.querySelector("#challan-table tbody");
        const newRow = `
            <tr>
                <td><input type="text" placeholder="Enter item name"></td>
                <td><input type="number" placeholder="Enter quantity"></td>
                <td><input type="text" placeholder="Enter remarks"></td>
            </tr>`;
        tableBody.insertAdjacentHTML("beforeend", newRow);
    });

    // Generate Delivery Challan PDF
    document.getElementById("generate-challan").addEventListener("click", () => {
        const { jsPDF } = window.jspdf;
        const doc = new jsPDF();

        // Add logo
        const logo = new Image();
        logo.src = "assets/logo.png";
        logo.onload = () => {
            doc.addImage(logo, "PNG", 10, 10, 30, 30);

            // Title
            doc.setFontSize(16);
            doc.text("Delivery Challan", 105, 20, { align: "center" });

            // Customer Details
            const customerName = document.getElementById("customer-name").value || "N/A";
            const customerAddress = document.getElementById("customer-address").value || "N/A";
            const deliveryDate = document.getElementById("delivery-date").value || "N/A";
            const challanNumber = document.getElementById("challan-number").value || "N/A";

            doc.setFontSize(12);
            doc.text(`Customer Name: ${customerName}`, 10, 50);
            doc.text(`Address: ${customerAddress}`, 10, 60);
            doc.text(`Delivery Date: ${deliveryDate}`, 10, 70);
            doc.text(`Challan Number: ${challanNumber}`, 10, 80);

            // Delivery Details Table
            let y = 90;
            doc.text("Item", 10, y);
            doc.text("Quantity", 80, y);
            doc.text("Remarks", 150, y);
            y += 10;

            const rows = document.querySelectorAll("#challan-table tbody tr");
            rows.forEach(row => {
                const columns = row.querySelectorAll("input");
                doc.text(columns[0].value || "-", 10, y);  // Item
                doc.text(columns[1].value || "-", 80, y); // Quantity
                doc.text(columns[2].value || "-", 150, y); // Remarks
                y += 10;
            });

            // Save PDF
            doc.save("delivery-challan.pdf");
        };
    });
});




//productpage//
document.addEventListener("DOMContentLoaded", () => {
    const productForm = document.getElementById("product-form");
    const productImageInput = document.getElementById("product-image");
    const previewImage = document.getElementById("preview-image");

    // Handle Image Preview
    productImageInput.addEventListener("change", (event) => {
        const file = event.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (e) => {
                previewImage.src = e.target.result;
                previewImage.style.display = "block";
            };
            reader.readAsDataURL(file);
        } else {
            previewImage.style.display = "none";
        }
    });

    // Handle Form Submission
    productForm.addEventListener("submit", (e) => {
        e.preventDefault();

        // Collect product data
        const productData = {
            name: document.getElementById("product-name").value,
            hsnCode: document.getElementById("hsn-code").value,
            description: document.getElementById("description").value,
            criteria: document.getElementById("criteria").value,
            price: document.getElementById("price").value,
            discount: document.getElementById("discount").value,
            tax: document.getElementById("tax").value,
        };

        console.log("Product Data:", productData);

        // Mock save
        alert("Product saved successfully!");
        productForm.reset();
        previewImage.style.display = "none";
    });
});
 