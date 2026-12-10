// NATIVE BUTTON

const nativeBtn = document.getElementById("native-btn");

nativeBtn.addEventListener("click", () => {
  console.log("HTML button clicked");
});

// CUSTOM BUTTON

const customeBtn = document.getElementById("custom-btn");

customeBtn.addEventListener("click", () => {
  console.log("custom button clicked");
});

customeBtn.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    console.log("custom button clicked");
  }
});

customeBtn.addEventListener("keyup", (event) => {
  if (event.key === " ") {
    console.log("custom button clicked");
  }
});
