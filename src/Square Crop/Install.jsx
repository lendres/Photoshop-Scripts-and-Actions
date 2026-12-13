#target photoshop
// Build a Photoshop v16 action set for the adjacent script on Windows.
(function () {
    var script = new File(new File($.fileName).parent.fullName + "/SquareWhite.jsx");
    var setName = "Square Crop";
    var actionName = "Square with white margins";

    function octet(n) { return String.fromCharCode(n & 255); }
    function integer(n) {
        return octet(n >>> 24) + octet(n >>> 16) + octet(n >>> 8) + octet(n);
    }
    function little(n) { return integer(n).split("").reverse().join(""); }
    function ascii(s) { return integer(s.length) + s; }
    function unicode(s, littleEndian) {
        var bytes = "";
        for (var i = 0; i <= s.length; i++) {
            var code = i == s.length ? 0 : s.charCodeAt(i);
            var hi = octet(code >>> 8), lo = octet(code);
            bytes += littleEndian ? lo + hi : hi + lo;
        }
        return bytes;
    }
    function label(s) { return integer(s.length + 1) + unicode(s, false); }

    function build(path) {
        // Action set, one action without a shortcut, one enabled Scripts step.
        var header = integer(16) + label(setName) + octet(1) + integer(1);
        var action = integer(0) + octet(0) + octet(0) + label(actionName) + octet(1) + integer(1);
        var step = integer(65536) + "TEXT" + ascii("AdobeScriptAutomation Scripts") +
            ascii("Scripts") + integer(-1) + label("") + integer(0) + "null" + integer(2);
        // Photoshop's Windows path record uses little-endian UTF-16.
        var data = unicode(path, true);
        var size = data.length + 12;
        return header + action + step + integer(0) + "jsCtPth " + integer(size) +
            "txtu" + little(size) + little(path.length + 1) + data +
            integer(0) + "jsMsTEXT" + label("SquareWhite.jsx");
    }

    function install() {
        if (File.fs != "Windows") throw Error("This installer requires Photoshop for Windows.");
        if (!script.exists) throw Error("Keep SquareWhite.jsx beside Install.jsx. Missing file: " + script.fsName);
        var temp = new File(Folder.temp.fullName + "/SquareCrop-" + new Date().getTime() + ".atn");
        var bytes = build(script.fsName);
        temp.encoding = "BINARY";
        if (temp.exists || !temp.open("w")) throw Error("Cannot create " + temp.fsName);
        try {
            try {
                if (!temp.write(bytes)) throw Error("Could not write the temporary action.");
            } finally { temp.close(); }
            if (temp.length != bytes.length) throw Error("Incomplete action file.");
            app.load(temp);
        } finally { temp.remove(); }
    }

    try {
        install();
        alert("Installed " + setName + " in Window > Actions.\n\n" + script.fsName);
    } catch (error) {
        alert("Square Crop installation failed.\n\n" + error.message);
    }
})();

