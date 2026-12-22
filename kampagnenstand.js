// Diese Werte für die regelmäßige manuelle Aktualisierung anpassen.
var kampagnenstand = {
    zielbetrag: 200000,
    aktuellerStand: 25526.75,
    voranmeldungen: {
        "2027": 9,
        "2028": 7,
        "2029": 6,
        "2030": 3
    },
    aktualisiertAm: "22.12.2026"
};

(function () {
    var requiredElements = [
        "campaignCurrentAmount",
        "campaignTargetAmount",
        "campaignProgress",
        "campaignProgressFill",
        "campaignProgressLabel",
        "campaignStudents2027",
        "campaignStudents2028",
        "campaignStudents2029",
        "campaignStudents2030",
        "campaignLastUpdated"
    ];

    var elements = {};
    requiredElements.forEach(function (id) {
        elements[id] = document.getElementById(id);
        if (!elements[id]) {
            throw new Error('Missing campaign status element with id "' + id + '".');
        }
    });

    function requireNonNegativeNumber(value, label) {
        if (typeof value !== "number" || !Number.isFinite(value) || value < 0) {
            throw new Error("Campaign status value for " + label + " must be a non-negative number.");
        }
    }

    requireNonNegativeNumber(kampagnenstand.zielbetrag, "zielbetrag");
    requireNonNegativeNumber(kampagnenstand.aktuellerStand, "aktuellerStand");
    if (kampagnenstand.zielbetrag === 0) {
        throw new Error("Campaign target amount must be greater than zero.");
    }

    var years = ["2027", "2028", "2029", "2030"];
    years.forEach(function (year) {
        var count = kampagnenstand.voranmeldungen[year];
        requireNonNegativeNumber(count, "voranmeldungen[" + year + "]");
        if (!Number.isInteger(count)) {
            throw new Error("Student registration count for " + year + " must be an integer.");
        }
        elements["campaignStudents" + year].textContent = String(count);
    });

    var currencyFormat = new Intl.NumberFormat("de-DE", {
        style: "currency",
        currency: "EUR",
        maximumFractionDigits: 0
    });
    var actualPercent = (kampagnenstand.aktuellerStand / kampagnenstand.zielbetrag) * 100;
    var percent = Math.min(actualPercent, 100);
    var roundedPercent = Math.round(actualPercent);

    elements.campaignCurrentAmount.textContent = currencyFormat.format(kampagnenstand.aktuellerStand);
    elements.campaignTargetAmount.textContent = currencyFormat.format(kampagnenstand.zielbetrag);
    elements.campaignProgressFill.style.width = percent + "%";
    elements.campaignProgress.setAttribute("aria-valuemax", String(kampagnenstand.zielbetrag));
    elements.campaignProgress.setAttribute(
        "aria-valuenow",
        String(Math.min(kampagnenstand.aktuellerStand, kampagnenstand.zielbetrag))
    );
    elements.campaignProgress.setAttribute("aria-valuetext", roundedPercent + " Prozent des Spendenziels erreicht");
    elements.campaignProgressLabel.textContent = roundedPercent + " % des Ziels erreicht";
    elements.campaignLastUpdated.textContent = kampagnenstand.aktualisiertAm;
})();
