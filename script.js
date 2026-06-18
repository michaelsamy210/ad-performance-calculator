// 1. DOM Element Selectors
const adSpendInput = document.getElementById('adSpend');
const productCostInput = document.getElementById('productCost'); 
const revenueInput = document.getElementById('revenue');
const calcButton = document.getElementById('calcBtn');

const roasResultSpan = document.getElementById('roasResult');
const roiResultSpan = document.getElementById('roiResult');

// 2. Calculation Event Listener (ES6 Arrow Function)
calcButton.addEventListener("click", () => {
    
    // Convert inputs to numbers
    const spendValue = Number(adSpendInput.value);
    const costValue = Number(productCostInput.value); 
    const revenueValue = Number(revenueInput.value);

    // 3. Defensive Programming & Validation
    if (spendValue <= 0 || revenueValue <= 0 || costValue < 0) {
        alert("Please enter valid numbers greater than zero!");
        return; 
    }

    // 4. Financial Calculations
    const roas = revenueValue / spendValue;
    const totalExpenses = spendValue + costValue; 
    const netProfit = revenueValue - totalExpenses; 
    const roi = (netProfit / totalExpenses) * 100; 

    // 5. Update UI with formatted results
    roasResultSpan.innerText = `${roas.toFixed(2)}x`;
    roiResultSpan.innerText = `${roi.toFixed(2)}%`;
    
    // 6. Dynamic Dynamic Color Coding (Green for profit, Red for loss)
    if (roi < 0) {
        roiResultSpan.style.color = "#ef4444";
        roasResultSpan.style.color = "#ef4444"; 
    } else {
        roiResultSpan.style.color = "#10b981";
        roasResultSpan.style.color = "#10b981"; 
    }
});