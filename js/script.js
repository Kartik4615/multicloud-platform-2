// Cost calculation data
const costData = {
    aws: {
        '1-1': { type: 't3.micro', cost: 7.50 },
        '2-4': { type: 't3.small', cost: 15.00 },
        '2-8': { type: 't3.medium', cost: 30.00 },
        '4-16': { type: 't3.large', cost: 60.00 },
        '8-32': { type: 't3.xlarge', cost: 120.00 }
    }
};

// Update cost calculator
function updateCosts() {
    const cpu = document.getElementById('cpu-slider').value;
    const ram = document.getElementById('ram-slider').value;
    const provider = document.getElementById('provider-select').value;
    
    document.getElementById('cpu-value').textContent = cpu;
    document.getElementById('ram-value').textContent = ram;
    
    // Find matching instance type
    let instanceData = costData[provider]['2-4']; // default
    
    for (let key in costData[provider]) {
        const [keyCpu, keyRam] = key.split('-').map(Number);
        if (cpu <= keyCpu && ram <= keyRam) {
            instanceData = costData[provider][key];
            break;
        }
    }
    
    const monthlyCost = instanceData.cost;
    const hourlyCost = monthlyCost / 730;
    const dailyCost = hourlyCost * 24;
    const yearlyCost = monthlyCost * 12;
    
    document.getElementById('instance-type').textContent = instanceData.type;
    document.getElementById('hourly-cost').textContent = `$${hourlyCost.toFixed(4)}`;
    document.getElementById('daily-cost').textContent = `$${dailyCost.toFixed(2)}`;
    document.getElementById('monthly-cost').textContent = `$${monthlyCost.toFixed(2)}`;
    document.getElementById('yearly-cost').textContent = `$${yearlyCost.toFixed(2)}`;
}

// Initialize cost calculator
document.addEventListener('DOMContentLoaded', function() {
    document.getElementById('cpu-slider').addEventListener('input', updateCosts);
    document.getElementById('ram-slider').addEventListener('input', updateCosts);
    document.getElementById('provider-select').addEventListener('change', updateCosts);
    
    updateCosts(); // Initial calculation
});

// Demo terminal functions
const demos = {
    help: `<div class="terminal-line">
        <span class="prompt">$</span>
        <span class="command">python cli.py --help</span>
    </div>
    <div class="output">Usage: cli.py [OPTIONS] COMMAND [ARGS]...</div>
    <div class="output"></div>
    <div class="output">  Multi-Cloud Infrastructure Platform CLI</div>
    <div class="output"></div>
    <div class="output">Commands:</div>
    <div class="output">  create   Create a new virtual machine</div>
    <div class="output">  destroy  Destroy all infrastructure</div>
    <div class="output">  estimate Estimate cost for configuration</div>
    <div class="output">  status   Show current infrastructure</div>
    <div class="output">  regions  List available regions</div>`,
    
    estimate: `<div class="terminal-line">
        <span class="prompt">$</span>
        <span class="command">python cli.py estimate --cpu 2 --ram 4</span>
    </div>
    <div class="output"></div>
    <div class="output">============================================================</div>
    <div class="output">  💰 Cost Estimation - AWS</div>
    <div class="output">============================================================</div>
    <div class="output"></div>
    <div class="output">   Configuration:</div>
    <div class="output">     CPU:           2 cores</div>
    <div class="output">     RAM:           4 GB</div>
    <div class="output">     Instance Type: t3.small</div>
    <div class="output"></div>
    <div class="output">   Estimated Costs:</div>
    <div class="output">     Hourly:  $0.0205</div>
    <div class="output">     Monthly: $15.00</div>
    <div class="output">     Yearly:  $180.00</div>`,
    
    preview: `<div class="terminal-line">
        <span class="prompt">$</span>
        <span class="command">python cli.py create --name demo-vm --preview</span>
    </div>
    <div class="output"></div>
    <div class="output">============================================================</div>
    <div class="output">  Multi-Cloud Platform - VM Creation</div>
    <div class="output">============================================================</div>
    <div class="output"></div>
    <div class="output">📋 Configuration:</div>
    <div class="output">   Name:          demo-vm</div>
    <div class="output">   Provider:      AWS</div>
    <div class="output">   Region:        us-east-1</div>
    <div class="output">   Instance Type: t3.small</div>
    <div class="output"></div>
    <div class="output">👁️  Preview mode - no resources created</div>`,
    
    regions: `<div class="terminal-line">
        <span class="prompt">$</span>
        <span class="command">python cli.py regions</span>
    </div>
    <div class="output"></div>
    <div class="output">============================================================</div>
    <div class="output">  📍 Available Regions - AWS</div>
    <div class="output">============================================================</div>
    <div class="output"></div>
    <div class="output">   us-east-1            N. Virginia</div>
    <div class="output">   us-west-2            Oregon</div>
    <div class="output">   eu-west-1            Ireland</div>
    <div class="output">   ap-south-1           Mumbai</div>`
};

function runDemo(type) {
    const terminal = document.getElementById('terminal');
    terminal.innerHTML = demos[type];
}

// Smooth scrolling
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
});

// Mobile menu toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
});