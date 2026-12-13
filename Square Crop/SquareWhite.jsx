#target photoshop
function squareWhiteMargins() {
    var doc = app.activeDocument;
    var w = Math.round(doc.width.as("px")), h = Math.round(doc.height.as("px"));
    if (w == h) return;
    if (doc.mode != DocumentMode.RGB && doc.mode != DocumentMode.CMYK &&
        doc.mode != DocumentMode.GRAYSCALE && doc.mode != DocumentMode.LAB)
        throw Error("Use an RGB, CMYK, grayscale or Lab document.");
    var size = Math.max(w,h), x = Math.floor((size-w)/2), y = Math.floor((size-h)/2);
    var bg = null;
    try { bg = doc.backgroundLayer; } catch (ignored) {}
    // Keep the extension transparent underneath the white layer.
    if (bg) {
        doc.activeLayer = bg;
        bg.isBackgroundLayer = false;
    }
    doc.activeChannels = doc.componentChannels;
    doc.selection.deselect();
    function expand(width,height,anchor) {
        doc.resizeCanvas(UnitValue(width,"px"),UnitValue(height,"px"),anchor);
    }
    if (x || y) expand(w+x,h+y,AnchorPosition.BOTTOMRIGHT);
    expand(size,size,AnchorPosition.TOPLEFT);
    doc.activeLayer = doc.layers[0];
    var layer = doc.artLayers.add();
    layer.name = "White margins";
    if (doc.layers[0].id != layer.id)
        layer.move(doc.layers[0],ElementPlacement.PLACEBEFORE);
    doc.activeLayer = layer;
    var white = new SolidColor();
    white.rgb.red = white.rgb.green = white.rgb.blue = 255;
    function strip(a,b,c,d) {
        if (a >= c || b >= d) return;
        doc.selection.select([[a,b],[c,b],[c,d],[a,d]],SelectionType.REPLACE,0,false);
        doc.selection.fill(white,ColorBlendMode.NORMAL,100,false);
    }
    strip(0,0,x,size);
    strip(x+w,0,size,size);
    strip(0,0,size,y);
    strip(0,y+h,size,size);
    doc.selection.deselect();
}
(function () {
    if (!app.documents.length) throw Error("Open an image first.");
    var doc = app.activeDocument, units = app.preferences.rulerUnits;
    var before = doc.activeHistoryState;
    try {
        app.preferences.rulerUnits = Units.PIXELS;
        doc.suspendHistory("Square with white margins","squareWhiteMargins()");
    } catch (err) {
        try { doc.activeHistoryState = before; } catch (ignored) {}
        throw err;
    } finally {
        app.preferences.rulerUnits = units;
    }
})();
