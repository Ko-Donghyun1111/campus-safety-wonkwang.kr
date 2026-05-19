const app = {
    currentScreen: 'screen-home',
    gameStep: 0,
    audioElement: new Audio(),
    subtitlesEnabled: false,
    reportScenarioType: null, // "crime" or "fire"
    expectedEmergencyNumber: "",
    scenarios: [
        {
            id: 1,
            text: "Scenario 1: You receive a call from someone claiming to be from the Gangnam Police Cyber Investigation Department.",
            audio: "Scam Example/(경찰 사칭)강남서 사이버수사과입니다_.mp3",
            subtitle: "This is the Cyber Investigation Department at Gangnam Police Station. We are calling regarding a cybercrime case...",
            isScam: true,
            choices: [
                { text: "Give them the information they ask for.", correct: false },
                { text: "Hang up and ignore the call.", correct: false },
                { text: "Hang up and report the incident to 112.", correct: true }
            ]
        },
        {
            id: 2,
            text: "Scenario 2: A 'prosecutor' calls saying your trial opens next week and they need to record the call for evidence.",
            audio: "Scam Example/(검찰사칭)다음주에 재판이 열립니다. 재판증거자료를 위해 통화를 녹취하겠습니다_.mp3",
            subtitle: "A trial is opening next week. I will record this call to use as evidence in court...",
            isScam: true,
            choices: [
                { text: "Agree to the recording and answer their questions.", correct: false },
                { text: "Hang up and do nothing.", correct: false },
                { text: "Hang up and report to 112 immediately.", correct: true }
            ]
        },
        {
            id: 3,
            text: "Scenario 3: You are told your identity was stolen and used for illegal sales on 'Joonggonara' (a used goods platform).",
            audio: "Scam Example/(검찰사칭, 침착대응)본인과 연루된 불법 명의도용사건이 검찰에 접수되어 연락드렸습니다 중고나라 몇번 게시물이에요_.mp3",
            subtitle: "An illegal identity theft case involving you has been received by the prosecutors. Which Joonggonara post is yours?",
            isScam: true,
            choices: [
                { text: "Panic and explain you didn't sell anything.", correct: false },
                { text: "Stay calm, hang up, and forget about it.", correct: false },
                { text: "Hang up and report the voice phishing attempt to 112.", correct: true }
            ]
        },
        {
            id: 4,
            text: "Scenario 4: 'OO Capital' calls to inform you of a loan approval result and asks about your bank account.",
            audio: "Scam Example/(대출빙자 및 통장매매 등)OO캐피탈입니다. 심사결과 확인되어서 연락드렸습니다._.mp3",
            subtitle: "This is OO Capital. We are calling to confirm the result of your loan application...",
            isScam: true,
            choices: [
                { text: "Provide your bank account details for the loan.", correct: false },
                { text: "Refuse and hang up without reporting.", correct: false },
                { text: "Hang up and report the suspicious call to 112.", correct: true }
            ]
        },
        {
            id: 5,
            text: "Scenario 5: A loan officer calls offering a special rate, but says the physical branch won't know about them if you visit.",
            audio: "Scam Example/(대출빙자형) 영업점에선 절 모를수도있어요_.mp3",
            subtitle: "We can process the loan, but the branch employees might not know me since I work in a special department...",
            isScam: true,
            choices: [
                { text: "Trust them and proceed with the special offer.", correct: false },
                { text: "Hang up and ignore the scam.", correct: false },
                { text: "Hang up and report the scam attempt to 112.", correct: true }
            ]
        },
        {
            id: 6,
            text: "Scenario 6: 'KB Savings Bank' asks you to add them on KakaoTalk to process your loan application.",
            audio: "Scam Example/(대출빙자형)KB저축은행인데요 카카오톡친구추천부탁드립니다_.mp3",
            subtitle: "This is KB Savings Bank. Please add us on KakaoTalk so we can proceed with your loan document submission.",
            isScam: true,
            choices: [
                { text: "Add them on KakaoTalk as requested.", correct: false },
                { text: "Refuse and hang up without further action.", correct: false },
                { text: "Refuse, hang up, and report to 112.", correct: true }
            ]
        },
        {
            id: 7,
            text: "Scenario 7: Someone claiming to be from a government agency calls regarding an urgent financial matter.",
            audio: "Scam Example/NR6525_마스킹 완료_정부기관 사칭_.mp3",
            subtitle: "Hello, this is [Government Agency]. We found suspicious activity regarding your national registry number...",
            isScam: true,
            choices: [
                { text: "Transfer money to the 'safe account' they provide.", correct: false },
                { text: "Hang up immediately and ignore it.", correct: false },
                { text: "Hang up immediately and report to 112.", correct: true }
            ]
        },
        {
            id: 8,
            text: "Scenario 8: A female investigator calls claiming your accounts are frozen due to a criminal investigation.",
            audio: "Scam Example/NR6606_마스킹 완료_정부기관 사칭형 여자 수사관_.mp3",
            subtitle: "This is investigator [Name]. Your accounts are tied to a criminal syndicate and have been frozen.",
            isScam: true,
            choices: [
                { text: "Follow her instructions to unfreeze your accounts.", correct: false },
                { text: "Hang up and do not report it.", correct: false },
                { text: "Hang up and report the impersonation to 112.", correct: true }
            ]
        },
        {
            id: 9,
            text: "Scenario 9: A 'prosecutor' calls about banking issues. You calmly respond that you are a former bank manager and tell them to investigate in person.",
            audio: "Scam Example/검찰사칭, 침착대응(OO은행 과장출신입니다. 와서수사하세요)_.mp3",
            subtitle: "This is the Prosecutor's Office... (You: I used to be a manager at OO Bank. Come and investigate in person!)",
            isScam: true,
            choices: [
                { text: "Get scared and apologize.", correct: false },
                { text: "Respond firmly, hang up, and ignore.", correct: false },
                { text: "Respond firmly, hang up, and report to 112.", correct: true }
            ]
        },
        {
            id: 10,
            text: "Scenario 10: An automated voice message says your phone service will be cut off unless you press 1 to speak to an agent.",
            audio: "Scam Example/NR6525_마스킹 완료_정부기관 사칭_.mp3",
            subtitle: "This is your telecom provider. Your service will be terminated in 2 hours. Press 1 to speak to an agent.",
            isScam: true,
            choices: [
                { text: "Press 1 and follow the instructions.", correct: false },
                { text: "Hang up. Assume it's a mistake.", correct: false },
                { text: "Hang up and report the suspicious call to 112.", correct: true }
            ]
        }
    ],
    shuffledScenarios: [],
    dialedNumber: "",

    init() {
        // Setup theme button
        document.getElementById('theme-settings-btn').addEventListener('click', () => {
            this.navigate('screen-settings');
        });

        // Load saved theme
        const savedColor = localStorage.getItem('primary-color');
        if (savedColor) {
            this.setPrimaryColor(savedColor);
            document.getElementById('primary-color').value = savedColor;
        }
    },

    navigateToReportPractice(isFromFailure = false) {
        if (isFromFailure) {
            this.reportScenarioType = "crime";
            this.expectedEmergencyNumber = "112";
            document.getElementById('report-scenario-text').innerText = "Report the voice phishing attempt.";
            document.getElementById('reporting-game-scenario-text').innerText = "Scenario: You just received a voice phishing call.";
        } else {
            // Randomly assign fire or crime
            if (Math.random() > 0.5) {
                this.reportScenarioType = "fire";
                this.expectedEmergencyNumber = "119";
                document.getElementById('report-scenario-text').innerText = "You witness a fire in your dormitory.";
                document.getElementById('reporting-game-scenario-text').innerText = "Scenario: You see a fire in your dormitory.";
            } else {
                this.reportScenarioType = "crime";
                this.expectedEmergencyNumber = "112";
                document.getElementById('report-scenario-text').innerText = "You witness someone trying to steal a bicycle.";
                document.getElementById('reporting-game-scenario-text').innerText = "Scenario: You witness a bicycle theft.";
            }
        }
        this.navigate('screen-report');
    },

    navigate(screenId) {
        // Stop audio if playing
        this.audioElement.pause();

        // Reset overlays
        document.getElementById('game-over-overlay')?.classList.remove('show');
        
        // Hide current
        document.getElementById(this.currentScreen).classList.remove('active');
        // Show new
        document.getElementById(screenId).classList.add('active');
        this.currentScreen = screenId;

        // Reset dialpad
        if (screenId === 'screen-report') {
            this.dialedNumber = "";
            document.getElementById('phone-display').innerText = "";
            document.getElementById('call-interface').style.display = "none";
            document.getElementById('reporting-game').style.display = "none";
        }

        // Special init for screens
        if (screenId === 'screen-game') {
            this.initGame();
        }
    },

    setPrimaryColor(color) {
        document.documentElement.style.setProperty('--md-sys-color-primary', color);
    },

    saveSettings() {
        const color = document.getElementById('primary-color').value;
        this.setPrimaryColor(color);
        localStorage.setItem('primary-color', color);
        this.navigate('screen-home');
    },

    // Game Logic Placeholder
    initGame() {
        document.getElementById('game-over-overlay').classList.remove('show');
        this.gameStep = 0;
        // Shuffle scenarios
        this.shuffledScenarios = [...this.scenarios].sort(() => Math.random() - 0.5);
        this.renderGameStep();
    },

    renderGameStep() {
        if (this.gameStep >= this.shuffledScenarios.length) {
            this.navigate('screen-success');
            return;
        }

        const container = document.getElementById('game-container');
        const currentScenario = this.shuffledScenarios[this.gameStep];
        
        // Shuffle choices so the correct answer isn't always in the same position
        const shuffledChoices = [...currentScenario.choices].sort(() => Math.random() - 0.5);
        
        let choicesHtml = shuffledChoices.map((c, index) => 
            `<button class="choice-btn" onclick="app.handleChoice(${c.correct}, this)">${c.text}</button>`
        ).join('');

        container.innerHTML = `
            <div class="scenario-box">
                <p><strong>${currentScenario.text}</strong></p>
            </div>
            <div class="audio-controls">
                <button class="icon-btn" style="background: var(--md-sys-color-primary); color: white;" onclick="app.playAudio('${currentScenario.audio}')">
                    <span class="material-icons">play_arrow</span>
                </button>
                <span>Listen to the call</span>
                <button class="btn-text" style="margin-left: auto;" onclick="app.toggleSubtitles()">
                    <span class="material-icons">${this.subtitlesEnabled ? 'subtitles' : 'subtitles_off'}</span>
                </button>
            </div>
            <div id="subtitle-box" class="subtitle-box" style="display: ${this.subtitlesEnabled ? 'block' : 'none'};">
                ${currentScenario.subtitle}
            </div>
            <div class="choices">
                ${choicesHtml}
            </div>
        `;
    },

    toggleSubtitles() {
        this.subtitlesEnabled = !this.subtitlesEnabled;
        const box = document.getElementById('subtitle-box');
        if (box) {
            box.style.display = this.subtitlesEnabled ? 'block' : 'none';
        }
        // Update icon
        this.renderGameStep(true); // Re-render to update icon, passing true to avoid advancing step
    },

    playAudio(src) {
        if (this.audioElement.src && !this.audioElement.paused) {
            this.audioElement.pause();
            this.audioElement.currentTime = 0;
            return;
        }
        this.audioElement.src = src;
        this.audioElement.play().catch(e => {
            console.error("Audio play failed:", e);
            alert("Error playing audio. Please interact with the document first.");
        });
    },

    handleChoice(isCorrect, btnElement) {
        const card = document.querySelector('#screen-game .card');
        if (isCorrect) {
            card.classList.add('correct-flash');
            setTimeout(() => {
                card.classList.remove('correct-flash');
                this.gameStep++;
                this.renderGameStep();
            }, 1000);
        } else {
            card.classList.add('shake');
            setTimeout(() => {
                card.classList.remove('shake');
                document.getElementById('game-over-overlay').classList.add('show');
            }, 500);
        }
    },

    dialNumber(num) {
        if (this.dialedNumber.length < 15) {
            this.dialedNumber += num;
            document.getElementById('phone-display').innerText = this.dialedNumber;
        }
    },

    simulateReport() {
        if (this.dialedNumber === this.expectedEmergencyNumber) {
            document.getElementById('call-interface').style.display = "block";
        } else {
            alert(`Incorrect number. You dialed ${this.dialedNumber}. The correct number for this emergency is ${this.expectedEmergencyNumber}.`);
            this.dialedNumber = "";
            document.getElementById('phone-display').innerText = "";
        }
    },

    requestEnglish() {
        document.getElementById('call-interface').style.display = "none";
        document.getElementById('reporting-game').style.display = "block";
    },

    handleReportChoice(isAppropriate) {
        if (isAppropriate) {
            alert("Excellent! Always provide your specific location and details first so help can arrive quickly.");
            this.navigate('screen-home');
        } else {
            alert("Incorrect. Yelling 'Help' without a location makes it hard for emergency services to find you. Always state your location first.");
            // Reset to try again
            document.getElementById('reporting-game').style.display = "none";
            this.dialedNumber = "";
            document.getElementById('phone-display').innerText = "";
        }
    }
};

// Initialize app when DOM is ready
document.addEventListener('DOMContentLoaded', () => app.init());
