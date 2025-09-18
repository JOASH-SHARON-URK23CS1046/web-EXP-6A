$(document).ready(function () {
    $("#calculate").click(function () {
        let basic = parseFloat($("#basic").val()) || 0;
        let hra = parseFloat($("#hra").val()) || 0;
        let da = parseFloat($("#da").val()) || 0;
        let incentive = parseFloat($("#incentive").val()) || 0;

        let gross = basic + hra + da + incentive;
        let tax = gross * 0.2;  // 20% tax
        let net = gross - tax;

        $("#gross").text(gross.toFixed(2));
        $("#tax").text(tax.toFixed(2));
        $("#net").text(net.toFixed(2));
    });
});
