// Thiệp mời Anh Thơ — confetti và nút chia sẻ.
const COLORS = ["#e5487c", "#f5b921", "#7cc7e8", "#f2a7c3", "#9ad29a"];

// --- Confetti rơi nhẹ phía sau thiệp ---
const bg = document.querySelector(".confetti-bg");
for (let i = 0; i < 26; i++) {
  const piece = document.createElement("i");
  piece.style.left = `${Math.random() * 100}%`;
  piece.style.background = COLORS[i % COLORS.length];
  piece.style.animationDuration = `${7 + Math.random() * 7}s`;
  piece.style.animationDelay = `${-Math.random() * 12}s`;
  piece.style.transform = `rotate(${Math.random() * 360}deg)`;
  bg.appendChild(piece);
}

// --- Chạm vào thiệp là confetti bung ra tại điểm chạm ---
document.getElementById("card").addEventListener("pointerdown", (event) => {
  if (event.target.closest("a, button")) return; // không che các nút bấm
  for (let i = 0; i < 18; i++) {
    const piece = document.createElement("span");
    piece.className = "burst";
    piece.style.left = `${event.clientX}px`;
    piece.style.top = `${event.clientY}px`;
    piece.style.background = COLORS[i % COLORS.length];
    document.body.appendChild(piece);
    const angle = (i / 18) * Math.PI * 2;
    const distance = 70 + Math.random() * 90;
    piece.animate(
      [
        { transform: "translate(-50%, -50%) rotate(0deg)", opacity: 1 },
        {
          transform: `translate(${Math.cos(angle) * distance - 4}px, ${Math.sin(angle) * distance + 60}px) rotate(${Math.random() * 540 - 270}deg)`,
          opacity: 0,
        },
      ],
      { duration: 850 + Math.random() * 350, easing: "cubic-bezier(.17,.67,.35,1)" }
    ).onfinish = () => piece.remove();
  }
});

// --- Nút chia sẻ: mở menu chia sẻ của điện thoại, không có thì sao chép link ---
const toast = document.getElementById("toast");
let toastTimer;
function showToast(text) {
  toast.textContent = text;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
}

document.getElementById("share-btn").addEventListener("click", async () => {
  const shareData = {
    title: "Thư mời Lễ Tốt Nghiệp — Đới Thị Anh Thơ",
    text: "Con mời gia đình đến dự lễ tốt nghiệp và chụp kỷ yếu lớp 12 cùng con: 10:30–11:15, Thứ Tư 10/02/2027 tại Trường THPT Nghĩa Minh nhé!",
    url: location.href,
  };
  if (navigator.share) {
    try { await navigator.share(shareData); } catch { /* người xem tự đóng menu chia sẻ */ }
    return;
  }
  try {
    await navigator.clipboard.writeText(location.href);
    showToast("Đã sao chép link thiệp rồi!");
  } catch {
    showToast("Bạn sao chép link trên thanh địa chỉ giúp mình nhé!");
  }
});
