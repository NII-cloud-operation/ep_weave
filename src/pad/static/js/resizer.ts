let isResizing = false,
  lastY = 0;

function windowResized() {
  // The hashview container is positioned at the bottom of #editorcontainerbox,
  // so the editor gets the remaining height of the box. Deriving it from the
  // window height instead breaks when the pad layout has other elements below
  // the box.
  const editorContainerBoxHeight = $("#editorcontainerbox").height();
  const hashviewcontainerHeight = $("#hashview-container").outerHeight(true);

  if (
    editorContainerBoxHeight === undefined ||
    hashviewcontainerHeight === undefined
  ) {
    console.warn(
      "Failed to get height of editorcontainerbox or hashview-container."
    );
    return;
  }

  var newEditorContainerHeight =
    editorContainerBoxHeight - hashviewcontainerHeight;
  $("#editorcontainer").height(newEditorContainerHeight);
}

function attachResizeHandlers(resizeHandle: JQuery) {
  const resizeOverlay = $("<div>").css({
    position: "absolute",
    top: "0",
    left: "0",
    right: "0",
    bottom: "0",
  });
  resizeOverlay.hide().appendTo("body");

  resizeHandle.on("mousedown", (event) => {
    event.preventDefault();
    isResizing = true;
    lastY = event.clientY;
    resizeOverlay.show();
  });

  $(document).on("mousemove", (event) => {
    if (!isResizing) {
      return;
    }
    const target = $("#hashview-container");
    const height = target.height();
    if (height === undefined) {
      console.warn("Failed to get height of hashview-container.");
      return;
    }
    const newY = event.clientY;
    const delta = newY - lastY;
    const newHeight = height - delta;
    target.css("height", `${newHeight}px`);
    lastY = newY;
  });

  $(document).on("mouseup", () => {
    isResizing = false;
    resizeOverlay.hide();
  });
}

export function initResizer(resizeHandle: JQuery) {
  attachResizeHandlers(resizeHandle);

  const observer = new ResizeObserver(windowResized);
  observer.observe(document.getElementById("editorcontainerbox")!);
  observer.observe(document.getElementById("hashview-container")!);
}
