const countries = [
  {
    id: "egypt",
    name: "Egypt",
    region: "Cairo, North Africa",
    timezone: "Africa/Cairo",
    marker: { top: 42, left: 56 },
    icon: "fa-landmark",
    image: "https://images.unsplash.com/photo-1539768942893-daf53e448371?auto=format&fit=crop&w=1200&q=80",
    story: "في مصر يبدأ اليوم بصلاة العيد، ثم الزيارات العائلية، وبهجة الأطفال مع العيدية ورائحة الكحك في كل بيت.",
    traditions: "صلاة العيد في الساحات، العيدية للأطفال، الزيارات العائلية، والخروج إلى النيل أو الحدائق مع ملابس جديدة وأجواء احتفالية دافئة.",
    food: "الكحك والبسكويت والغريبة من أشهر رموز العيد، ومعها الفتة في بعض البيوت كطبق احتفالي أساسي.",
    fact: "الكحك عادة متجذرة منذ قرون طويلة، وما زال حتى اليوم من أقوى رموز العيد في الذاكرة المصرية."
  },
  {
    id: "saudi",
    name: "Saudi Arabia",
    region: "Riyadh, Arabian Peninsula",
    timezone: "Asia/Riyadh",
    marker: { top: 45, left: 61 },
    icon: "fa-mosque",
    image: "https://images.unsplash.com/photo-1564769625905-50e93615e769?auto=format&fit=crop&w=1200&q=80",
    story: "الأجواء في السعودية تميل للروحانية الواضحة، مع صلاة العيد، التجمعات الأسرية، والضيافة الغنية بالقهوة والتمر.",
    traditions: "صلاة العيد مبكرًا، زيارات الأقارب، المجالس العائلية الكبيرة، وتقديم التهاني في أجواء يغلب عليها الكرم والتواصل.",
    food: "القهوة العربية، التمر، المعمول، وأطباق الأرز واللحم التي تملأ المائدة في أول أيام العيد.",
    fact: "في كثير من المدن تقام فعاليات واحتفالات عامة تجعل العيد تجربة جماعية تمتد من البيت إلى الشارع."
  },
  {
    id: "turkey",
    name: "Turkey",
    region: "Istanbul, Europe & Asia",
    timezone: "Europe/Istanbul",
    marker: { top: 34, left: 55 },
    icon: "fa-torii-gate",
    image: "https://images.unsplash.com/photo-1541432901042-2d8bd64b4a9b?auto=format&fit=crop&w=1200&q=80",
    story: "في تركيا يعرف العيد باسم Ramazan Bayrami، وتتحول الزيارة العائلية والحلويات إلى لغة محبة رئيسية.",
    traditions: "زيارة الكبار أولًا، تبادل التهاني، خروج الأطفال بملابس أنيقة، والاهتمام الشديد بصلة الرحم خلال أيام العيد.",
    food: "البقلاوة، الشوكولاتة، والحلويات التركية التقليدية جزء أساسي من ضيافة العيد.",
    fact: "يطلق البعض على العيد أيضًا اسم Sugar Feast بسبب الحضور القوي للحلويات في هذه المناسبة."
  },
  {
    id: "indonesia",
    name: "Indonesia",
    region: "Jakarta, Southeast Asia",
    timezone: "Asia/Jakarta",
    marker: { top: 58, left: 77 },
    icon: "fa-children",
    image: "https://images.unsplash.com/photo-1555400038-63f5ba517a47?auto=format&fit=crop&w=1200&q=80",
    story: "العيد في إندونيسيا مزيج من العبادة والعودة إلى الجذور، حيث يسافر كثيرون إلى مدنهم الأصلية قبل الاحتفال.",
    traditions: "موجة سفر ضخمة قبل العيد، صلاة جماعية، طلب السماح من الأهل، ولم الشمل الذي يعطي المناسبة عمقًا إنسانيًا مميزًا.",
    food: "أطباق مثل ketupat والأرز الملفوف وأصناف اللحم المتبل تشتهر بقوة في موائد العيد.",
    fact: "تقليد العودة إلى مسقط الرأس قبل العيد من أكثر المشاهد الاجتماعية ارتباطًا بالمناسبة هناك."
  },
  {
    id: "nigeria",
    name: "Nigeria",
    region: "Lagos, West Africa",
    timezone: "Africa/Lagos",
    marker: { top: 53, left: 48 },
    icon: "fa-drum",
    image: "https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?auto=format&fit=crop&w=1200&q=80",
    story: "الاحتفال في نيجيريا نابض بالألوان والموسيقى والتجمعات، مع روح اجتماعية قوية تجعل العيد حدثًا عامًا لا ينسى.",
    traditions: "الصلاة في الساحات، ارتداء الملابس التقليدية الزاهية، لقاءات العائلة، ومظاهر فرح جماعي تمتد في الأحياء.",
    food: "أرز الجولوف، أطباق اللحم، والحلويات المحلية تظهر بقوة في الضيافة العائلية.",
    fact: "تنوع الثقافات داخل نيجيريا يجعل شكل الاحتفال مختلفًا من منطقة لأخرى لكنه يحتفظ بروح واحدة."
  },
  {
    id: "uk",
    name: "United Kingdom",
    region: "London, Western Europe",
    timezone: "Europe/London",
    marker: { top: 28, left: 46 },
    icon: "fa-city",
    image: "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=1200&q=80",
    story: "في بريطانيا يجتمع المسلمون من خلفيات متعددة في مشهد يوضح كيف يوحد العيد ثقافات مختلفة داخل مدينة واحدة.",
    traditions: "صلاة العيد في المساجد والحدائق، لقاءات مجتمعية، فعاليات للأطفال، وموائد تجمع أطعمة من ثقافات متعددة.",
    food: "الأطعمة تختلف بحسب الجاليات، لذلك قد تجد حلويات عربية وجنوب آسيوية وأطباقًا إفريقية في المكان نفسه.",
    fact: "العيد هناك غالبًا يحمل طابعًا عالميًا مصغرًا، حيث تتجاور عادات عشرات الجنسيات في احتفال واحد."
  }
];

const openingScreen = document.getElementById("openingScreen");
const experienceShell = document.getElementById("experienceShell");
const enterExperience = document.getElementById("enterExperience");
const countryMarkers = document.getElementById("countryMarkers");
const countryExperience = document.getElementById("countryExperience");
const countryBackdrop = document.getElementById("countryBackdrop");
const backButton = document.getElementById("backButton");
const globeWrapper = document.getElementById("globeWrapper");
const feelEidButton = document.getElementById("feelEidButton");
const focusGlobe = document.getElementById("focusGlobe");
const randomCountry = document.getElementById("randomCountry");
const totalCountries = document.getElementById("totalCountries");
const visitedCount = document.getElementById("visitedCount");
const progressLabel = document.getElementById("progressLabel");
const explorationBar = document.getElementById("explorationBar");
const endingMessage = document.getElementById("endingMessage");

const fields = {
  name: document.getElementById("countryName"),
  region: document.getElementById("countryRegion"),
  story: document.getElementById("countryStory"),
  traditions: document.getElementById("countryTraditions"),
  food: document.getElementById("countryFood"),
  fact: document.getElementById("countryFact"),
  time: document.getElementById("countryTime"),
  statusBadge: document.getElementById("countryStatusBadge"),
  heroImage: document.getElementById("countryHeroImage")
};

const visited = new Set();
let activeCountryId = null;
let audioContext = null;

totalCountries.textContent = String(countries.length);

function getCountryStatus(timezone) {
  const hour = Number(new Intl.DateTimeFormat("en-US", {
    hour: "numeric",
    hour12: false,
    timeZone: timezone
  }).format(new Date()));

  if (hour >= 5 && hour < 17) {
    return { key: "celebrating", label: "Celebrating Now", color: "#59ffcc" };
  }

  if (hour >= 2 && hour < 5) {
    return { key: "soon", label: "Starting Soon", color: "#ffe08c" };
  }

  return { key: "passed", label: "Completed", color: "#cbd5e1" };
}

function getCountryTime(timezone) {
  return new Intl.DateTimeFormat("ar-EG", {
    hour: "numeric",
    minute: "2-digit",
    second: "2-digit",
    hour12: true,
    timeZone: timezone
  }).format(new Date());
}

function applyStatusBadge(country) {
  const status = getCountryStatus(country.timezone);
  fields.statusBadge.textContent = status.label;
  fields.statusBadge.style.color = status.color;
  fields.statusBadge.style.border = `1px solid ${status.color}55`;
}

function updateProgress() {
  const count = visited.size;
  const percentage = Math.round((count / countries.length) * 100);

  visitedCount.textContent = String(count);
  progressLabel.textContent = `${percentage}% explored`;
  explorationBar.style.width = `${percentage}%`;
  endingMessage.classList.toggle("visible", count === countries.length);
}

function updateMarkerStates() {
  countries.forEach((country) => {
    const status = getCountryStatus(country.timezone);
    const marker = countryMarkers.querySelector(`[data-country-id="${country.id}"]`);

    if (!marker) {
      return;
    }

    marker.classList.remove("celebrating", "soon", "passed");
    marker.classList.add(status.key);
    marker.classList.toggle("active", activeCountryId === country.id);
    marker.classList.toggle("dimmed", Boolean(activeCountryId) && activeCountryId !== country.id);
  });

  if (!activeCountryId) {
    return;
  }

  const active = countries.find((country) => country.id === activeCountryId);
  if (!active) {
    return;
  }

  fields.time.textContent = getCountryTime(active.timezone);
  applyStatusBadge(active);
}

function openCountry(countryId) {
  const country = countries.find((item) => item.id === countryId);
  if (!country) {
    return;
  }

  activeCountryId = countryId;
  visited.add(countryId);
  globeWrapper.classList.add("zoomed");

  fields.name.textContent = country.name;
  fields.region.textContent = country.region;
  fields.story.textContent = country.story;
  fields.traditions.textContent = country.traditions;
  fields.food.textContent = country.food;
  fields.fact.textContent = country.fact;
  fields.time.textContent = getCountryTime(country.timezone);

  fields.heroImage.style.backgroundImage = `linear-gradient(180deg, rgba(4, 12, 20, 0.12), rgba(4, 12, 20, 0.25)), url("${country.image}")`;
  countryBackdrop.style.backgroundImage = `linear-gradient(180deg, rgba(3, 8, 14, 0.22), rgba(3, 8, 14, 0.74)), url("${country.image}")`;

  applyStatusBadge(country);
  countryExperience.classList.add("active");
  countryExperience.setAttribute("aria-hidden", "false");

  updateMarkerStates();
  updateProgress();
}

function closeCountry() {
  activeCountryId = null;
  globeWrapper.classList.remove("zoomed");
  countryExperience.classList.remove("active");
  countryExperience.setAttribute("aria-hidden", "true");
  updateMarkerStates();
}

function renderMarkers() {
  countryMarkers.innerHTML = "";

  countries.forEach((country) => {
    const status = getCountryStatus(country.timezone);
    const button = document.createElement("button");

    button.className = `marker ${status.key}`;
    button.type = "button";
    button.style.top = `${country.marker.top}%`;
    button.style.left = `${country.marker.left}%`;
    button.setAttribute("aria-label", country.name);
    button.dataset.countryId = country.id;
    button.innerHTML = `<i class="fa-solid ${country.icon}"></i>`;
    button.addEventListener("click", () => openCountry(country.id));

    countryMarkers.appendChild(button);
  });
}

function startExperience() {
  openingScreen.classList.add("hidden");
  experienceShell.classList.add("active");
}

function scrollToGlobe() {
  document.getElementById("globeStage").scrollIntoView({
    behavior: "smooth",
    block: "center"
  });
}

function openRandomCountry() {
  const pick = countries[Math.floor(Math.random() * countries.length)];
  openCountry(pick.id);
}

function playFeelTheEid() {
  if (!audioContext) {
    audioContext = new (window.AudioContext || window.webkitAudioContext)();
  }

  if (audioContext.state === "suspended") {
    audioContext.resume();
  }

  const now = audioContext.currentTime;
  const frequencies = [261.63, 329.63, 392.0, 523.25];

  frequencies.forEach((frequency, index) => {
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();

    oscillator.type = index % 2 === 0 ? "sine" : "triangle";
    oscillator.frequency.value = frequency;

    gainNode.gain.setValueAtTime(0.0001, now + index * 0.16);
    gainNode.gain.exponentialRampToValueAtTime(0.05, now + index * 0.16 + 0.05);
    gainNode.gain.exponentialRampToValueAtTime(0.0001, now + index * 0.16 + 1.2);

    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);
    oscillator.start(now + index * 0.16);
    oscillator.stop(now + index * 0.16 + 1.25);
  });
}

function initStars() {
  const canvas = document.getElementById("starsCanvas");
  const ctx = canvas.getContext("2d");
  const stars = [];

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }

  function createStars() {
    stars.length = 0;
    const count = Math.min(180, Math.floor(window.innerWidth / 9));

    for (let i = 0; i < count; i += 1) {
      stars.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        size: Math.random() * 1.8 + 0.3,
        speed: Math.random() * 0.18 + 0.04,
        opacity: Math.random() * 0.8 + 0.2
      });
    }
  }

  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    stars.forEach((star) => {
      ctx.beginPath();
      ctx.fillStyle = `rgba(255, 245, 214, ${star.opacity})`;
      ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
      ctx.fill();

      star.y += star.speed;
      if (star.y > canvas.height) {
        star.y = -5;
        star.x = Math.random() * canvas.width;
      }
    });

    requestAnimationFrame(draw);
  }

  resize();
  createStars();
  draw();

  window.addEventListener("resize", () => {
    resize();
    createStars();
  });
}

enterExperience.addEventListener("click", startExperience);
backButton.addEventListener("click", closeCountry);
focusGlobe.addEventListener("click", scrollToGlobe);
randomCountry.addEventListener("click", openRandomCountry);
feelEidButton.addEventListener("click", playFeelTheEid);
countryBackdrop.addEventListener("click", closeCountry);

renderMarkers();
updateMarkerStates();
updateProgress();
initStars();

setInterval(updateMarkerStates, 1000);