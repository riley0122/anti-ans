"use strict";

function removeCijfer() {
    let xpath = "//span[contains(text(),'1.0')]/parent::div"
    if (document.title.toString().startsWith("Resultaten ")) {
        xpath += "/parent::div";
    }
    const cijferElement = document.evaluate(xpath, document, null, XPathResult.FIRST_ORDERED_NODE_TYPE, null).singleNodeValue;
    if (cijferElement) {
        cijferElement.remove();
    }
}

removeCijfer();

const observer = new MutationObserver(function () {
    removeCijfer();
});

observer.observe(document.documentElement || document.body, {
    childList: true,
    subtree: true
});
