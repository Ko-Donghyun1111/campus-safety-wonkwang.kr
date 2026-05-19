const app = {
    currentScreen: 'screen-home',
    gameStep: 0,
    score: 0,
    startTime: 0,
    audioElement: new Audio(),
    subtitlesEnabled: false,
    reportScenarioType: null,
    expectedEmergencyNumber: "",
    shuffledScenarios: [],
    dialedNumber: "",

    // Data Schema v2.0
    scenarios: [
        {
            id: 1,
            category: "기관사칭 (Impersonating Authorities)",
            difficulty: "초급 (Beginner)",
            voiceText: "This is the Cyber Investigation Department at Gangnam Police Station. We are calling regarding a cybercrime case...",
            audio: "Scam Example/(경찰 사칭)강남서 사이버수사과입니다_.mp3",
            options: [
                { text: "Give them the information they ask for." },
                { text: "Hang up and ignore the call." },
                { text: "Hang up and report the incident to 112." }
            ],
            correctIndex: 2,
            explanation: "Police and investigators never ask for personal information or money transfers over the phone. You must immediately report the impersonation to 112."
        },
        {
            id: 2,
            category: "기관사칭 (Impersonating Prosecutors)",
            difficulty: "중급 (Intermediate)",
            voiceText: "A trial is opening next week. I will record this call to use as evidence in court...",
            audio: "Scam Example/(검찰사칭)다음주에 재판이 열립니다. 재판증거자료를 위해 통화를 녹취하겠습니다_.mp3",
            options: [
                { text: "Agree to the recording and answer their questions." },
                { text: "Hang up and do nothing." },
                { text: "Hang up and report to 112 immediately." }
            ],
            correctIndex: 2,
            explanation: "Prosecutors send official mail for investigations, they do not conduct legal proceedings via unexpected phone calls. Always report to 112."
        },
        {
            id: 3,
            category: "명의도용 사칭 (Identity Theft Scam)",
            difficulty: "고급 (Advanced)",
            voiceText: "An illegal identity theft case involving you has been received by the prosecutors. Which Joonggonara post is yours?",
            audio: "Scam Example/(검찰사칭, 침착대응)본인과 연루된 불법 명의도용사건이 검찰에 접수되어 연락드렸습니다 중고나라 몇번 게시물이에요_.mp3",
            options: [
                { text: "Panic and explain you didn't sell anything." },
                { text: "Stay calm, hang up, and forget about it." },
                { text: "Hang up and report the voice phishing attempt to 112." }
            ],
            correctIndex: 2,
            explanation: "Scammers use specific platforms (like Joonggonara) to induce panic. Stay calm, hang up, and report to 112."
        },
        {
            id: 4,
            category: "대출빙자 (Loan Fraud)",
            difficulty: "중급 (Intermediate)",
            voiceText: "This is OO Capital. We are calling to confirm the result of your loan application...",
            audio: "Scam Example/(대출빙자 및 통장매매 등)OO캐피탈입니다. 심사결과 확인되어서 연락드렸습니다._.mp3",
            options: [
                { text: "Provide your bank account details for the loan." },
                { text: "Refuse and hang up without reporting." },
                { text: "Hang up and report the suspicious call to 112." }
            ],
            correctIndex: 2,
            explanation: "Financial institutions never ask you to send money to process a loan or ask for your account password. Selling or sharing your bank account is a crime."
        },
        {
            id: 5,
            category: "대출빙자 (Loan Fraud)",
            difficulty: "중급 (Intermediate)",
            voiceText: "We can process the loan, but the branch employees might not know me since I work in a special department...",
            audio: "Scam Example/(대출빙자형) 영업점에선 절 모를수도있어요_.mp3",
            options: [
                { text: "Trust them and proceed with the special offer." },
                { text: "Hang up and ignore the scam." },
                { text: "Hang up and report the scam attempt to 112." }
            ],
            correctIndex: 2,
            explanation: "If an employee claims they cannot be verified at a physical branch, it is a 100% scam. Report it to 112."
        },
        {
            id: 6,
            category: "메신저피싱 (Messenger Phishing)",
            difficulty: "초급 (Beginner)",
            voiceText: "This is KB Savings Bank. Please add us on KakaoTalk so we can proceed with your loan document submission.",
            audio: "Scam Example/(대출빙자형)KB저축은행인데요 카카오톡친구추천부탁드립니다_.mp3",
            options: [
                { text: "Add them on KakaoTalk as requested." },
                { text: "Refuse and hang up without further action." },
                { text: "Refuse, hang up, and report to 112." }
            ],
            correctIndex: 2,
            explanation: "Legitimate banks use official apps, not personal messengers like KakaoTalk for official document submission."
        },
        {
            id: 7,
            category: "기관사칭 (Government Agency Impersonation)",
            difficulty: "초급 (Beginner)",
            voiceText: "Hello, this is [Government Agency]. We found suspicious activity regarding your national registry number...",
            audio: "Scam Example/NR6525_마스킹 완료_정부기관 사칭_.mp3",
            options: [
                { text: "Transfer money to the 'safe account' they provide." },
                { text: "Hang up immediately and ignore it." },
                { text: "Hang up immediately and report to 112." }
            ],
            correctIndex: 2,
            explanation: "There is no such thing as a 'safe account' managed by the government. Never transfer money."
        },
        {
            id: 8,
            category: "기관사칭 (Government Agency Impersonation)",
            difficulty: "중급 (Intermediate)",
            voiceText: "This is investigator [Name]. Your accounts are tied to a criminal syndicate and have been frozen.",
            audio: "Scam Example/NR6606_마스킹 완료_정부기관 사칭형 여자 수사관_.mp3",
            options: [
                { text: "Follow her instructions to unfreeze your accounts." },
                { text: "Hang up and do not report it." },
                { text: "Hang up and report the impersonation to 112." }
            ],
            correctIndex: 2,
            explanation: "Government investigators never ask for money transfers to unfreeze accounts. Report immediately."
        },
        {
            id: 9,
            category: "대응 연습 (Practice Response)",
            difficulty: "고급 (Advanced)",
            voiceText: "This is the Prosecutor's Office... (You: I used to be a manager at OO Bank. Come and investigate in person!)",
            audio: "Scam Example/검찰사칭, 침착대응(OO은행 과장출신입니다. 와서수사하세요)_.mp3",
            options: [
                { text: "Get scared and apologize." },
                { text: "Respond firmly, hang up, and ignore." },
                { text: "Respond firmly, hang up, and report to 112." }
            ],
            correctIndex: 2,
            explanation: "Responding firmly is good, but you must still report the phone number to 112 to prevent them from targeting others."
        },
        {
            id: 10,
            category: "기타 사기 (Misc Phishing)",
            difficulty: "초급 (Beginner)",
            voiceText: "This is your telecom provider. Your service will be terminated in 2 hours. Press 1 to speak to an agent.",
            audio: "Scam Example/NR6525_마스킹 완료_정부기관 사칭_.mp3",
            options: [
                { text: "Press 1 and follow the instructions." },
                { text: "Hang up. Assume it's a mistake." },
                { text: "Hang up and report the suspicious call to 112." }
            ],
            correctIndex: 2,
            explanation: "Automated voice messages urging immediate action are a common phishing tactic. Do not press any buttons and report it."
        }
    ],

    init() {
        // Load High Score
        const highScore = localStorage.getItem('v2_highScore') || 0;
        document.getElementById('high-score-display').innerText = highScore;

        // Visualizer Sync with Audio
        this.audioElement.addEventListener('playing', () => {
            const vis = document.getElementById('audio-visualizer');
            if(vis) vis.classList.add('active');
        });
        this.audioElement.addEventListener('pause', () => {
            const vis = document.getElementById('audio-visualizer');
            if(vis) vis.classList.remove('active');
        });
        this.audioElement.addEventListener('ended', () => {
            const vis = document.getElementById('audio-visualizer');
            if(vis) vis.classList.remove('active');
        });
    },

    navigate(screenId) {
        this.audioElement.pause();
        
        // Hide overlays
        const gameOverOverlay = document.getElementById('game-over-overlay');
        const explanationOverlay = document.getElementById('explanation-overlay');
        if(gameOverOverlay) gameOverOverlay.classList.remove('show');
        if(explanationOverlay) explanationOverlay.classList.remove('show');
        
        // Hide active screen
        document.querySelector('.screen.active').classList.remove('active');
        // Show new screen
        document.getElementById(screenId).classList.add('active');
        this.currentScreen = screenId;

        if (screenId === 'screen-report') {
            this.dialedNumber = "";
            document.getElementById('phone-display').innerText = "";
            document.getElementById('call-interface').style.display = "none";
            document.getElementById('reporting-game').style.display = "none";
        }

        if (screenId === 'screen-game') {
            this.initGame();
        } else if (screenId === 'screen-home') {
            // Reload high score on returning home
            document.getElementById('high-score-display').innerText = localStorage.getItem('v2_highScore') || 0;
        }
    },

    initGame() {
        this.gameStep = 0;
        this.score = 0;
        document.getElementById('score-display').innerText = `Score: 0`;
        // Randomize 10 scenarios
        this.shuffledScenarios = [...this.scenarios].sort(() => Math.random() - 0.5);
        this.renderGameStep();
    },

    renderGameStep() {
        if (this.gameStep >= this.shuffledScenarios.length) {
            this.triggerVictory();
            return;
        }

        // Update Progress UI
        document.getElementById('stage-display').innerText = `Stage ${this.gameStep + 1}/10`;
        const progressPercent = ((this.gameStep) / this.shuffledScenarios.length) * 100;
        document.getElementById('progress-fill').style.width = `${progressPercent}%`;

        const container = document.getElementById('game-container');
        const currentScenario = this.shuffledScenarios[this.gameStep];
        
        // Shuffle options but track correct index
        let optionsWithIndex = currentScenario.options.map((opt, index) => ({ text: opt.text, isCorrect: index === currentScenario.correctIndex }));
        optionsWithIndex.sort(() => Math.random() - 0.5);

        let choicesHtml = optionsWithIndex.map((opt) => 
            `<button class="choice-btn" onclick="app.handleChoice(${opt.isCorrect}, this)">${opt.text}</button>`
        ).join('');

        container.innerHTML = `
            <div class="scenario-box">
                <p style="font-size: 12px; color: var(--md-sys-color-primary); font-weight: bold; margin-bottom: 4px;">[${currentScenario.difficulty}] ${currentScenario.category}</p>
                <p><strong>Listen to the scenario and choose the appropriate action.</strong></p>
            </div>
            
            <div class="audio-controls">
                <button class="icon-btn" style="background: var(--md-sys-color-primary); color: white;" onclick="app.playAudio('${currentScenario.audio}')">
                    <span class="material-icons">play_arrow</span>
                </button>
                <span style="font-size: 14px; font-weight: 500;">Play Audio</span>
                <div id="audio-visualizer" class="visualizer">
                    <div class="bar"></div><div class="bar"></div><div class="bar"></div><div class="bar"></div><div class="bar"></div>
                </div>
                <button class="btn-text" style="margin-left: auto; padding: 4px 8px; font-size: 13px;" onclick="app.toggleSubtitles()">
                    <span class="material-icons" style="font-size: 18px; vertical-align: middle;">${this.subtitlesEnabled ? 'subtitles' : 'subtitles_off'}</span>
                    ${this.subtitlesEnabled ? 'Hide' : 'CC'}
                </button>
            </div>
            
            <div id="subtitle-box" class="subtitle-box" style="display: ${this.subtitlesEnabled ? 'block' : 'none'};">
                ${currentScenario.voiceText}
            </div>
            
            <div class="choices">
                ${choicesHtml}
            </div>
        `;

        this.startTime = Date.now();
    },

    toggleSubtitles() {
        this.subtitlesEnabled = !this.subtitlesEnabled;
        const box = document.getElementById('subtitle-box');
        if (box) {
            box.style.display = this.subtitlesEnabled ? 'block' : 'none';
        }
        // Update button text
        this.renderGameStep(); // Re-render to update the button safely
    },

    playAudio(src) {
        if (this.audioElement.src && !this.audioElement.paused) {
            this.audioElement.pause();
            this.audioElement.currentTime = 0;
            return;
        }
        // Use relative path directly
        this.audioElement.src = src;
        this.audioElement.play().catch(e => {
            console.error("Audio play failed:", e);
        });
    },

    handleChoice(isCorrect, btnElement) {
        const timeTaken = (Date.now() - this.startTime) / 1000;
        const currentScenario = this.shuffledScenarios[this.gameStep];

        if (isCorrect) {
            // Score calculation: Base 100 + Time bonus (max 50)
            let timeBonus = Math.max(0, 50 - Math.floor(timeTaken * 2));
            this.score += (100 + timeBonus);
            document.getElementById('score-display').innerText = `Score: ${this.score}`;

            btnElement.classList.add('correct-flash');
            setTimeout(() => {
                this.gameStep++;
                this.renderGameStep();
            }, 800);
        } else {
            btnElement.classList.add('shake');
            document.getElementById('explanation-text').innerText = currentScenario.explanation;
            
            setTimeout(() => {
                // Show Explanation Modal first
                document.getElementById('explanation-overlay').classList.add('show');
            }, 600);
        }
    },

    closeExplanationAndFail() {
        document.getElementById('explanation-overlay').classList.remove('show');
        document.getElementById('game-over-overlay').classList.add('show');
        document.getElementById('game-over-reason').innerText = `Final Score: ${this.score}. You failed to properly identify or report the scam.`;
        this.saveHighScore();
    },

    triggerVictory() {
        document.getElementById('progress-fill').style.width = `100%`;
        this.saveHighScore();
        document.getElementById('final-score-display').innerText = this.score;
        this.navigate('screen-success');
        
        // Trigger Confetti
        if(window.startConfetti) {
            window.startConfetti();
        }
    },

    saveHighScore() {
        const currentHigh = parseInt(localStorage.getItem('v2_highScore') || 0);
        if (this.score > currentHigh) {
            localStorage.setItem('v2_highScore', this.score);
        }
    },

    resetProgress() {
        if(confirm("Are you sure you want to reset your high score?")) {
            localStorage.removeItem('v2_highScore');
            alert("Progress reset!");
            this.navigate('screen-home');
        }
    },

    // --------------------------------
    // Emergency Service Practice Flow
    // --------------------------------
    navigateToReportPractice(isFromFailure = false) {
        if (isFromFailure) {
            this.reportScenarioType = "crime";
            this.expectedEmergencyNumber = "112";
            document.getElementById('report-scenario-text').innerText = "Report the voice phishing attempt.";
            document.getElementById('reporting-game-scenario-text').innerText = "Scenario: You just received a voice phishing call.";
        } else {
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
            alert(`Incorrect number. You dialed ${this.dialedNumber}. The correct number is ${this.expectedEmergencyNumber}.`);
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
            // Reset
            document.getElementById('reporting-game').style.display = "none";
            this.dialedNumber = "";
            document.getElementById('phone-display').innerText = "";
        }
    }
};

document.addEventListener('DOMContentLoaded', () => app.init());
