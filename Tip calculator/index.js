function calculateTip(){

    let bill = Number(document.getElementById("bill").value);

    let tip = Number(document.getElementById("tip").value);

    let tipAmount = (bill * tip) / 100;

    let total = bill + tipAmount;

    let result = document.getElementById("result");

    result.innerHTML =

    `<div class="bill" id="billBox">

        <h2>Restaurant Bill</h2>

        <div class="row" id="tipAmount">
            <span>Tip Amount</span>
            <span>₹${tipAmount}</span>
        </div>

        <div class="row total">
            <span>Total Amount</span>
            <span>₹${total}</span>
        </div>

    </div>`;

    let tipBox = document.getElementById("tipAmount");

    tipBox.style.border = "2px dashed gray";
    tipBox.style.padding = "10px";
    tipBox.style.marginTop = "10px";
    tipBox.style.marginBottom = "10px";
}