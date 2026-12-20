(function () {
    "use strict";

    var LOOPBACK_RETURN = "http://127.0.0.1:51175/apple";
    var FALLBACK_DELAY_MS = 2500;

    function showFallback() {
        var pending = document.getElementById("signin-pending");
        var fallback = document.getElementById("signin-fallback");
        if (pending) {
            pending.hidden = true;
        }
        if (fallback) {
            fallback.hidden = false;
        }
    }

    function showPending() {
        var pending = document.getElementById("signin-pending");
        var fallback = document.getElementById("signin-fallback");
        if (fallback) {
            fallback.hidden = true;
        }
        if (pending) {
            pending.hidden = false;
        }
    }

    function hasValue(value) {
        return typeof value === "string" && value.length > 0;
    }

    function readHashParams() {
        var hash = window.location.hash || "";
        if (hash.charAt(0) === "#") {
            hash = hash.slice(1);
        }
        return hash;
    }

    function clearFragment() {
        if (window.history && typeof window.history.replaceState === "function") {
            window.history.replaceState(null, "", window.location.pathname);
        }
    }

    function buildFilteredFragment(rawHash) {
        var incoming = new URLSearchParams(rawHash);
        var filtered = new URLSearchParams();
        var error = incoming.get("error");
        var state = incoming.get("state");

        if (hasValue(error)) {
            if (!hasValue(state)) {
                return "";
            }
            filtered.set("error", error);
            var description = incoming.get("error_description");
            if (hasValue(description)) {
                filtered.set("error_description", description);
            }
            filtered.set("state", state);
            return filtered.toString();
        }

        var idToken = incoming.get("id_token");
        if (!hasValue(idToken) || !hasValue(state)) {
            return "";
        }

        filtered.set("id_token", idToken);
        filtered.set("state", state);
        return filtered.toString();
    }

    var rawHash = readHashParams();
    clearFragment();

    var filtered = "";
    try {
        filtered = buildFilteredFragment(rawHash);
    } catch (ignore) {
        filtered = "";
    }

    if (!filtered) {
        showFallback();
        return;
    }

    showPending();

    try {
        window.location.replace(LOOPBACK_RETURN + "#" + filtered);
    } catch (ignore) {
        showFallback();
        return;
    }

    window.setTimeout(showFallback, FALLBACK_DELAY_MS);
})();
