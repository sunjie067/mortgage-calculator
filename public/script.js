// City Data - Based on 2024-2025 estimates
const cityData = {
    'new-york': {
        name: 'New York',
        state: 'NY',
        medianHomePrice: 680000,
        propertyTaxRate: 1.72,
        insuranceAnnual: 1200,
        dataSource: 'Zillow, Tax-Rates.org',
        lastUpdated: 'January 2025'
    },
    'los-angeles': {
        name: 'Los Angeles',
        state: 'CA',
        medianHomePrice: 950000,
        propertyTaxRate: 0.72,
        insuranceAnnual: 1400,
        dataSource: 'Zillow, Tax-Rates.org',
        lastUpdated: 'January 2025'
    },
    'chicago': {
        name: 'Chicago',
        state: 'IL',
        medianHomePrice: 320000,
        propertyTaxRate: 2.10,
        insuranceAnnual: 1100,
        dataSource: 'Zillow, Tax-Rates.org',
        lastUpdated: 'January 2025'
    },
    'houston': {
        name: 'Houston',
        state: 'TX',
        medianHomePrice: 295000,
        propertyTaxRate: 2.03,
        insuranceAnnual: 1800,
        dataSource: 'Zillow, Tax-Rates.org',
        lastUpdated: 'January 2025'
    },
    'phoenix': {
        name: 'Phoenix',
        state: 'AZ',
        medianHomePrice: 435000,
        propertyTaxRate: 0.62,
        insuranceAnnual: 1300,
        dataSource: 'Zillow, Tax-Rates.org',
        lastUpdated: 'January 2025'
    },
    'philadelphia': {
        name: 'Philadelphia',
        state: 'PA',
        medianHomePrice: 240000,
        propertyTaxRate: 1.05,
        insuranceAnnual: 1000,
        dataSource: 'Zillow, Tax-Rates.org',
        lastUpdated: 'January 2025'
    },
    'san-antonio': {
        name: 'San Antonio',
        state: 'TX',
        medianHomePrice: 265000,
        propertyTaxRate: 2.18,
        insuranceAnnual: 1600,
        dataSource: 'Zillow, Tax-Rates.org',
        lastUpdated: 'January 2025'
    },
    'san-diego': {
        name: 'San Diego',
        state: 'CA',
        medianHomePrice: 880000,
        propertyTaxRate: 0.74,
        insuranceAnnual: 1300,
        dataSource: 'Zillow, Tax-Rates.org',
        lastUpdated: 'January 2025'
    },
    'dallas': {
        name: 'Dallas',
        state: 'TX',
        medianHomePrice: 340000,
        propertyTaxRate: 2.00,
        insuranceAnnual: 1700,
        dataSource: 'Zillow, Tax-Rates.org',
        lastUpdated: 'January 2025'
    },
    'san-jose': {
        name: 'San Jose',
        state: 'CA',
        medianHomePrice: 1350000,
        propertyTaxRate: 0.76,
        insuranceAnnual: 1500,
        dataSource: 'Zillow, Tax-Rates.org',
        lastUpdated: 'January 2025'
    },
    'austin': {
        name: 'Austin',
        state: 'TX',
        medianHomePrice: 520000,
        propertyTaxRate: 1.81,
        insuranceAnnual: 1600,
        dataSource: 'Zillow, Tax-Rates.org',
        lastUpdated: 'January 2025'
    },
    'jacksonville': {
        name: 'Jacksonville',
        state: 'FL',
        medianHomePrice: 320000,
        propertyTaxRate: 1.08,
        insuranceAnnual: 2000,
        dataSource: 'Zillow, Tax-Rates.org',
        lastUpdated: 'January 2025'
    },
    'fort-worth': {
        name: 'Fort Worth',
        state: 'TX',
        medianHomePrice: 310000,
        propertyTaxRate: 2.05,
        insuranceAnnual: 1700,
        dataSource: 'Zillow, Tax-Rates.org',
        lastUpdated: 'January 2025'
    },
    'columbus': {
        name: 'Columbus',
        state: 'OH',
        medianHomePrice: 260000,
        propertyTaxRate: 1.56,
        insuranceAnnual: 900,
        dataSource: 'Zillow, Tax-Rates.org',
        lastUpdated: 'January 2025'
    },
    'charlotte': {
        name: 'Charlotte',
        state: 'NC',
        medianHomePrice: 380000,
        propertyTaxRate: 1.05,
        insuranceAnnual: 1200,
        dataSource: 'Zillow, Tax-Rates.org',
        lastUpdated: 'January 2025'
    }
};

let currentCity = null;
let currentView = 'yearly';

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    renderCityGrid();
    setupEventListeners();

    // Check URL for city parameter
    const urlParams = new URLSearchParams(window.location.search);
    const cityParam = urlParams.get('city');
    if (cityParam && cityData[cityParam]) {
        selectCity(cityParam);
    }
});

// Render city grid
function renderCityGrid() {
    const cityGrid = document.getElementById('cityGrid');
    cityGrid.innerHTML = '';

    Object.keys(cityData).forEach(cityKey => {
        const city = cityData[cityKey];
        const card = document.createElement('div');
        card.className = 'city-card';
        card.onclick = () => selectCity(cityKey);

        card.innerHTML = `
            <h3>${city.name}</h3>
            <p>${city.state}</p>
            <p style="font-size: 0.85rem; margin-top: 5px;">Median: $${formatNumber(city.medianHomePrice)}</p>
        `;

        cityGrid.appendChild(card);
    });
}

// Select city
function selectCity(cityKey) {
    currentCity = cityKey;
    const city = cityData[cityKey];

    // Update URL
    const url = new URL(window.location);
    url.searchParams.set('city', cityKey);
    window.history.pushState({}, '', url);

    // Update page title
    document.title = `${city.name} Mortgage Calculator - Calculate Home Loan Payments`;

    // Hide city selector, show calculator
    document.getElementById('citySelector').style.display = 'none';
    document.getElementById('calculatorSection').style.display = 'block';

    // Update city title
    document.getElementById('cityTitle').textContent = `${city.name}, ${city.state} Mortgage Calculator`;

    // Pre-fill form with city data
    document.getElementById('homePrice').value = city.medianHomePrice;
    document.getElementById('medianPrice').textContent = `$${formatNumber(city.medianHomePrice)}`;

    const propertyTax = Math.round(city.medianHomePrice * (city.propertyTaxRate / 100));
    document.getElementById('propertyTax').value = propertyTax;
    document.getElementById('taxRate').textContent = `${city.propertyTaxRate}%`;

    document.getElementById('homeInsurance').value = city.insuranceAnnual;

    // Update down payment
    updateDownPayment();

    // Calculate
    calculate();

    // Scroll to top
    window.scrollTo(0, 0);
}

// Setup event listeners
function setupEventListeners() {
    // Change city button
    document.getElementById('changeCityBtn').addEventListener('click', function() {
        document.getElementById('citySelector').style.display = 'block';
        document.getElementById('calculatorSection').style.display = 'none';

        // Update URL
        const url = new URL(window.location);
        url.searchParams.delete('city');
        window.history.pushState({}, '', url);

        document.title = 'US Mortgage Calculator - Calculate Home Loan Payments by City';
    });

    // Calculate button
    document.getElementById('calculateBtn').addEventListener('click', calculate);

    // Auto-calculate on input change
    const inputs = document.querySelectorAll('input, select');
    inputs.forEach(input => {
        input.addEventListener('input', calculate);
    });

    // Down payment slider
    const downPaymentSlider = document.getElementById('downPaymentPercent');
    const downPaymentInput = document.getElementById('downPayment');
    const homePriceInput = document.getElementById('homePrice');

    downPaymentSlider.addEventListener('input', function() {
        const homePrice = parseFloat(homePriceInput.value) || 0;
        const percent = parseFloat(this.value);
        const downPayment = Math.round(homePrice * (percent / 100));
        downPaymentInput.value = downPayment;
        document.getElementById('downPaymentPercentValue').textContent = percent;
    });

    downPaymentInput.addEventListener('input', function() {
        const homePrice = parseFloat(homePriceInput.value) || 0;
        const downPayment = parseFloat(this.value) || 0;
        const percent = homePrice > 0 ? Math.round((downPayment / homePrice) * 100) : 0;
        downPaymentSlider.value = Math.min(percent, 50);
        document.getElementById('downPaymentPercentValue').textContent = downPaymentSlider.value;
    });

    homePriceInput.addEventListener('input', updateDownPayment);

    // Amortization tabs
    const tabBtns = document.querySelectorAll('.tab-btn');
    tabBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            tabBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            currentView = this.dataset.view;
            calculate();
        });
    });
}

// Update down payment based on percentage
function updateDownPayment() {
    const homePrice = parseFloat(document.getElementById('homePrice').value) || 0;
    const percent = parseFloat(document.getElementById('downPaymentPercent').value);
    const downPayment = Math.round(homePrice * (percent / 100));
    document.getElementById('downPayment').value = downPayment;
}

// Calculate mortgage
function calculate() {
    // Get inputs
    const homePrice = parseFloat(document.getElementById('homePrice').value) || 0;
    const downPayment = parseFloat(document.getElementById('downPayment').value) || 0;
    const loanTerm = parseInt(document.getElementById('loanTerm').value);
    const interestRate = parseFloat(document.getElementById('interestRate').value) || 0;
    const propertyTax = parseFloat(document.getElementById('propertyTax').value) || 0;
    const homeInsurance = parseFloat(document.getElementById('homeInsurance').value) || 0;
    const hoaFees = parseFloat(document.getElementById('hoaFees').value) || 0;
    const includePMI = document.getElementById('includePMI').checked;

    // Calculate loan amount
    const loanAmount = homePrice - downPayment;

    if (loanAmount <= 0) {
        return;
    }

    // Calculate monthly payment (P&I)
    const monthlyRate = (interestRate / 100) / 12;
    const numPayments = loanTerm * 12;

    let monthlyPI = 0;
    if (monthlyRate > 0) {
        monthlyPI = loanAmount * (monthlyRate * Math.pow(1 + monthlyRate, numPayments)) /
                    (Math.pow(1 + monthlyRate, numPayments) - 1);
    } else {
        monthlyPI = loanAmount / numPayments;
    }

    // Calculate other monthly costs
    const monthlyTax = propertyTax / 12;
    const monthlyInsurance = homeInsurance / 12;

    // Calculate PMI (0.5% - 1% of loan amount annually, average 0.75%)
    const downPaymentPercent = (downPayment / homePrice) * 100;
    let monthlyPMI = 0;
    if (includePMI && downPaymentPercent < 20) {
        monthlyPMI = (loanAmount * 0.0075) / 12;
    }

    // Total monthly payment
    const totalMonthly = monthlyPI + monthlyTax + monthlyInsurance + monthlyPMI + hoaFees;

    // Calculate total interest
    const totalPaid = monthlyPI * numPayments;
    const totalInterest = totalPaid - loanAmount;
    const totalCost = homePrice + totalInterest;

    // Calculate payoff date
    const payoffDate = new Date();
    payoffDate.setFullYear(payoffDate.getFullYear() + loanTerm);
    const payoffDateStr = payoffDate.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });

    // Update results
    document.getElementById('totalPayment').textContent = `$${formatNumber(Math.round(totalMonthly))}`;
    document.getElementById('principalInterest').textContent = `$${formatNumber(Math.round(monthlyPI))}`;
    document.getElementById('monthlyTax').textContent = `$${formatNumber(Math.round(monthlyTax))}`;
    document.getElementById('monthlyInsurance').textContent = `$${formatNumber(Math.round(monthlyInsurance))}`;
    document.getElementById('monthlyPMI').textContent = `$${formatNumber(Math.round(monthlyPMI))}`;
    document.getElementById('monthlyHOA').textContent = `$${formatNumber(Math.round(hoaFees))}`;

    document.getElementById('loanAmount').textContent = `$${formatNumber(Math.round(loanAmount))}`;
    document.getElementById('totalInterest').textContent = `$${formatNumber(Math.round(totalInterest))}`;
    document.getElementById('totalCost').textContent = `$${formatNumber(Math.round(totalCost))}`;
    document.getElementById('payoffDate').textContent = payoffDateStr;

    // Show/hide PMI and HOA rows
    document.getElementById('pmiRow').style.display = monthlyPMI > 0 ? 'flex' : 'none';
    document.getElementById('hoaRow').style.display = hoaFees > 0 ? 'flex' : 'none';

    // Generate amortization schedule
    generateAmortizationSchedule(loanAmount, monthlyRate, numPayments, monthlyPI);
}

// Generate amortization schedule
function generateAmortizationSchedule(loanAmount, monthlyRate, numPayments, monthlyPayment) {
    const tbody = document.getElementById('amortizationBody');
    tbody.innerHTML = '';

    let balance = loanAmount;
    const schedule = [];

    for (let i = 1; i <= numPayments; i++) {
        const interestPayment = balance * monthlyRate;
        const principalPayment = monthlyPayment - interestPayment;
        balance -= principalPayment;

        schedule.push({
            month: i,
            year: Math.ceil(i / 12),
            principal: principalPayment,
            interest: interestPayment,
            balance: Math.max(0, balance)
        });
    }

    if (currentView === 'yearly') {
        // Group by year
        const yearlySchedule = [];
        for (let year = 1; year <= Math.ceil(numPayments / 12); year++) {
            const yearPayments = schedule.filter(p => p.year === year);
            const totalPrincipal = yearPayments.reduce((sum, p) => sum + p.principal, 0);
            const totalInterest = yearPayments.reduce((sum, p) => sum + p.interest, 0);
            const endBalance = yearPayments[yearPayments.length - 1].balance;

            yearlySchedule.push({
                year,
                principal: totalPrincipal,
                interest: totalInterest,
                balance: endBalance
            });
        }

        yearlySchedule.forEach(item => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>Year ${item.year}</td>
                <td>$${formatNumber(Math.round(item.principal))}</td>
                <td>$${formatNumber(Math.round(item.interest))}</td>
                <td>$${formatNumber(Math.round(item.balance))}</td>
            `;
            tbody.appendChild(row);
        });

        // Update table headers
        document.querySelector('.amortization-table thead tr').innerHTML = `
            <th>Year</th>
            <th>Principal Paid</th>
            <th>Interest Paid</th>
            <th>Remaining Balance</th>
        `;
    } else {
        // Monthly view
        schedule.forEach(item => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>Month ${item.month}</td>
                <td>$${formatNumber(Math.round(item.principal))}</td>
                <td>$${formatNumber(Math.round(item.interest))}</td>
                <td>$${formatNumber(Math.round(item.balance))}</td>
            `;
            tbody.appendChild(row);
        });

        // Update table headers
        document.querySelector('.amortization-table thead tr').innerHTML = `
            <th>Month</th>
            <th>Principal Paid</th>
            <th>Interest Paid</th>
            <th>Remaining Balance</th>
        `;
    }
}

// Format number with commas
function formatNumber(num) {
    return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}
