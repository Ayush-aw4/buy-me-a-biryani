const noBtn = document.getElementById("no");
const yesBtn = document.getElementById("yes");

function moveButton() {
  const x = Math.random() * 240;
  const y = Math.random() * 80;
  noBtn.style.transform = `translate(${x}px, ${y}px)`;
}

noBtn.addEventListener("mouseover", moveButton);
noBtn.addEventListener("click", moveButton);

yesBtn.addEventListener("click", () => {
  document.body.innerHTML = `
    <div class="thank-page">
      <div class="float-food">🍛 🍗 😋</div>

      <div class="thank-card">
        <div class="big-food">🍛</div>
        <h1>YOU SAYED YES <3 <br>HERE IS THE QR 🤍</h1>

        <img 
          src="phonepe-qr.jpeg" 
          alt="PhonePe QR Code"
          class="qr"
        />

        <p class="pay-text">Send me <strong>₹149</strong> here 😌</p>

        <small>*No refunds. Biryani dedo penchooooo bhook lagi hai :)*</small>
      </div>
      <footer class="footer">
        © Ayush Is Bored
      </footer>
    </div>
  `;

  injectThankStyles();
});

function injectThankStyles() {
  const style = document.createElement("style");
  style.innerHTML = `
    .thank-page {
      height: 100vh;
      display: flex;
      justify-content: center;
      align-items: center;
      background: linear-gradient(
        135deg,
        #ff9f1c,
        #ffbf69,
        #ff4d6d
      );
      background-size: 300% 300%;
      animation: bgFlow 8s ease infinite;
      position: relative;
      color: white;
      font-family: "Poppins", sans-serif;
    }

    @keyframes bgFlow {
      0% { background-position: 0% 50%; }
      50% { background-position: 100% 50%; }
      100% { background-position: 0% 50%; }
    }

    .thank-card {
      background: rgba(255,255,255,0.25);
      backdrop-filter: blur(18px);
      padding: 36px 28px;
      border-radius: 30px;
      text-align: center;
      max-width: 360px;
      box-shadow: 0 30px 60px rgba(0,0,0,0.4);
      z-index: 2;
    }

    .big-food {
      font-size: 68px;
      animation: pop 1.4s infinite;
      margin-bottom: 6px;
    }

    @keyframes pop {
      0% { transform: scale(1); }
      50% { transform: scale(1.25); }
      100% { transform: scale(1); }
    }

    .thank-card h1 {
      font-size: 26px;
      margin: 10px 0 14px;
    }

    .qr {
      width: 180px;
      height: 180px;
      object-fit: contain;
      border-radius: 16px;
      background: white;
      padding: 10px;
      margin: 10px auto 12px;
      box-shadow: 0 10px 30px rgba(0,0,0,0.35);
    }

    .pay-text {
      font-size: 16px;
      margin-bottom: 6px;
    }

    small {
      font-size: 12px;
      opacity: 0.85;
    }

    .float-food {
      position: absolute;
      inset: 0;
      display: flex;
      justify-content: center;
      align-items: flex-end;
      font-size: 28px;
      animation: floatUp 10s linear infinite;
      opacity: 0.4;
    }

    @keyframes floatUp {
      0% { transform: translateY(100vh); }
      100% { transform: translateY(-120vh); }
    }
  `;
  document.head.appendChild(style);
}
