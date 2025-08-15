document.addEventListener('DOMContentLoaded', function() {
    var arrow = document.getElementById('toggle-arrow');
    var sublinks = document.querySelector('.sublinks-calculators');
    var isDesktop = window.matchMedia("(min-width: 767px)").matches;

    // Setzt den Anfangszustand für Desktop-Geräte
    if (isDesktop) {
        sublinks.style.display = "block";
        arrow.style.transform = "rotate(180deg)";
    }

    // Event-Listener für den Pfeil
    arrow.addEventListener('click', function() {
        if (sublinks.style.display === "none" || sublinks.style.display === "") {
            sublinks.style.display = "block";
            arrow.style.transform = "rotate(180deg)";
        } else {
            sublinks.style.display = "none";
            arrow.style.transform = "rotate(0deg)";
        }
    });
});

document.getElementById('elliotWaveForm').addEventListener('submit', function(event) {
    event.preventDefault();
    const h = parseFloat(document.getElementById('prevHigh').value);
    const l = parseFloat(document.getElementById('prevLow').value);
    const c = parseFloat(document.getElementById('prevClose').value);
    const trendDirection = document.getElementById('upDown').value;

    if (trendDirection === 'uptrend') {
        updateTradingDirections('Go Short at / below', 'Go Long at / above', '#00870080', '#ff000045');
        const iw2e = l + (h - l) * 0.382;
        const iw3e = h + (h - l);
        const iw4e = l + (h - l) * 1.382;
        const iw5e = h + (h - l) * 1.382;
        const cw1e = h + (h - l);
        const cw2e = iw5e - (iw5e - (h + (h - l))) * 0.382;
        const cw3e = cw2e - (h - l);

        document.getElementById('iw1s').textContent = l.toFixed(4);
        document.getElementById('iw1e').textContent = h.toFixed(4);
        document.getElementById('iw2s').textContent = h.toFixed(4);
        document.getElementById('iw2e').textContent = iw2e.toFixed(4);
        document.getElementById('iw3s').textContent = iw2e.toFixed(4);
        document.getElementById('iw3e').textContent = iw3e.toFixed(4);
        document.getElementById('iw4s').textContent = iw3e.toFixed(4);
        document.getElementById('iw4e').textContent = iw4e.toFixed(4);
        document.getElementById('iw5s').textContent = iw4e.toFixed(4);
        document.getElementById('iw5e').textContent = iw5e.toFixed(4);

        document.getElementById('cw1s').textContent = iw5e.toFixed(4);
        document.getElementById('cw1e').textContent = cw1e.toFixed(4);
        document.getElementById('cw2s').textContent = cw1e.toFixed(4);
        document.getElementById('cw2e').textContent = cw2e.toFixed(4);
        document.getElementById('cw3s').textContent = cw2e.toFixed(4);
        document.getElementById('cw3e').textContent = cw3e.toFixed(4);

        document.getElementById('giw1s').textContent = l.toFixed(4);
        document.getElementById('giw1e').textContent = h.toFixed(4);
        document.getElementById('giw2e').textContent = iw2e.toFixed(4);
        document.getElementById('giw3e').textContent = iw3e.toFixed(4);
        document.getElementById('giw4e').textContent = iw4e.toFixed(4);
        document.getElementById('giw5e').textContent = iw5e.toFixed(4);
        document.getElementById('giwae').textContent = cw1e.toFixed(4);
        document.getElementById('giwbe').textContent = cw2e.toFixed(4);
        document.getElementById('giwce').textContent = cw3e.toFixed(4);

        document.getElementById('entry1').textContent = l.toFixed(4);
        document.getElementById('entry2').textContent = iw2e.toFixed(4);
        document.getElementById('entry3').textContent = iw4e.toFixed(4);
        document.getElementById('entry4').textContent = iw5e.toFixed(4);
        document.getElementById('entry5').textContent = cw2e.toFixed(4);
        document.getElementById('sl1').textContent = l.toFixed(4);
        document.getElementById('sl2').textContent = l.toFixed(4);
        document.getElementById('sl3').textContent = iw2e.toFixed(4);
        document.getElementById('sl4').textContent = iw5e.toFixed(4);
        document.getElementById('sl5').textContent = iw5e.toFixed(4);
        document.getElementById('tp1').textContent = h.toFixed(4);
        document.getElementById('tp2').textContent = iw3e.toFixed(4);
        document.getElementById('tp3').textContent = iw5e.toFixed(4);
        document.getElementById('tp4').textContent = cw1e.toFixed(4);
        document.getElementById('tp5').textContent = cw3e.toFixed(4);

        document.getElementById('elliotWaveImage').src = "https://market-bulls.com/wp-content/uploads/2024/02/elliot-wave-uptrend-downtrend-impulse-correction-calculator.webp";

        document.getElementById('giw1s').style.cssText = 'top: 90%; left: 1%; position: absolute;';
        document.getElementById('giw1e').style.cssText = 'top: 50%; left: 14%; position: absolute;';
        document.getElementById('giw2e').style.cssText = 'top: 74%; left: 21%; position: absolute;';
        document.getElementById('giw3e').style.cssText = 'top: 22%; left: 38%; position: absolute;';
        document.getElementById('giw4e').style.cssText = 'top: 46%; left: 46%; position: absolute;';
        document.getElementById('giw5e').style.cssText = 'top: 0%; left: 61%; position: absolute;';
        document.getElementById('giwae').style.cssText = 'top: 29%; left: 68%; position: absolute;';
        document.getElementById('giwbe').style.cssText = 'top: 8%; left: 75%; position: absolute;';
        document.getElementById('giwce').style.cssText = 'top: 51%; left: 90%; position: absolute;';

    } else {
        updateTradingDirections('Go Long at / above', 'Go Short at / below', '#ff000045', '#00870080');
        const iw2e = h - (h - l) * 0.382;
        const iw3e = l - (h - l);
        const iw4e = l - (h - l) * 0.382;
        const iw5e = l - (h - l) * 1.382;
        const cw1e = l - (h - l);
        const cw2e = iw5e - (iw5e - (l - (h - l))) * 0.382;
        const cw3e = cw2e + (h - l);

        document.getElementById('iw1s').textContent = (h).toFixed(4);
        document.getElementById('iw1e').textContent = (l).toFixed(4);
        document.getElementById('iw2s').textContent = (l).toFixed(4);
        document.getElementById('iw2e').textContent = iw2e.toFixed(4);
        document.getElementById('iw3s').textContent = iw2e.toFixed(4);
        document.getElementById('iw3e').textContent = iw3e.toFixed(4);
        document.getElementById('iw4s').textContent = iw3e.toFixed(4);
        document.getElementById('iw4e').textContent = iw4e.toFixed(4);
        document.getElementById('iw5s').textContent = iw4e.toFixed(4);
        document.getElementById('iw5e').textContent = iw5e.toFixed(4);

        document.getElementById('cw1s').textContent = iw5e.toFixed(4);
        document.getElementById('cw1e').textContent = cw1e.toFixed(4);
        document.getElementById('cw2s').textContent = cw1e.toFixed(4);
        document.getElementById('cw2e').textContent = cw2e.toFixed(4);
        document.getElementById('cw3s').textContent = cw2e.toFixed(4);
        document.getElementById('cw3e').textContent = cw3e.toFixed(4);

        document.getElementById('giw1s').textContent = h.toFixed(4);
        document.getElementById('giw1e').textContent = l.toFixed(4);
        document.getElementById('giw2e').textContent = iw2e.toFixed(4);
        document.getElementById('giw3e').textContent = iw3e.toFixed(4);
        document.getElementById('giw4e').textContent = iw4e.toFixed(4);
        document.getElementById('giw5e').textContent = iw5e.toFixed(4);
        document.getElementById('giwae').textContent = cw1e.toFixed(4);
        document.getElementById('giwbe').textContent = cw2e.toFixed(4);
        document.getElementById('giwce').textContent = cw3e.toFixed(4);

        document.getElementById('entry1').textContent = h.toFixed(4);
        document.getElementById('entry2').textContent = iw2e.toFixed(4);
        document.getElementById('entry3').textContent = iw4e.toFixed(4);
        document.getElementById('entry4').textContent = iw5e.toFixed(4);
        document.getElementById('entry5').textContent = cw2e.toFixed(4);
        document.getElementById('sl1').textContent = h.toFixed(4);
        document.getElementById('sl2').textContent = h.toFixed(4);
        document.getElementById('sl3').textContent = iw2e.toFixed(4);
        document.getElementById('sl4').textContent = iw5e.toFixed(4);
        document.getElementById('sl5').textContent = iw5e.toFixed(4);
        document.getElementById('tp1').textContent = l.toFixed(4);
        document.getElementById('tp2').textContent = iw3e.toFixed(4);
        document.getElementById('tp3').textContent = iw5e.toFixed(4);
        document.getElementById('tp4').textContent = cw1e.toFixed(4);
        document.getElementById('tp5').textContent = cw3e.toFixed(4);

        document.getElementById('elliotWaveImage').src = "https://market-bulls.com/wp-content/uploads/2024/02/elliot-wave-downtrend-uptrend-impulse-correction-calculator.webp";

        document.getElementById('giw1s').style.cssText = 'top: -2%; left: 1%; position: absolute;';
        document.getElementById('giw1e').style.cssText = 'top: 38%; left: 13%; position: absolute;';
        document.getElementById('giw2e').style.cssText = 'top: 14%; left: 21%; position: absolute;';
        document.getElementById('giw3e').style.cssText = 'top: 66%; left: 38%; position: absolute;';
        document.getElementById('giw4e').style.cssText = 'top: 42%; left: 46%; position: absolute;';
        document.getElementById('giw5e').style.cssText = 'top: 89%; left: 60%; position: absolute;';
        document.getElementById('giwae').style.cssText = 'top: 59%; left: 67%; position: absolute;';
        document.getElementById('giwbe').style.cssText = 'top: 81%; left: 74%; position: absolute;';
        document.getElementById('giwce').style.cssText = 'top: 37%; left: 90%; position: absolute;';
    }


});

function updateTradingDirections(targetPhrase, replacementPhrase, longColor, shortColor) {
    var longTrades = document.querySelectorAll('.elliot-trading-long p');
    longTrades.forEach(function(p) {
        if (p.innerHTML.includes(targetPhrase)) {
            p.innerHTML = p.innerHTML.replace(targetPhrase, replacementPhrase);
        }
    });
    document.querySelectorAll('.elliot-trading-long').forEach(function(element) {
        element.style.backgroundColor = longColor;
    });
    var shortTrades = document.querySelectorAll('.elliot-trading-short p');
    shortTrades.forEach(function(p) {
        if (p.innerHTML.includes(replacementPhrase)) {
            p.innerHTML = p.innerHTML.replace(replacementPhrase, targetPhrase);
        }
    });
    document.querySelectorAll('.elliot-trading-short').forEach(function(element) {
        element.style.backgroundColor = shortColor;
    });
}