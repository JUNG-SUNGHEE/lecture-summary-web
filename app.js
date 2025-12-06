// 👉 여기에 너의 Function URL 넣기
// 예시: const FUNCTION_URL = "https://lecture-summary-func-arf2akheaeaedpdy.japaneast-01.azurewebsites.net/api/process-audio";
const FUNCTION_URL = "https://lecture-summary-func-arf2akheaeaedpdy.japaneast-01.azurewebsites.net/api/process-audio";

const fileInput = document.getElementById("fileInput");
const uploadBtn = document.getElementById("uploadBtn");
const statusEl = document.getElementById("status");
const originalEl = document.getElementById("originalText");
const summaryEl = document.getElementById("summaryText");

uploadBtn.addEventListener("click", async () => {
  const file = fileInput.files[0];

  if (!file) {
    alert("먼저 음성 파일을 선택해 주세요.");
    return;
  }

  uploadBtn.disabled = true;
  statusEl.textContent = "서버로 업로드 중입니다... (잠시만 기다려 주세요)";
  originalEl.textContent = "(처리 중...)";
  summaryEl.textContent = "(처리 중...)";

  try {
    const form = new FormData();
    form.append("file", file, file.name);

    const response = await fetch(FUNCTION_URL, {
      method: "POST",
      body: form
    });

    if (!response.ok) {
      const text = await response.text();
      throw new Error(`서버 오류 (${response.status}): ${text}`);
    }

    const data = await response.json();

    // 워커의 응답 형식: { "filename": "...", "original_text": "...", "summary_text": "..." }
    originalEl.textContent = data.original_text || "(original_text 없음)";
    summaryEl.textContent = data.summary_text || "(summary_text 없음)";
    statusEl.textContent = `완료! 파일명: ${data.filename || file.name}`;
  } catch (err) {
    console.error(err);
    statusEl.textContent = "요청 중 오류가 발생했습니다.";
    originalEl.textContent = "";
    summaryEl.textContent = "";
    alert("에러: " + err.message);
  } finally {
    uploadBtn.disabled = false;
  }
});
