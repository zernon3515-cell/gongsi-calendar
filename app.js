const schedules = [
  { id:"history82-app", agency:"자격시험", grade:"공통", grades:["5급","7급","8급","9급"], series:["일반직","일반행정","인사","세무","교육","사회복지","건축","토목","환경","전기","외교","경제","교정","경찰","소방","법원행정"], title:"제82회 한국사능력검정시험 원서접수", stage:"원서접수", date:"2027-01-12", endDate:"2027-01-19", notice:"https://www.historyexam.go.kr", apply:"https://www.historyexam.go.kr" },
  { id:"history82-written", agency:"자격시험", grade:"공통", grades:["5급","7급","8급","9급"], series:["일반직","일반행정","인사","세무","교육","사회복지","건축","토목","환경","전기","외교","경제","교정","경찰","소방","법원행정"], title:"제82회 한국사능력검정시험 심화(1~3급)", stage:"필기시험", date:"2027-02-13", notice:"https://www.historyexam.go.kr", apply:"https://www.historyexam.go.kr" },
  { id:"ncs9-2027-app", agency:"국가직", grade:"9급", series:["일반직","일반행정","인사","세무","교육","법원행정"], title:"2027년도 국가직 9급 공채 원서접수", stage:"원서접수", date:"2027-01-25", endDate:"2027-01-29", notice:"https://gosi.kr", apply:"https://gosi.kr" },
  { id:"ncs9-2027-written", agency:"국가직", grade:"9급", series:["일반직","일반행정","인사","세무","교육","법원행정"], title:"2027년도 국가직 9급 공채 필기시험", stage:"필기시험", date:"2027-03-27", notice:"https://gosi.kr", apply:"https://gosi.kr" },
  { id:"ncs9-2027-written-result", agency:"국가직", grade:"9급", series:["일반직","일반행정","인사","세무","교육","법원행정"], title:"2027년도 국가직 9급 공채 필기 합격자 발표", stage:"합격발표", date:"2027-04-30", notice:"https://gosi.kr" },
  { id:"ncs9-2027-interview", agency:"국가직", grade:"9급", series:["일반직","일반행정","인사","세무","교육","법원행정"], title:"2027년도 국가직 9급 공채 면접시험", stage:"면접시험", date:"2027-05-27", endDate:"2027-06-01", notice:"https://gosi.kr" },
  { id:"ncs9-2027-final-result", agency:"국가직", grade:"9급", series:["일반직","일반행정","인사","세무","교육","법원행정"], title:"2027년도 국가직 9급 공채 최종 합격자 발표", stage:"합격발표", date:"2027-06-16", notice:"https://gosi.kr" },
  { id:"ncs7-2027-psat", agency:"국가직", grade:"7급", series:["일반직","일반행정","인사","세무","교육","외교","통계","경찰","법원행정"], title:"2027년도 국가직 7급 공채 PSAT 기본 시험", stage:"필기시험", date:"2027-07-10", notice:"https://gosi.kr", apply:"https://gosi.kr" },
  { id:"ncs7-2027-app", agency:"국가직", grade:"7급", series:["일반직","일반행정","인사","세무","교육","외교","통계","경찰","법원행정"], title:"2027년도 국가직 7급 공채 원서접수", stage:"원서접수", date:"2027-07-12", endDate:"2027-07-16", notice:"https://gosi.kr", apply:"https://gosi.kr" },
  { id:"ncs7-2027-first-result", agency:"국가직", grade:"7급", series:["일반직","일반행정","인사","세무","교육","외교","통계","경찰","법원행정"], title:"2027년도 국가직 7급 공채 1차 합격자 발표", stage:"합격발표", date:"2027-08-20", notice:"https://gosi.kr" },
  { id:"ncs7-2027-second", agency:"국가직", grade:"7급", series:["일반직","일반행정","인사","세무","교육","외교","통계","경찰","법원행정"], title:"2027년도 국가직 7급 공채 2차 시험", stage:"필기시험", date:"2027-10-02", notice:"https://gosi.kr" },
  { id:"ncs7-2027-second-result", agency:"국가직", grade:"7급", series:["일반직","일반행정","인사","세무","교육","외교","통계","경찰","법원행정"], title:"2027년도 국가직 7급 공채 2차 합격자 발표", stage:"합격발표", date:"2027-11-09", notice:"https://gosi.kr" },
  { id:"ncs7-2027-interview", agency:"국가직", grade:"7급", series:["일반직","일반행정","인사","세무","교육","외교","통계","경찰","법원행정"], title:"2027년도 국가직 7급 공채 3차 면접시험", stage:"면접시험", date:"2027-11-24", endDate:"2027-11-27", notice:"https://gosi.kr" },
  { id:"ncs5-2027-app", agency:"국가직", grade:"5급", series:["일반직","일반행정","교육행정","외교","경제","교정"], title:"2027년도 국가직 5급 행정 공채 원서접수", stage:"원서접수", date:"2027-03-04", endDate:"2027-03-08", notice:"https://gosi.kr", apply:"https://gosi.kr" },
  { id:"local89-2027-app", agency:"지방직", grade:"8·9급", grades:["8급","9급"], series:["일반직","일반행정","인사","세무","교육","사회복지","건축"], title:"2027년도 지방직 8·9급 공채 원서접수", stage:"원서접수", date:"2027-03-22", endDate:"2027-03-26", notice:"https://gosi.kr", apply:"https://gosi.kr" },
  { id:"local89-2027-written", agency:"지방직", grade:"8·9급", grades:["8급","9급"], series:["일반직","일반행정","인사","세무","교육","사회복지","건축"], title:"2027년도 지방직 8·9급 공채 필기시험", stage:"필기시험", date:"2027-06-19", notice:"https://gosi.kr", apply:"https://gosi.kr" },
  { id:"local7-2027-psat", agency:"지방직", grade:"7급", series:["일반직","일반행정","인사","세무","교육","토목","건축","환경","전기","사회복지"], title:"2027년도 지방직 7급 공채 PSAT 시험", stage:"필기시험", date:"2027-07-10", notice:"https://gosi.kr", apply:"https://gosi.kr" },
  { id:"local7-2027-written", agency:"지방직", grade:"7급", series:["일반직","일반행정","인사","세무","교육","토목","건축","환경","전기","사회복지"], title:"2027년도 지방직 7급 공채 필기시험", stage:"필기시험", date:"2027-10-16", notice:"https://gosi.kr", apply:"https://gosi.kr" },
];

const stageClass = { "원서접수":"application", "필기시험":"written", "면접시험":"interview", "합격발표":"result" };
const satisfactionLevels = ["최하", "하", "중", "상", "최상"];
const scheduleDataDate = "2026-12-04";
let viewDate = new Date(2027, 0, 1);
let activeView = "calendar";
let currentUser = null;
let plannerDate = null;
let isPremiumDemo = false;
let checkoutQuestionId = null;
let selectedPaymentMethod = "카카오페이";
const selectedPastAnswers = new Map();
const revealedPastAnswers = new Set();
const expandedPastExplanations = new Set();
const samplePastQuestions = [
  {
    id: "sample-admin-law",
    exam: "국가직 9급",
    subject: "행정법",
    question: "행정행위의 하자와 효력에 관한 설명으로 옳은 것은?",
    choices: ["중대하고 명백한 하자가 있는 행정행위는 당연무효가 될 수 있다.", "취소할 수 있는 행정행위는 누구나 언제든지 취소할 수 있다.", "행정행위의 공정력은 행정행위가 적법하다는 확정 판결과 같다.", "행정행위의 무효를 주장하려면 반드시 취소소송을 제기해야 한다."],
    answer: 0,
    explanation: "하자가 중대하고 명백한 경우에는 행정행위의 무효 사유가 될 수 있습니다. 취소와 무효는 하자의 정도와 다툼의 방법에서 구별됩니다.",
    deepExplanation: "정답 선택지는 무효 사유의 일반적인 판단 기준을 짚고 있습니다. 나머지 선택지는 취소권의 주체·기간, 공정력의 의미, 무효 확인 방법을 서로 혼동하도록 구성된 예시입니다."
  },
  {
    id: "sample-admin",
    exam: "국가직 9급",
    subject: "행정학",
    question: "성과주의 예산제도의 특징으로 가장 적절한 것은?",
    choices: ["사업의 투입 요소만을 기준으로 예산을 편성한다.", "사업별 업무량과 성과를 중심으로 예산을 편성한다.", "예산 항목 간 전용을 원칙적으로 전면 금지한다.", "전년도 예산을 기준으로 일정 비율만 증감한다."],
    answer: 1,
    explanation: "성과주의 예산은 사업의 업무량과 성과를 예산과 연결해 편성하는 방식입니다. 투입 중심의 통제보다 사업의 산출과 성과에 주목합니다.",
    deepExplanation: "성과주의 예산은 사업 단위와 업무량·성과 측정이 핵심입니다. 전년도 예산을 기준으로 점증하는 방식은 점증주의 예산의 특징에 가깝습니다."
  },
  {
    id: "sample-korean",
    exam: "지방직 9급",
    subject: "국어",
    question: "다음 중 맞춤법이 바른 문장은?",
    choices: ["왠지 오늘은 마음이 편하다.", "몇일 동안 답을 기다렸다.", "일이 금새 끝날 것 같다.", "그 소식에 어의가 없었다."],
    answer: 0,
    explanation: "‘왠지’는 ‘왜인지’가 줄어든 말로 맞는 표기입니다. ‘며칠’, ‘금세’, ‘어이없다’가 각각 바른 표기입니다.",
    deepExplanation: "자주 혼동하는 표기를 묻는 예시입니다. ‘왠지’만 맞고, 나머지는 각각 ‘며칠’, ‘금세’, ‘어이없었다’로 고쳐 써야 합니다."
  }
];

function normalizeSeries(series) {
  if (series === "일반직") return "일반행정";
  if (series === "교육") return "교육행정";
  return series;
}

function readFavorites() {
  try {
    const value = JSON.parse(localStorage.getItem("gongsi-favorites") || "[]");
    return Array.isArray(value) ? value : [];
  } catch { return []; }
}
let favorites = readFavorites();

function saveFavorites() {
  try { localStorage.setItem("gongsi-favorites", JSON.stringify(favorites)); }
  catch { /* localStorage unavailable */ }
  document.querySelector("#favoriteCount").textContent = favorites.length;
}

function parseDate(date) {
  const [year, month, day] = date.split("-").map(Number);
  return new Date(year, month - 1, day);
}

function getToday() {
  const now = new Date();
  return new Date(now.getFullYear(), now.getMonth(), now.getDate());
}

function dDay(date) {
  const today = getToday();
  const target = parseDate(date);
  const diff = Math.round((target - today) / 86400000);
  if (diff === 0) return "D-DAY";
  return diff > 0 ? `D-${diff}` : `D+${Math.abs(diff)}`;
}

function getFilteredSchedules() {
  const agencies = [...document.querySelectorAll('[name="agency"]:checked')].map(el => el.value);
  const stages = [...document.querySelectorAll('[name="stage"]:checked')].map(el => el.value);
  const search = document.querySelector("#searchInput").value.trim();
  return schedules.filter(item => {
    const agencyMatch = agencies.includes(item.agency);
    const stageMatch = stages.includes(item.stage);
    const searchMatch = !search || item.title.includes(search);
    const gradeMatch = !currentUser || !currentUser.grade ||
      item.grade === currentUser.grade ||
      item.grades?.includes(currentUser.grade);
    const selectedSeries = normalizeSeries(currentUser?.series);
    const seriesMatch = !selectedSeries ||
      item.series.some(series => normalizeSeries(series) === selectedSeries);
    return agencyMatch && stageMatch && searchMatch && gradeMatch && seriesMatch;
  });
}

function formatDate(date) {
  const d = parseDate(date);
  return `${d.getFullYear()}.${String(d.getMonth()+1).padStart(2,"0")}.${String(d.getDate()).padStart(2,"0")}`;
}

function getStudyTaskOwner() {
  return currentUser?.email || "guest";
}

function readStudyTasks(dateKey) {
  const allPlans = readJson("gongsi-study-tasks", {});
  const ownerPlans = allPlans[getStudyTaskOwner()];
  const tasks = ownerPlans && Array.isArray(ownerPlans[dateKey]) ? ownerPlans[dateKey] : [];
  return tasks
    .filter(task => task && typeof task.text === "string")
    .map(task => ({
      text: task.text,
      done: task.done === true,
      rating: satisfactionLevels.includes(task.rating) ? task.rating : "",
      startTime: isValidStudyTime(task.startTime) ? task.startTime : "",
      endTime: isValidStudyTime(task.endTime) ? task.endTime : ""
    }));
}

function isValidStudyTime(time) {
  return typeof time === "string" && /^([01]\d|2[0-3]):[0-5]\d$/.test(time);
}

function saveStudyTasks(dateKey, tasks) {
  const storedPlans = readJson("gongsi-study-tasks", {});
  const allPlans = storedPlans && typeof storedPlans === "object" && !Array.isArray(storedPlans)
    ? storedPlans
    : {};
  const owner = getStudyTaskOwner();
  const ownerPlans = allPlans[owner] && typeof allPlans[owner] === "object" && !Array.isArray(allPlans[owner])
    ? allPlans[owner]
    : {};
  if (tasks.length) {
    ownerPlans[dateKey] = tasks;
  } else {
    delete ownerPlans[dateKey];
  }
  allPlans[owner] = ownerPlans;
  const storageNote = document.querySelector(".planner-storage-note");
  try {
    localStorage.setItem("gongsi-study-tasks", JSON.stringify(allPlans));
  } catch {
    storageNote.textContent = "브라우저 저장에 실패했습니다. 저장 공간을 확인해 주세요.";
    return;
  }
  storageNote.textContent = "자동 저장됨 · 같은 브라우저에서 다시 접속해도 기록이 유지됩니다.";
  renderCalendar();
  if (activeView === "study") renderStudyDashboard();
  renderStudyPlanner(dateKey);
}

function renderStudyPlanner(dateKey) {
  plannerDate = dateKey;
  const date = parseDate(dateKey);
  const tasks = readStudyTasks(dateKey);
  document.querySelector("#plannerTitle").textContent =
    `${date.getFullYear()}년 ${date.getMonth() + 1}월 ${date.getDate()}일`;
  document.querySelector("#plannerProgress").textContent =
    tasks.length ? "완료 후 만족도를 기록하세요. 최하·하는 복습 필요로 표시됩니다." : "공부 계획을 추가해 보세요.";
  document.querySelector("#plannerEmpty").hidden = tasks.length > 0;
  const list = document.querySelector("#plannerTaskList");
  list.innerHTML = tasks.map((task, index) => `
    <li class="planner-task ${task.done ? "done" : ""}">
      <div class="planner-task-content">
        <label>
          <input class="planner-task-toggle" type="checkbox" data-index="${index}" ${task.done ? "checked" : ""}>
          <span>${escapeHtml(task.text)}</span>
        </label>
        ${task.startTime && task.endTime ? `<span class="planner-task-time">${task.startTime}–${task.endTime}</span>` : ""}
        ${task.done ? `
          <div class="planner-rating-row">
            <label for="planner-rating-${index}">만족도</label>
            <select class="planner-task-rating" id="planner-rating-${index}" data-index="${index}" aria-label="${escapeHtml(task.text)} 만족도">
              <option value="">선택</option>
              ${satisfactionLevels.map(level => `<option value="${level}" ${task.rating === level ? "selected" : ""}>${level}</option>`).join("")}
            </select>
            ${task.rating === "최하" || task.rating === "하" ? '<span class="planner-review-needed">복습 필요</span>' : ""}
          </div>
        ` : ""}
      </div>
      <button class="planner-task-delete" type="button" data-index="${index}" aria-label="${escapeHtml(task.text)} 삭제">×</button>
    </li>
  `).join("");
  list.querySelectorAll(".planner-task-toggle").forEach(checkbox => {
    checkbox.addEventListener("change", () => {
      const updatedTasks = readStudyTasks(dateKey);
      const task = updatedTasks[Number(checkbox.dataset.index)];
      task.done = checkbox.checked;
      if (!checkbox.checked) task.rating = "";
      saveStudyTasks(dateKey, updatedTasks);
    });
  });
  list.querySelectorAll(".planner-task-rating").forEach(select => {
    select.addEventListener("change", () => {
      const updatedTasks = readStudyTasks(dateKey);
      updatedTasks[Number(select.dataset.index)].rating = select.value;
      saveStudyTasks(dateKey, updatedTasks);
    });
  });
  list.querySelectorAll(".planner-task-delete").forEach(button => {
    button.addEventListener("click", () => {
      const updatedTasks = readStudyTasks(dateKey);
      updatedTasks.splice(Number(button.dataset.index), 1);
      saveStudyTasks(dateKey, updatedTasks);
    });
  });
}

function openStudyPlanner(dateKey) {
  renderStudyPlanner(dateKey);
  document.querySelector("#plannerBackdrop").hidden = false;
  document.querySelector("#plannerForm [name='task']").focus();
}

function openTodayStudyPlanner() {
  const today = getToday();
  viewDate = new Date(today.getFullYear(), today.getMonth(), 1);
  renderCalendar();
  const dateKey = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;
  openStudyPlanner(dateKey);
}

function formatStudyDateKey(date) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
}

function isValidStudyDateKey(dateKey) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dateKey)) return false;
  const [year, month, day] = dateKey.split("-").map(Number);
  const date = new Date(year, month - 1, day);
  return date.getFullYear() === year && date.getMonth() === month - 1 && date.getDate() === day;
}

function readStudyPlansForOwner() {
  const allPlans = readJson("gongsi-study-tasks", {});
  const ownerPlans = allPlans && typeof allPlans === "object" && !Array.isArray(allPlans)
    ? allPlans[getStudyTaskOwner()]
    : null;
  if (!ownerPlans || typeof ownerPlans !== "object" || Array.isArray(ownerPlans)) return {};
  return Object.keys(ownerPlans).reduce((plans, dateKey) => {
    if (!isValidStudyDateKey(dateKey)) return plans;
    const tasks = readStudyTasks(dateKey);
    if (tasks.length) plans[dateKey] = tasks;
    return plans;
  }, {});
}

function renderStudyDashboard() {
  const plans = readStudyPlansForOwner();
  const today = getToday();
  const weekStart = new Date(today);
  weekStart.setDate(today.getDate() - ((today.getDay() + 6) % 7));
  const weekDates = Array.from({ length: 7 }, (_, index) => {
    const date = new Date(weekStart);
    date.setDate(weekStart.getDate() + index);
    return date;
  });
  const weekDateKeys = weekDates.map(formatStudyDateKey);
  const weekTasks = weekDateKeys.flatMap(dateKey => plans[dateKey] || []);
  const completedTasks = weekTasks.filter(task => task.done);
  const ratedTasks = completedTasks.filter(task => task.rating);
  const completedCount = completedTasks.length;
  const taskCount = weekTasks.length;
  const completionRate = taskCount ? Math.round((completedCount / taskCount) * 100) : 0;
  const averageRating = ratedTasks.length
    ? (ratedTasks.reduce((sum, task) => sum + satisfactionLevels.indexOf(task.rating) + 1, 0) / ratedTasks.length).toFixed(1)
    : "—";
  document.querySelector("#studyWeekLabel").textContent =
    `${formatDate(weekDateKeys[0])} - ${formatDate(weekDateKeys[6])} · 월요일부터 일요일`;
  document.querySelector("#studyStats").innerHTML = [
    ["계획한 공부", `${taskCount}개`],
    ["완료한 공부", `${completedCount}개`],
    ["완료율", `${completionRate}%`],
    ["평균 만족도", ratedTasks.length ? `${averageRating} / 5` : "기록 없음"]
  ].map(([label, value]) => `
    <article class="study-stat">
      <span>${label}</span>
      <strong>${value}</strong>
    </article>
  `).join("");
  document.querySelector("#studyWeekGrid").innerHTML = weekDates.map((date, index) => {
    const tasks = plans[weekDateKeys[index]] || [];
    const completed = tasks.filter(task => task.done).length;
    const progress = tasks.length ? Math.round((completed / tasks.length) * 100) : 0;
    return `
      <div class="study-day-card">
        <strong>${["일", "월", "화", "수", "목", "금", "토"][date.getDay()]}</strong>
        <span>${date.getMonth() + 1}.${date.getDate()}</span>
        <small>${completed}/${tasks.length} 완료</small>
        <div class="study-progress-track"><span style="width:${progress}%"></span></div>
      </div>
    `;
  }).join("");
  const ratingCounts = satisfactionLevels.map(level => ({
    level,
    count: ratedTasks.filter(task => task.rating === level).length
  }));
  document.querySelector("#studyRatingSummary").innerHTML = ratedTasks.length
    ? `<span>이번 주 만족도</span>${ratingCounts.map(({ level, count }) =>
      `<span class="study-rating-chip">${level} <strong>${count}</strong></span>`
    ).join("")}`
    : '<span>이번 주에 만족도를 기록한 항목이 없습니다.</span>';

  const reviewTasks = Object.entries(plans)
    .flatMap(([dateKey, tasks]) => tasks
      .filter(task => task.done && (task.rating === "최하" || task.rating === "하"))
      .map(task => ({ dateKey, task })))
    .sort((a, b) => a.dateKey.localeCompare(b.dateKey));
  document.querySelector("#studyReviewCount").textContent = `${reviewTasks.length}개`;
  document.querySelector("#studyReviewEmpty").hidden = reviewTasks.length > 0;
  const reviewList = document.querySelector("#studyReviewList");
  reviewList.innerHTML = reviewTasks.map(({ dateKey, task }) => `
    <li class="study-review-item">
      <div>
        <span>${formatDate(dateKey)} · ${task.rating} · 복습 필요</span>
        <strong>${escapeHtml(task.text)}</strong>
      </div>
      <button type="button" data-study-review-date="${dateKey}">계획 열기</button>
    </li>
  `).join("");
  reviewList.querySelectorAll("[data-study-review-date]").forEach(button => {
    button.addEventListener("click", () => openStudyPlanner(button.dataset.studyReviewDate));
  });
}

function validateStudyBackup(backup) {
  if (!backup || backup.format !== "gongsi-study-checklist" || backup.version !== 1 ||
      !backup.plans || typeof backup.plans !== "object" || Array.isArray(backup.plans)) {
    return null;
  }
  const plans = {};
  for (const [dateKey, tasks] of Object.entries(backup.plans)) {
    if (!isValidStudyDateKey(dateKey) || !Array.isArray(tasks)) return null;
    const validatedTasks = [];
    for (const task of tasks) {
      if (!task || typeof task.text !== "string" || !task.text.trim() || task.text.trim().length > 100 ||
          typeof task.done !== "boolean" ||
          (task.rating !== "" && !satisfactionLevels.includes(task.rating)) ||
          ((task.startTime || task.endTime) &&
            (!isValidStudyTime(task.startTime) || !isValidStudyTime(task.endTime) || task.endTime <= task.startTime))) {
        return null;
      }
      validatedTasks.push({
        text: task.text.trim(),
        done: task.done,
        rating: task.rating,
        startTime: task.startTime || "",
        endTime: task.endTime || ""
      });
    }
    if (validatedTasks.length) plans[dateKey] = validatedTasks;
  }
  return plans;
}

function downloadStudyBackup() {
  const backup = {
    format: "gongsi-study-checklist",
    version: 1,
    exportedAt: new Date().toISOString(),
    plans: readStudyPlansForOwner()
  };
  const url = URL.createObjectURL(new Blob([JSON.stringify(backup, null, 2)], { type: "application/json" }));
  const link = document.createElement("a");
  link.href = url;
  link.download = `gongsi-study-checklist-${formatStudyDateKey(getToday())}.json`;
  link.click();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  document.querySelector("#studyBackupStatus").textContent = "체크리스트 백업 파일을 저장했습니다.";
}

async function restoreStudyBackup(file) {
  const status = document.querySelector("#studyBackupStatus");
  if (file.size > 5 * 1024 * 1024) {
    status.textContent = "백업 파일은 5MB 이하만 복원할 수 있습니다.";
    return;
  }
  let contents;
  try {
    contents = await file.text();
  } catch {
    status.textContent = "백업 파일을 읽지 못했습니다.";
    return;
  }
  let backup;
  try {
    backup = JSON.parse(contents);
  } catch {
    status.textContent = "올바른 JSON 백업 파일이 아닙니다.";
    return;
  }
  const plans = validateStudyBackup(backup);
  if (!plans) {
    status.textContent = "지원하지 않거나 손상된 체크리스트 백업 파일입니다.";
    return;
  }
  const taskCount = Object.values(plans).reduce((count, tasks) => count + tasks.length, 0);
  if (!window.confirm(`현재 계정의 체크리스트를 백업 내용(${taskCount}개 항목)으로 교체할까요?`)) {
    status.textContent = "복원을 취소했습니다.";
    return;
  }
  const storedPlans = readJson("gongsi-study-tasks", {});
  const allPlans = storedPlans && typeof storedPlans === "object" && !Array.isArray(storedPlans)
    ? storedPlans
    : {};
  allPlans[getStudyTaskOwner()] = plans;
  try {
    localStorage.setItem("gongsi-study-tasks", JSON.stringify(allPlans));
  } catch {
    status.textContent = "브라우저 저장 공간이 부족해 복원하지 못했습니다.";
    return;
  }
  renderCalendar();
  renderStudyDashboard();
  status.textContent = `백업에서 공부 계획 ${taskCount}개를 복원했습니다.`;
}

function renderCalendar() {
  const year = viewDate.getFullYear();
  const month = viewDate.getMonth();
  document.querySelector("#monthTitle").textContent = `${year}년 ${month + 1}월`;
  const grid = document.querySelector("#calendarGrid");
  grid.innerHTML = "";
  const first = new Date(year, month, 1);
  const start = new Date(year, month, 1 - first.getDay());
  const filtered = getFilteredSchedules();

  for (let i = 0; i < 42; i++) {
    const date = new Date(start);
    date.setDate(start.getDate() + i);
    const dateKey = `${date.getFullYear()}-${String(date.getMonth()+1).padStart(2,"0")}-${String(date.getDate()).padStart(2,"0")}`;
    const cell = document.createElement("div");
    cell.className = "day-cell";
    if (date.getMonth() !== month) cell.classList.add("outside");
    const today = getToday();
    if (dateKey === `${today.getFullYear()}-${String(today.getMonth()+1).padStart(2,"0")}-${String(today.getDate()).padStart(2,"0")}`) cell.classList.add("today");
    cell.innerHTML = `<span class="day-number">${date.getDate()}</span>`;

    const studyTasks = readStudyTasks(dateKey);
    studyTasks.slice(0, 2).forEach(task => {
      const taskButton = document.createElement("button");
      taskButton.type = "button";
      const needsReview = task.rating === "최하" || task.rating === "하";
      const timeRange = task.startTime && task.endTime ? `${task.startTime}–${task.endTime}` : "";
      taskButton.className = `study-task-chip${task.done ? " done" : ""}${needsReview ? " needs-review" : ""}`;
      taskButton.textContent = `${timeRange ? `${timeRange} ` : ""}${task.text}`;
      taskButton.title = `${timeRange ? `${timeRange} · ` : ""}${needsReview ? "복습 필요 · " : task.done ? "완료 · " : ""}${task.text}`;
      taskButton.addEventListener("click", () => openStudyPlanner(dateKey));
      cell.appendChild(taskButton);
    });
    if (studyTasks.length > 2) {
      const moreButton = document.createElement("button");
      moreButton.type = "button";
      moreButton.className = "study-task-more";
      moreButton.textContent = `+${studyTasks.length - 2}개 더`;
      moreButton.title = "공부 계획 전체 보기";
      moreButton.addEventListener("click", () => openStudyPlanner(dateKey));
      cell.appendChild(moreButton);
    }

    const dayEvents = filtered.filter(item => {
      if (item.endDate) {
        return dateKey >= item.date && dateKey <= item.endDate;
      }
      return item.date === dateKey;
    });
    dayEvents.forEach(item => {
      const chip = document.createElement("button");
      chip.className = `event-chip ${stageClass[item.stage]}`;
      chip.innerHTML = `<strong>${item.title}</strong>${favorites.includes(item.id) ? '<span class="favorite-star">★</span>' : ""}`;
      chip.title = item.title;
      chip.addEventListener("click", () => openModal(item));
      cell.appendChild(chip);
    });
    grid.appendChild(cell);
  }
  renderUpcoming(filtered);
}

function renderUpcoming(filtered) {
  const list = document.querySelector("#upcomingList");
  let items = [...filtered].sort((a,b) => parseDate(a.date) - parseDate(b.date));
  if (activeView === "favorites") items = items.filter(item => favorites.includes(item.id));
  const today = getToday();
  items = items.filter(item => parseDate(item.date) >= today).slice(0, 12);
  list.innerHTML = "";
  if (!items.length) {
    list.innerHTML = '<div class="empty-state">표시할 일정이 없습니다.</div>';
    return;
  }
  items.forEach(item => {
    const date = parseDate(item.date);
    const el = document.createElement("button");
    el.className = "upcoming-item";
    el.style.cssText = "width:100%;border:0;background:none;text-align:left;padding:0;";
    el.innerHTML = `
      <div class="upcoming-date"><strong>${date.getDate()}</strong><span>${date.getMonth()+1}월</span></div>
      <div class="upcoming-info"><strong>${item.title}</strong><span>${item.agency} · ${item.stage}</span></div>
      <span class="dday">${dDay(item.date)}</span>
    `;
    el.addEventListener("click", () => openModal(item));
    list.appendChild(el);
  });
}

function openModal(item) {
  const backdrop = document.querySelector("#modalBackdrop");
  const content = document.querySelector("#modalContent");
  const isFavorite = favorites.includes(item.id);
  content.innerHTML = `
    <span class="modal-stage ${stageClass[item.stage]}">${item.stage}</span>
    <h2 id="modalTitle">${item.title}</h2>
    <div class="modal-agency">${item.agency} · 공무원 채용시험</div>
    <div class="modal-meta">
      <div><span>시험 일정</span><strong>${formatDate(item.date)}${item.endDate ? ` ~ ${formatDate(item.endDate)}` : ""}</strong></div>
      <div><span>D-day</span><strong>${dDay(item.date)}</strong></div>
      <div><span>데이터 등록일</span><strong>${formatDate(scheduleDataDate)}</strong></div>
      <div><span>일정 확인</span><strong>최종 일정은 공고문 확인</strong></div>
    </div>
    <div class="modal-actions">
      ${item.notice ? `<a href="${item.notice}" target="_blank" rel="noopener">공식 공고 보기</a>` : ""}
      ${item.apply ? `<a href="${item.apply}" target="_blank" rel="noopener">원서접수 바로가기</a>` : ""}
      <button id="reminderButton" class="${isReminderSet(item.id) ? "active" : ""}" aria-label="일정 알림">${isReminderSet(item.id) ? "🔔" : "알림"}</button>
      <button id="calendarExportButton" aria-label="캘린더에 추가">＋</button>
      <button id="favoriteButton" class="${isFavorite ? "active" : ""}" aria-label="즐겨찾기">${isFavorite ? "★" : "☆"}</button>
    </div>
    <p class="reminder-status" id="reminderStatus" aria-live="polite"></p>
  `;
  backdrop.hidden = false;
  document.querySelector("#reminderButton").addEventListener("click", () => toggleReminder(item));
  document.querySelector("#calendarExportButton").addEventListener("click", () => downloadCalendarEvent(item));
  document.querySelector("#favoriteButton").addEventListener("click", () => {
    favorites = favorites.includes(item.id) ? favorites.filter(id => id !== item.id) : [...favorites, item.id];
    saveFavorites();
    renderCalendar();
    openModal(item);
  });
}

function readStoredArray(key) {
  try {
    const value = JSON.parse(localStorage.getItem(key) || "[]");
    return Array.isArray(value) ? value : [];
  } catch { return []; }
}

function isReminderSet(id) {
  return readStoredArray("gongsi-reminders").includes(id);
}

async function toggleReminder(item) {
  const reminders = readStoredArray("gongsi-reminders");
  const button = document.querySelector("#reminderButton");
  const status = document.querySelector("#reminderStatus");
  if (reminders.includes(item.id)) {
    localStorage.setItem("gongsi-reminders", JSON.stringify(reminders.filter(id => id !== item.id)));
    status.textContent = "알림을 해제했습니다.";
    button.textContent = "알림";
    button.classList.remove("active");
    return;
  }
  if (!("Notification" in window)) {
    status.textContent = "이 브라우저는 알림을 지원하지 않습니다. 캘린더 추가를 이용해 주세요.";
    return;
  }
  let permission;
  try {
    permission = Notification.permission === "granted" ? "granted" : await Notification.requestPermission();
  } catch {
    status.textContent = "알림 권한을 요청할 수 없습니다. 브라우저 설정을 확인해 주세요.";
    return;
  }
  if (permission !== "granted") {
    status.textContent = "브라우저 알림 권한이 필요합니다. 권한을 허용한 뒤 다시 시도해 주세요.";
    return;
  }
  localStorage.setItem("gongsi-reminders", JSON.stringify([...reminders, item.id]));
  button.textContent = "🔔";
  button.classList.add("active");
  status.textContent = "시험 하루 전 오전 9시에 알림을 보냅니다. 알림을 받으려면 사이트를 열어 두세요.";
  checkReminders();
}

function checkReminders() {
  if (!("Notification" in window) || Notification.permission !== "granted") return;
  const reminders = readStoredArray("gongsi-reminders");
  const sent = readStoredArray("gongsi-sent-reminders");
  const now = new Date();
  schedules.filter(item => reminders.includes(item.id) && !sent.includes(item.id)).forEach(item => {
    const reminderAt = parseDate(item.date);
    reminderAt.setDate(reminderAt.getDate() - 1);
    reminderAt.setHours(9, 0, 0, 0);
    if (getToday() > parseDate(item.date)) {
      sent.push(item.id);
      return;
    }
    if (now >= reminderAt) {
      const notification = new Notification("시험 일정 알림", {
        body: `${item.title} · ${formatDate(item.date)}`,
        tag: `gongsi-${item.id}`
      });
      notification.onclick = () => {
        window.focus();
        openModal(item);
        notification.close();
      };
      sent.push(item.id);
    }
  });
  localStorage.setItem("gongsi-sent-reminders", JSON.stringify([...new Set(sent)]));
}

function downloadCalendarEvent(item) {
  const toIcsDate = date => date.replaceAll("-", "");
  const nextDay = date => {
    const end = parseDate(date);
    end.setDate(end.getDate() + 1);
    return `${end.getFullYear()}${String(end.getMonth()+1).padStart(2,"0")}${String(end.getDate()).padStart(2,"0")}`;
  };
  const escapeIcs = text => text.replace(/\\/g, "\\\\").replace(/,/g, "\\,").replace(/;/g, "\\;").replace(/\n/g, "\\n");
  const endDate = item.endDate ? nextDay(item.endDate) : nextDay(item.date);
  const content = [
    "BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Gongsi Calendar//KO",
    "BEGIN:VEVENT", `UID:${item.id}@gongsi-calendar`, `DTSTAMP:${new Date().toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "")}`,
    `DTSTART;VALUE=DATE:${toIcsDate(item.date)}`, `DTEND;VALUE=DATE:${endDate}`,
    `SUMMARY:${escapeIcs(item.title)}`, `DESCRIPTION:${escapeIcs(`${item.agency} ${item.stage} 일정`)}`,
    "END:VEVENT", "END:VCALENDAR"
  ].join("\r\n");
  const url = URL.createObjectURL(new Blob([content], { type:"text/calendar;charset=utf-8" }));
  const link = document.createElement("a");
  link.href = url;
  link.download = `${item.id}.ics`;
  link.click();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

document.querySelector("#prevMonth").addEventListener("click", () => {
  viewDate = new Date(viewDate.getFullYear(), viewDate.getMonth() - 1, 1);
  renderCalendar();
});
document.querySelector("#nextMonth").addEventListener("click", () => {
  viewDate = new Date(viewDate.getFullYear(), viewDate.getMonth() + 1, 1);
  renderCalendar();
});
document.querySelector("#todayButton").addEventListener("click", () => {
  const today = getToday();
  viewDate = new Date(today.getFullYear(), today.getMonth(), 1);
  renderCalendar();
});
document.querySelector("#addTodayTaskButton").addEventListener("click", openTodayStudyPlanner);
document.querySelector("#modalClose").addEventListener("click", () => document.querySelector("#modalBackdrop").hidden = true);
document.querySelector("#modalBackdrop").addEventListener("click", (event) => {
  if (event.target.id === "modalBackdrop") event.currentTarget.hidden = true;
});
document.querySelector("#plannerClose").addEventListener("click", () => {
  document.querySelector("#plannerBackdrop").hidden = true;
});
document.querySelector("#plannerBackdrop").addEventListener("click", event => {
  if (event.target.id === "plannerBackdrop") event.currentTarget.hidden = true;
});
document.querySelector("#plannerForm").addEventListener("submit", event => {
  event.preventDefault();
  if (!plannerDate) return;
  const input = event.currentTarget.elements.task;
  const text = input.value.trim();
  if (!text) return;
  const startTime = event.currentTarget.elements.startTime.value;
  const endTime = event.currentTarget.elements.endTime.value;
  const formError = document.querySelector("#plannerFormError");
  if (Boolean(startTime) !== Boolean(endTime)) {
    formError.textContent = "시작 시간과 종료 시간을 모두 입력해 주세요.";
    return;
  }
  if (startTime && endTime <= startTime) {
    formError.textContent = "종료 시간은 시작 시간보다 늦어야 합니다.";
    return;
  }
  formError.textContent = "";
  const tasks = readStudyTasks(plannerDate);
  tasks.push({ text, done: false, startTime, endTime });
  saveStudyTasks(plannerDate, tasks);
  event.currentTarget.reset();
  input.focus();
});
document.querySelector("#plannerForm").addEventListener("input", () => {
  document.querySelector("#plannerFormError").textContent = "";
});
document.querySelector("#studyBackupExport").addEventListener("click", downloadStudyBackup);
document.querySelector("#studyBackupImport").addEventListener("click", () => {
  document.querySelector("#studyBackupFile").click();
});
document.querySelector("#studyBackupFile").addEventListener("change", async event => {
  const input = event.currentTarget;
  const file = input.files[0];
  if (!file) return;
  try {
    await restoreStudyBackup(file);
  } finally {
    input.value = "";
  }
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    document.querySelector("#plannerBackdrop").hidden = true;
    document.querySelector("#premiumCheckoutBackdrop").hidden = true;
  }
});
document.querySelector("#searchToggle").addEventListener("click", () => {
  document.querySelector("#searchInput").focus();
});
document.querySelector("#searchInput").addEventListener("input", renderCalendar);
document.querySelectorAll('[name="agency"], [name="stage"]').forEach(el => el.addEventListener("change", renderCalendar));
document.querySelectorAll(".nav-item").forEach(button => button.addEventListener("click", () => {
  document.querySelectorAll(".nav-item").forEach(item => item.classList.remove("active"));
  button.classList.add("active");
  activeView = button.dataset.view;
  showActiveView();
}));
document.querySelector("#brandButton").addEventListener("click", () => {
  activeView = "calendar";
  viewDate = new Date(2027,0,1);
  document.querySelectorAll(".nav-item").forEach((item, i) => item.classList.toggle("active", i === 0));
  showActiveView();
});
document.querySelector("#upcomingMore").addEventListener("click", () => {
  activeView = "community";
  document.querySelectorAll(".nav-item").forEach(item => item.classList.toggle("active", item.dataset.view === "community"));
  showActiveView();
});

function readJson(key, fallback) {
  try {
    const value = JSON.parse(localStorage.getItem(key));
    return value || fallback;
  } catch { return fallback; }
}

function renderAuth(tab) {
  const content = document.querySelector("#authContent");
  document.querySelector("#authBackdrop").classList.toggle("auth-reset", tab === "reset");
  document.querySelectorAll("[data-auth-tab]").forEach(button =>
    button.classList.toggle("active", button.dataset.authTab === tab)
  );

  if (tab === "login") {
    content.innerHTML = `
      <h2 id="authTitle">다시 만나서 반가워요</h2>
      <p class="auth-lead">내 시험 일정으로 바로 이동하세요.</p>
      <p class="auth-notice" id="authNotice" hidden></p>
      <form id="loginForm" class="auth-form">
        <label>이메일<input name="email" type="email" placeholder="name@example.com" required></label>
        <label>비밀번호<input name="password" type="password" placeholder="비밀번호" minlength="4" required></label>
        <p class="auth-error" id="authError"></p>
        <button type="submit" class="auth-submit">로그인</button>
      </form>
      <button type="button" class="auth-link" id="forgotPasswordButton">비밀번호를 잊으셨나요?</button>
      <p class="auth-storage-note">현재 가입 정보는 이 브라우저에 저장됩니다.</p>
    `;
    document.querySelector("#forgotPasswordButton").addEventListener("click", () => renderAuth("reset"));
    document.querySelector("#loginForm").addEventListener("submit", (event) => {
      event.preventEvent?.();
      event.preventDefault();
      const form = new FormData(event.currentTarget);
      const users = readJson("gongsi-users", {});
      const email = form.get("email").trim();
      const password = form.get("password");
      const user = users[email];
      if (!user || user.password !== password) {
        document.querySelector("#authError").textContent = "이메일 또는 비밀번호가 일치하지 않습니다.";
        return;
      }
      currentUser = { ...user, series: normalizeSeries(user.series) };
      isPremiumDemo = Boolean(currentUser.premium);
      users[email] = currentUser;
      localStorage.setItem("gongsi-users", JSON.stringify(users));
      localStorage.setItem("gongsi-current-user", JSON.stringify(currentUser));
      closeAuth();
      updateProfile();
      jumpToProfileSchedule();
      renderCalendar();
    });
  } else if (tab === "reset") {
    content.innerHTML = `
      <h2 id="authTitle">비밀번호 재설정</h2>
      <p class="auth-lead">가입할 때 사용한 이메일과 새 비밀번호를 입력하세요.</p>
      <p class="auth-reset-note">이 앱은 이메일을 실제로 확인하지 않습니다. 이 브라우저에 저장된 계정의 비밀번호만 변경됩니다.</p>
      <form id="resetPasswordForm" class="auth-form">
        <label>이메일<input name="email" type="email" placeholder="name@example.com" autocomplete="email" required></label>
        <label>새 비밀번호<input name="password" type="password" placeholder="4자 이상" minlength="4" autocomplete="new-password" required></label>
        <label>새 비밀번호 확인<input name="confirmPassword" type="password" placeholder="새 비밀번호 다시 입력" minlength="4" autocomplete="new-password" required></label>
        <p class="auth-error" id="authError"></p>
        <button type="submit" class="auth-submit">비밀번호 변경</button>
      </form>
      <button type="button" class="auth-link" id="resetBackButton">로그인으로 돌아가기</button>
    `;
    document.querySelector("#resetBackButton").addEventListener("click", () => renderAuth("login"));
    document.querySelector("#resetPasswordForm").addEventListener("submit", (event) => {
      event.preventDefault();
      const form = new FormData(event.currentTarget);
      const email = form.get("email").trim();
      const password = form.get("password");
      const users = readJson("gongsi-users", {});
      if (!users[email]) {
        document.querySelector("#authError").textContent = "가입된 이메일을 찾을 수 없습니다.";
        return;
      }
      if (password !== form.get("confirmPassword")) {
        document.querySelector("#authError").textContent = "새 비밀번호가 서로 일치하지 않습니다.";
        return;
      }
      users[email].password = password;
      localStorage.setItem("gongsi-users", JSON.stringify(users));
      renderAuth("login");
      const notice = document.querySelector("#authNotice");
      notice.textContent = "비밀번호를 변경했습니다. 새 비밀번호로 로그인해 주세요.";
      notice.hidden = false;
    });
  } else {
    const savedName = currentUser?.name || "";
    const savedGrade = currentUser?.grade || "";
    const savedSeries = normalizeSeries(currentUser?.series || "");
    content.innerHTML = `
      <h2 id="authTitle">${currentUser ? "시험 정보를 수정하세요" : "나에게 맞는 일정 만들기"}</h2>
      <p class="auth-lead">시험 직급과 직렬을 선택하면 맞춤 캘린더를 보여드려요.</p>
      <form id="signupForm" class="auth-form">
        <label>이름<input name="name" type="text" placeholder="이름" value="${savedName}" required></label>
        <label>이메일<input name="email" type="email" placeholder="name@example.com" value="${currentUser?.email || ""}" ${currentUser ? "readonly" : "required"}></label>
        ${currentUser ? "" : '<label>비밀번호<input name="password" type="password" placeholder="4자 이상" minlength="4" required></label>'}
        <div class="profile-select-grid">
          <label>직급
            <select name="grade" required>
              <option value="">선택</option>
              <option value="9급" ${savedGrade === "9급" ? "selected" : ""}>9급</option>
              <option value="8급" ${savedGrade === "8급" ? "selected" : ""}>8급</option>
              <option value="7급" ${savedGrade === "7급" ? "selected" : ""}>7급</option>
              <option value="5급" ${savedGrade === "5급" ? "selected" : ""}>5급</option>
            </select>
          </label>
          <label>직렬
            <select name="series" required>
              <option value="">선택</option>
              <optgroup label="행정직">
                <option>일반행정</option><option>인사</option><option>세무</option><option>교육행정</option><option>사회복지</option>
              </optgroup>
              <optgroup label="특정직">
                <option>경찰</option><option>소방</option><option>법원행정</option><option>교정</option><option>외교</option>
              </optgroup>
              <optgroup label="기술직">
                <option>토목</option><option>건축</option><option>환경</option><option>전기</option>
              </optgroup>
            </select>
          </label>
        </div>
        <p class="auth-error" id="authError"></p>
        <button type="submit" class="auth-submit">회원가입하고 시작하기</button>
      </form>
    `;
    if (savedSeries) {
      const seriesSelect = document.querySelector("#signupForm [name='series']");
      [...seriesSelect.options].forEach(option => { option.selected = option.value === savedSeries; });
    }
    document.querySelector("#signupForm").addEventListener("submit", (event) => {
      event.preventDefault();
      const form = new FormData(event.currentTarget);
      const email = form.get("email").trim();
      const users = readJson("gongsi-users", {});
      if (!currentUser && users[email]) {
        document.querySelector("#authError").textContent = "이미 등록된 이메일입니다.";
        return;
      }
      const user = {
        name: form.get("name").trim(),
        email,
        password: currentUser ? currentUser.password : form.get("password"),
        grade: form.get("grade"),
        series: normalizeSeries(form.get("series")),
        premium: Boolean(currentUser?.premium)
      };
      users[email] = user;
      localStorage.setItem("gongsi-users", JSON.stringify(users));
      localStorage.setItem("gongsi-current-user", JSON.stringify(user));
      currentUser = user;
      isPremiumDemo = Boolean(currentUser.premium);
      closeAuth();
      updateProfile();
      jumpToProfileSchedule();
      renderCalendar();
    });
  }
}

function openAuth(tab = "login") {
  document.body.classList.toggle("auth-required", !currentUser);
  document.querySelector("#authGateBrand").hidden = Boolean(currentUser);
  document.querySelector("#authBackdrop").hidden = false;
  renderAuth(tab);
}

function closeAuth() {
  if (!currentUser) return;
  document.querySelector("#authBackdrop").hidden = true;
  document.querySelector("#authGateBrand").hidden = true;
  document.body.classList.remove("auth-required");
}

function updateProfile() {
  const account = document.querySelector("#accountButton");
  const title = document.querySelector("#profileTitle");
  const premiumBadge = document.querySelector("#accountPremiumBadge");
  if (currentUser) {
    account.textContent = currentUser.name.charAt(0);
    account.className = "avatar logged-in";
    title.textContent = `${currentUser.grade} · ${normalizeSeries(currentUser.series)}`;
    document.querySelector("#monthProfileBadge").textContent = `${currentUser.grade} 맞춤 일정`;
    document.querySelector("#accountMenuName").textContent = currentUser.name;
    document.querySelector("#accountMenuInfo").textContent = `${currentUser.grade} · ${normalizeSeries(currentUser.series)}`;
    premiumBadge.hidden = !isPremiumDemo;
  } else {
    account.textContent = "로그인";
    account.className = "avatar";
    title.textContent = "시험 유형을 설정해 주세요";
    document.querySelector("#monthProfileBadge").textContent = "전체 일정";
    premiumBadge.hidden = true;
  }
}

function jumpToProfileSchedule() {
  if (!currentUser) {
    viewDate = new Date(2027, 0, 1);
    return;
  }
  const items = getFilteredSchedules()
    .filter(item => item.agency === "국가직")
    .sort((a, b) => parseDate(a.date) - parseDate(b.date));
  if (items.length) {
    const date = parseDate(items[0].date);
    viewDate = new Date(date.getFullYear(), date.getMonth(), 1);
  }
}

document.querySelector("#accountButton").addEventListener("click", (event) => {
  event.stopPropagation();
  if (currentUser) {
    const menu = document.querySelector("#accountMenu");
    menu.hidden = !menu.hidden;
  } else {
    openAuth("login");
  }
});
document.querySelector("#editProfileButton").addEventListener("click", () => {
  document.querySelector("#accountMenu").hidden = true;
  openAuth("signup");
});
document.querySelector("#logoutButton").addEventListener("click", () => {
  localStorage.removeItem("gongsi-current-user");
  currentUser = null;
  isPremiumDemo = false;
  expandedPastExplanations.clear();
  document.querySelector("#accountMenu").hidden = true;
  updateProfile();
  renderCalendar();
  openAuth("login");
});
document.addEventListener("click", (event) => {
  if (!event.target.closest(".account-menu-wrap")) {
    document.querySelector("#accountMenu").hidden = true;
  }
});
document.querySelector("#profileEdit").addEventListener("click", () => openAuth(currentUser ? "signup" : "login"));
document.querySelector("#authClose").addEventListener("click", closeAuth);
document.querySelector("#authBackdrop").addEventListener("click", (event) => {
  if (event.target.id === "authBackdrop") closeAuth();
});
document.querySelectorAll("[data-auth-tab]").forEach(button =>
  button.addEventListener("click", () => renderAuth(button.dataset.authTab))
);

let communityCategory = "전체";
let replyingTo = null;
let reportingPost = null;
const defaultCommunityPosts = [
  { id:"post1", category:"스터디메이트 찾기", title:"온라인으로 매일 9급 공부하실 분 찾습니다", body:"아침 8시부터 오후 2시까지 집중 스터디를 진행하고 있습니다. 노트 공유와 주간 목표 점검도 함께 해요.", author:"민트토끼#1284", date:"방금 전", comments:[{author:"연필공주#4521",body:"저 참여하고 싶어요. 9급 일반행정 준비 중입니다."},{author:"모닝독서#7720",body:"어디서 스터디를 진행하시나요?"}] },
  { id:"post2", category:"노베이스 공부법", title:"공시 노베이스인데 인강은 어디부터 들어야 할까요?", body:"국어와 행정법이 막막합니다. 기초 이론부터 문제풀이 순서로 공부하는 방법을 알려주시면 감사하겠습니다.", author:"노베이스곰#3098", date:"12분 전", comments:[{author:"행정돌핀#6112",body:"우선 기초 개념 강의를 듣고 기출은 주차별로 푸는 걸 추천해요."},{author:"합격향기#9042",body:"국어 문법과 독해를 매일 짧게 나눠서 하는 게 도움이 됐어요."}] },
  { id:"post3", category:"과목별 공부", title:"한국사 심화 1급 목표로 공부 순서 공유", body:"개념 연표 정리 → 기출 필수 날짜 반복 → 연도별 문제풀이 순으로 진행 중입니다.", author:"한능검수험생#5150", date:"28분 전", comments:[{author:"연표장인#2486",body:"연도보다 왕이나 사건의 흐름을 묶어서 외우니 기억이 더 잘 남았어요."}] },
  { id:"post4", category:"시험 질문", title:"행정학과 행정법 중 어떤 과목부터 시작하면 좋을까요?", body:"전공도 없고 기초도 없습니다. 두 과목의 기초 이론 순서를 같이 고민하고 싶어요.", author:"첫도전곰#8421", date:"1시간 전", comments:[{author:"법전도사#1938",body:"행정법보다 행정학 개념을 먼저 잡고 비교해 보면 수월합니다."}] },
  { id:"post5", category:"합격 후기", title:"9급 필기 합격 후 면접 준비 루틴 공유", body:"기출로 예상 질문을 정리하고 매일 모의 면접을 했습니다. 공직관과 조직 사례는 구체적으로 준비했어요.", author:"합격수기#7007", date:"2시간 전", comments:[{author:"면접연습생#3604",body:"공직관 답변 구조가 정말 도움이 됩니다."},{author:"목표달성#5019",body:"모의 면접 횟수를 기록하신 방법도 궁금해요!"}] }
];

function readCommunityPosts() {
  try {
    const posts = JSON.parse(localStorage.getItem("gongsi-community") || "[]");
    return Array.isArray(posts) ? posts : [];
  } catch {
    return [];
  }
}

function getVirtualNickname() {
  if (!currentUser) return "게스트";
  if (!currentUser.nickname) {
    const salt = [...(currentUser.email || "user")].reduce((sum, char) => sum + char.charCodeAt(0), 0);
    currentUser.nickname = `수험생#${String(1000 + (salt % 9000)).padStart(4, "0")}`;
    localStorage.setItem("gongsi-current-user", JSON.stringify(currentUser));
  }
  return currentUser.nickname;
}

function readCommunityComments() {
  try {
    const comments = JSON.parse(localStorage.getItem("gongsi-community-comments") || "{}");
    return comments && typeof comments === "object" ? comments : {};
  } catch { return {}; }
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;"
  })[char]);
}

function readCommunityMap(key) {
  try {
    const value = JSON.parse(localStorage.getItem(key) || "{}");
    return value && typeof value === "object" && !Array.isArray(value) ? value : {};
  } catch { return {}; }
}

function getVoterId() {
  return currentUser?.email || "local-guest";
}

function renderCommunity() {
  const posts = [...readCommunityPosts(), ...defaultCommunityPosts];
  const likesByPost = readCommunityMap("gongsi-community-likes");
  const blockedAuthors = readStoredArray("gongsi-blocked-authors");
  const commentsByPost = readCommunityComments();
  const search = document.querySelector("#communitySearch").value.trim().toLocaleLowerCase();
  const sort = document.querySelector("#communitySort").value;
  let filtered = posts.filter(post => {
    const matchesCategory = communityCategory === "전체" || post.category === communityCategory;
    const matchesSearch = !search || `${post.title} ${post.body} ${post.author}`.toLocaleLowerCase().includes(search);
    return matchesCategory && matchesSearch && !blockedAuthors.includes(post.author);
  });
  if (sort === "popular") {
    filtered.sort((a, b) => {
      const score = post => (likesByPost[post.id] || []).length +
        (post.comments || []).length + (commentsByPost[post.id] || []).length;
      return score(b) - score(a);
    });
  } else {
    const savedPosts = readCommunityPosts();
    const savedOrder = new Map(savedPosts.map((post, index) => [post.id, index]));
    const defaultOrder = new Map(defaultCommunityPosts.map((post, index) => [post.id, savedPosts.length + index]));
    filtered.sort((a, b) =>
      (savedOrder.get(a.id) ?? defaultOrder.get(a.id) ?? Number.MAX_SAFE_INTEGER) -
      (savedOrder.get(b.id) ?? defaultOrder.get(b.id) ?? Number.MAX_SAFE_INTEGER)
    );
  }
  const feed = document.querySelector("#communityFeed");
  if (!filtered.length) {
    feed.innerHTML = '<div class="empty-state">조건에 맞는 게시글이 없습니다.</div>';
    return;
  }
  feed.innerHTML = filtered.map(post => {
    const comments = [...(post.comments || []), ...(commentsByPost[post.id] || [])];
    const likes = likesByPost[post.id] || [];
    const liked = likes.includes(getVoterId());
    const displayComments = comments.map((comment, index) => ({ comment, index }))
      .filter(({ comment }) => !comment.parentId);
    return `
    <article class="community-post">
      <div class="post-avatar">${escapeHtml(post.author.charAt(0))}</div>
      <div class="post-main">
        <span class="post-category">${escapeHtml(post.category)}</span>
        <h3>${escapeHtml(post.title)}</h3>
        <p>${escapeHtml(post.body)}</p>
        <div class="post-actions">
          <button type="button" class="like-post ${liked ? "liked" : ""}" data-post-id="${escapeHtml(post.id)}">♥ 좋아요 ${likes.length}</button>
          <button type="button" class="focus-comments" data-post-id="${escapeHtml(post.id)}">댓글 ${comments.length}</button>
          <button type="button" class="report-post" data-post-id="${escapeHtml(post.id)}" aria-label="게시글 신고">신고</button>
          <button type="button" class="block-author" data-author="${escapeHtml(post.author)}">작성자 차단</button>
        </div>
        <div class="post-comments">
          <strong>댓글 ${comments.length}</strong>
          ${displayComments.slice(-3).map(({comment, index}) => {
            const parentId = `${post.id}-${index}`;
            const replies = comments.filter(reply => reply.parentId === parentId);
            return `
              <div class="comment-row"><b>${escapeHtml(comment.author)}</b><span>${escapeHtml(comment.body)}</span></div>
              <button type="button" class="comment-reply-button" data-post-id="${escapeHtml(post.id)}" data-parent-id="${escapeHtml(parentId)}">답글 ${replies.length ? `· ${replies.length}` : ""}</button>
              ${replies.map(reply => `<div class="comment-nested"><b>${escapeHtml(reply.author)}</b> ${escapeHtml(reply.body)}</div>`).join("")}
              ${replyingTo === `${post.id}:${parentId}` ? `
                <form class="comment-reply-form" data-post-id="${escapeHtml(post.id)}" data-parent-id="${escapeHtml(parentId)}">
                  <input name="reply" maxlength="300" placeholder="답글을 입력하세요" required>
                  <button type="submit">등록</button>
                </form>` : ""}
            `;
          }).join("")}
          ${currentUser ? `
            <form class="comment-form" data-post-id="${post.id}">
              <input type="text" name="comment" maxlength="300" placeholder="댓글을 입력하세요" required>
              <button type="submit">등록</button>
            </form>
          ` : '<button class="comment-login" type="button">댓글은 로그인 후 작성할 수 있습니다</button>'}
          ${reportingPost === post.id ? `
            <form class="report-reason-form" data-post-id="${escapeHtml(post.id)}">
              <select name="reason" aria-label="신고 사유"><option>광고·스팸</option><option>욕설·혐오 표현</option><option>허위 정보</option><option>기타 부적절한 내용</option></select>
              <button type="submit">신고 접수</button>
              <button type="button" class="cancel-report">취소</button>
            </form>` : ""}
        </div>
      </div>
      <span class="post-meta">${escapeHtml(post.date)}</span>
    </article>
  `}).join("");
  document.querySelectorAll(".comment-form").forEach(form => {
    form.addEventListener("submit", event => {
      event.preventDefault();
      const input = form.elements.comment;
      const body = input.value.trim();
      if (!body) return;
      const allComments = readCommunityComments();
      const postId = form.dataset.postId;
      allComments[postId] = allComments[postId] || [];
      allComments[postId].push({ author:getVirtualNickname(), body, createdAt:Date.now() });
      localStorage.setItem("gongsi-community-comments", JSON.stringify(allComments));
      renderCommunity();
    });
  });
  document.querySelectorAll(".comment-reply-button").forEach(button => button.addEventListener("click", () => {
    if (!currentUser) {
      openAuth("login");
      return;
    }
    replyingTo = `${button.dataset.postId}:${button.dataset.parentId}`;
    renderCommunity();
  }));
  document.querySelectorAll(".comment-reply-form").forEach(form => form.addEventListener("submit", event => {
    event.preventDefault();
    const allComments = readCommunityComments();
    const postId = form.dataset.postId;
    allComments[postId] = allComments[postId] || [];
    allComments[postId].push({
      author:getVirtualNickname(),
      body:form.elements.reply.value.trim(),
      parentId:form.dataset.parentId,
      createdAt:Date.now()
    });
    localStorage.setItem("gongsi-community-comments", JSON.stringify(allComments));
    replyingTo = null;
    renderCommunity();
  }));
  document.querySelectorAll(".like-post").forEach(button => button.addEventListener("click", () => {
    const likes = readCommunityMap("gongsi-community-likes");
    const postId = button.dataset.postId;
    likes[postId] = likes[postId] || [];
    likes[postId] = likes[postId].includes(getVoterId())
      ? likes[postId].filter(id => id !== getVoterId())
      : [...likes[postId], getVoterId()];
    localStorage.setItem("gongsi-community-likes", JSON.stringify(likes));
    renderCommunity();
  }));
  document.querySelectorAll(".focus-comments").forEach(button => button.addEventListener("click", () => {
    if (!currentUser) {
      openAuth("login");
      return;
    }
    button.closest(".community-post")?.querySelector(".comment-form input")?.focus();
  }));
  document.querySelectorAll(".report-post").forEach(button => button.addEventListener("click", () => {
    reportingPost = button.dataset.postId;
    renderCommunity();
  }));
  document.querySelectorAll(".cancel-report").forEach(button => button.addEventListener("click", () => {
    reportingPost = null;
    renderCommunity();
  }));
  document.querySelectorAll(".report-reason-form").forEach(form => form.addEventListener("submit", event => {
    event.preventDefault();
    const reports = readStoredArray("gongsi-community-reports");
    reports.push({ postId:form.dataset.postId, reason:form.elements.reason.value, reportedAt:Date.now() });
    localStorage.setItem("gongsi-community-reports", JSON.stringify(reports));
    reportingPost = null;
    renderCommunity();
    const notice = document.createElement("div");
    notice.className = "report-confirmation";
    notice.textContent = "신고 내용이 이 브라우저에 기록되었습니다.";
    document.querySelector("#communityFeed").prepend(notice);
  }));
  document.querySelectorAll(".block-author").forEach(button => button.addEventListener("click", () => {
    const blocked = readStoredArray("gongsi-blocked-authors");
    const author = button.dataset.author;
    if (blocked.includes(author)) return;
    if (!window.confirm(`${author}의 게시글을 이 브라우저에서 숨길까요?`)) return;
    localStorage.setItem("gongsi-blocked-authors", JSON.stringify([...blocked, author]));
    renderCommunity();
  }));
  document.querySelectorAll(".comment-login").forEach(button =>
    button.addEventListener("click", () => openAuth("login"))
  );
}

function renderPastQuestions() {
  const exam = document.querySelector("#pastExamFilter").value;
  const subject = document.querySelector("#pastSubjectFilter").value;
  const search = document.querySelector("#pastQuestionSearch").value.trim().toLocaleLowerCase();
  const questions = samplePastQuestions.filter(item =>
    (exam === "전체" || item.exam === exam) &&
    (subject === "전체" || item.subject === subject) &&
    (!search || `${item.question} ${item.subject} ${item.exam} ${item.choices.join(" ")}`.toLocaleLowerCase().includes(search))
  );
  const list = document.querySelector("#pastQuestionsList");
  if (!questions.length) {
    list.innerHTML = '<div class="empty-state">조건에 맞는 문항이 없습니다.</div>';
    return;
  }
  list.innerHTML = questions.map(item => {
    const revealed = revealedPastAnswers.has(item.id);
    const selected = selectedPastAnswers.get(item.id);
    const expanded = expandedPastExplanations.has(item.id);
    return `
      <article class="past-question-card">
        <div class="past-question-meta">
          <div><span>${escapeHtml(item.exam)}</span><span>${escapeHtml(item.subject)}</span></div>
          <span class="free-label">무료</span>
        </div>
        <h2>${escapeHtml(item.question)}</h2>
        <ol class="past-choice-list">
          ${item.choices.map((choice, index) => {
            const isCorrect = revealed && index === item.answer;
            const isWrong = revealed && index === selected && index !== item.answer;
            return `<li><button type="button" class="past-choice ${selected === index ? "selected" : ""} ${isCorrect ? "correct" : ""} ${isWrong ? "incorrect" : ""}" data-question-id="${item.id}" data-choice="${index}" aria-pressed="${selected === index}" ${revealed ? "disabled" : ""}><span>${index + 1}</span>${escapeHtml(choice)}</button></li>`;
          }).join("")}
        </ol>
        <div class="past-answer-row">
          ${revealed
            ? `<strong class="past-answer-result ${selected === item.answer ? "is-correct" : "is-wrong"}">${selected === item.answer ? "정답입니다!" : `정답 ${item.answer + 1}번`}</strong>`
            : `<button type="button" class="past-check-answer" data-question-id="${item.id}" ${selected === undefined ? "disabled" : ""}>정답 확인</button>`}
          <span>정답 및 기본 해설 무료 제공</span>
        </div>
        ${revealed ? `<p class="past-basic-explanation"><strong>기본 해설</strong>${escapeHtml(item.explanation)}</p>` : ""}
        <div class="past-deep-explanation">
          <div><strong>심층 해설</strong><span>선택지별 분석 · 관련 개념 정리</span></div>
          <button type="button" class="past-premium-toggle" data-question-id="${item.id}">${isPremiumDemo ? (expanded ? "해설 닫기" : "심층 해설 보기") : "프리미엄 가입하고 보기"}</button>
        </div>
        ${expanded && isPremiumDemo ? `<div class="past-premium-preview"><span class="premium-label">PREMIUM 심층 해설</span><p>${escapeHtml(item.deepExplanation)}</p></div>` : ""}
      </article>
    `;
  }).join("");

  list.querySelectorAll(".past-choice").forEach(button => button.addEventListener("click", () => {
    selectedPastAnswers.set(button.dataset.questionId, Number(button.dataset.choice));
    renderPastQuestions();
  }));
  list.querySelectorAll(".past-check-answer").forEach(button => button.addEventListener("click", () => {
    revealedPastAnswers.add(button.dataset.questionId);
    renderPastQuestions();
  }));
  list.querySelectorAll(".past-premium-toggle").forEach(button => button.addEventListener("click", () => {
    const id = button.dataset.questionId;
    if (!isPremiumDemo) {
      openPremiumCheckout(id);
      return;
    }
    if (expandedPastExplanations.has(id)) expandedPastExplanations.delete(id);
    else expandedPastExplanations.add(id);
    renderPastQuestions();
  }));
  const promoButton = document.querySelector("#premiumOpenCheckout");
  promoButton.disabled = isPremiumDemo;
  promoButton.textContent = isPremiumDemo ? "프리미엄 이용 중" : "프리미엄 시작하기";
}

function updatePremiumCheckoutSummary() {
  const plan = document.querySelector('input[name="premiumPlan"]:checked').value;
  const planName = plan === "annual" ? "연간 구독" : "월간 구독";
  const price = plan === "annual" ? "170,000원" : "5,000원";
  document.querySelector("#premiumCheckoutSummary").textContent = `${planName} · ${selectedPaymentMethod}`;
  document.querySelector("#premiumCheckoutPrice").textContent = price;
}

function openPremiumCheckout(questionId = null) {
  checkoutQuestionId = questionId;
  document.querySelector("#premiumCheckoutStatus").textContent = "";
  const payButton = document.querySelector("#premiumCheckoutPay");
  payButton.disabled = false;
  payButton.textContent = "데모 결제 진행";
  updatePremiumCheckoutSummary();
  document.querySelector("#premiumCheckoutBackdrop").hidden = false;
}

function showActiveView() {
  const isCommunity = activeView === "community";
  const isStudy = activeView === "study";
  const isPastQuestions = activeView === "pastQuestions";
  const calendarHeader = document.querySelector(".calendar-header");
  const mainGrid = document.querySelector(".main-grid");
  const communityView = document.querySelector("#communityView");
  const studyView = document.querySelector("#studyView");
  const pastQuestionsView = document.querySelector("#pastQuestionsView");
  calendarHeader.hidden = isCommunity || isStudy || isPastQuestions;
  mainGrid.hidden = isCommunity || isStudy || isPastQuestions;
  communityView.hidden = !isCommunity;
  studyView.hidden = !isStudy;
  pastQuestionsView.hidden = !isPastQuestions;
  if (isCommunity) {
    renderCommunity();
    window.scrollTo({ top: 0, behavior: "auto" });
  } else if (isStudy) {
    renderStudyDashboard();
    window.scrollTo({ top: 0, behavior: "auto" });
  } else if (isPastQuestions) {
    renderPastQuestions();
    window.scrollTo({ top: 0, behavior: "auto" });
  } else {
    renderCalendar();
  }
}

["#pastExamFilter", "#pastSubjectFilter", "#pastQuestionSearch"].forEach(selector => {
  document.querySelector(selector).addEventListener(selector === "#pastQuestionSearch" ? "input" : "change", renderPastQuestions);
});

document.querySelector("#premiumOpenCheckout").addEventListener("click", () => openPremiumCheckout());
document.querySelector("#premiumCheckoutClose").addEventListener("click", () => {
  document.querySelector("#premiumCheckoutBackdrop").hidden = true;
});
document.querySelector("#premiumCheckoutBackdrop").addEventListener("click", event => {
  if (event.target.id === "premiumCheckoutBackdrop") event.currentTarget.hidden = true;
});
document.querySelectorAll('input[name="premiumPlan"]').forEach(input =>
  input.addEventListener("change", updatePremiumCheckoutSummary)
);
document.querySelectorAll(".premium-payment-method").forEach(button => button.addEventListener("click", () => {
  selectedPaymentMethod = button.dataset.paymentMethod;
  document.querySelectorAll(".premium-payment-method").forEach(item => {
    const selected = item === button;
    item.classList.toggle("selected", selected);
    item.setAttribute("aria-pressed", String(selected));
  });
  updatePremiumCheckoutSummary();
}));
document.querySelector("#premiumCheckoutPay").addEventListener("click", event => {
  const button = event.currentTarget;
  const status = document.querySelector("#premiumCheckoutStatus");
  if (isPremiumDemo) {
    document.querySelector("#premiumCheckoutBackdrop").hidden = true;
    renderPastQuestions();
    return;
  }
  isPremiumDemo = true;
  if (currentUser) {
    currentUser.premium = true;
    localStorage.setItem("gongsi-current-user", JSON.stringify(currentUser));
    const users = readJson("gongsi-users", {});
    if (users[currentUser.email]) {
      users[currentUser.email] = { ...users[currentUser.email], premium: true };
      localStorage.setItem("gongsi-users", JSON.stringify(users));
    }
    updateProfile();
  }
  if (checkoutQuestionId) expandedPastExplanations.add(checkoutQuestionId);
  renderPastQuestions();
  status.textContent = "데모 결제가 완료됐습니다. 실제 청구는 없으며, 프리미엄 해설이 이 화면에서 활성화되었습니다.";
  button.textContent = "프리미엄 해설 보기";
});

document.querySelectorAll(".community-category").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".community-category").forEach(item => item.classList.remove("active"));
    button.classList.add("active");
    communityCategory = button.dataset.category;
    renderCommunity();
  });
});
document.querySelector("#communitySearch").addEventListener("input", renderCommunity);
document.querySelector("#communitySort").addEventListener("change", renderCommunity);

document.querySelector("#communityWrite").addEventListener("click", () => {
  if (!currentUser) {
    openAuth("login");
    return;
  }
  document.querySelector("#postBackdrop").hidden = false;
});
document.querySelector("#postClose").addEventListener("click", () => document.querySelector("#postBackdrop").hidden = true);
document.querySelector("#postBackdrop").addEventListener("click", event => {
  if (event.target.id === "postBackdrop") event.currentTarget.hidden = true;
});
document.querySelector("#postForm").addEventListener("submit", event => {
  event.preventDefault();
  const form = new FormData(event.currentTarget);
  const posts = readCommunityPosts();
  posts.unshift({
    id: `post-${Date.now()}`,
    category: form.get("category"),
    title: form.get("title").trim(),
    body: form.get("body").trim(),
    author: getVirtualNickname(),
    date: "방금 전"
  });
  localStorage.setItem("gongsi-community", JSON.stringify(posts));
  event.currentTarget.reset();
  document.querySelector("#postBackdrop").hidden = true;
  renderCommunity();
});

currentUser = readJson("gongsi-current-user", null);
if (currentUser) {
  currentUser.series = normalizeSeries(currentUser.series);
  isPremiumDemo = Boolean(currentUser.premium);
  localStorage.setItem("gongsi-current-user", JSON.stringify(currentUser));
  const users = readJson("gongsi-users", {});
  if (users[currentUser.email]) {
    users[currentUser.email] = {
      ...users[currentUser.email],
      series: normalizeSeries(users[currentUser.email].series),
      premium: isPremiumDemo
    };
    localStorage.setItem("gongsi-users", JSON.stringify(users));
  }
}
updateProfile();
if (currentUser) {
  jumpToProfileSchedule();
  document.querySelector("#authBackdrop").hidden = true;
  document.querySelector("#authGateBrand").hidden = true;
  document.body.classList.remove("auth-required");
} else {
  renderAuth("login");
}

saveFavorites();
renderCalendar();
checkReminders();
window.setInterval(checkReminders, 60000);
document.addEventListener("visibilitychange", () => {
  if (!document.hidden) checkReminders();
});
