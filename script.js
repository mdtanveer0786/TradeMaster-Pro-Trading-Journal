// script.js - Bug-Free Version

class TradingJournal {
    constructor() {
        this.trades = [];
        this.journalEntries = [];
        this.psychologyScores = {
            discipline: 85,
            emotional: 75,
            plan: 90
        };
        this.settings = {
            defaultLotSize: 1,
            currency: 'USD',
            dateFormat: 'MM/DD/YYYY',
            theme: 'dark',
            chartStyle: 'line'
        };
        this.currentFilter = 'all';
        this.searchTerm = '';
        this.editingId = null;
        this.charts = {};
        this.confirmCallback = null;

        this.init();
    }

    init() {
        this.loadFromStorage();
        this.cacheElements();
        this.setupEventListeners();
        this.refreshDashboard();
        this.setupCharts();
        this.renderJournalEntries();
        this.updateSettingsUI();
        this.applyTheme();
        this.showSection('dashboard');
    }

    cacheElements() {
        // Sidebar elements
        this.sidebar = document.getElementById('sidebar');
        this.menuToggle = document.getElementById('menuToggle');
        this.sidebarClose = document.getElementById('sidebarClose');
        this.overlay = document.getElementById('overlay');
        this.navItems = document.querySelectorAll('.nav-item');

        // Mobile elements
        this.mobileAddBtn = document.getElementById('mobileAddBtn');

        // Sections
        this.sections = {
            dashboard: document.getElementById('dashboardSection'),
            trades: document.getElementById('tradesSection'),
            analytics: document.getElementById('analyticsSection'),
            journal: document.getElementById('journalSection'),
            settings: document.getElementById('settingsSection')
        };

        // Stats elements
        this.totalTrades = document.getElementById('totalTrades');
        this.winRate = document.getElementById('winRate');
        this.netPL = document.getElementById('netPL');
        this.profitFactor = document.getElementById('profitFactor');
        this.expectancy = document.getElementById('expectancy');
        this.maxDrawdown = document.getElementById('maxDrawdown');

        // Metric elements
        this.avgR = document.getElementById('avgR');
        this.bestStrategy = document.getElementById('bestStrategy');
        this.riskScore = document.getElementById('riskScore');
        this.sharpeRatio = document.getElementById('sharpeRatio');

        // Analytics elements
        this.analyticsTotalTrades = document.getElementById('analyticsTotalTrades');
        this.analyticsWins = document.getElementById('analyticsWins');
        this.analyticsLosses = document.getElementById('analyticsLosses');
        this.analyticsWinRate = document.getElementById('analyticsWinRate');
        this.analyticsTotalProfit = document.getElementById('analyticsTotalProfit');
        this.analyticsTotalLoss = document.getElementById('analyticsTotalLoss');
        this.analyticsNetPL = document.getElementById('analyticsNetPL');
        this.analyticsProfitFactor = document.getElementById('analyticsProfitFactor');
        this.analyticsAvgRisk = document.getElementById('analyticsAvgRisk');
        this.analyticsMaxDD = document.getElementById('analyticsMaxDD');
        this.analyticsSharpe = document.getElementById('analyticsSharpe');
        this.analyticsExpectancy = document.getElementById('analyticsExpectancy');
        this.analyticsAvgR = document.getElementById('analyticsAvgR');
        this.analyticsRiskScore = document.getElementById('analyticsRiskScore');

        // Psychology elements
        this.psychologyContent = document.getElementById('psychologyContent');
        this.editPsychologyBtn = document.getElementById('editPsychologyBtn');
        this.currentYear = document.getElementById('currentYear');
        this.monthlyPL = document.getElementById('monthlyPL');
        this.winLossStats = document.getElementById('winLossStats');

        // Recent trades
        this.recentTradesList = document.getElementById('recentTradesList');

        // Filter elements
        this.filterBtns = document.querySelectorAll('.filter-btn');
        this.searchTrades = document.getElementById('searchTrades');

        // Trade elements
        this.tradesList = document.getElementById('tradesList');
        this.tradesEmptyState = document.getElementById('tradesEmptyState');
        this.addTradeBtn = document.getElementById('addTradeBtn');

        // Journal elements
        this.journalEntriesList = document.getElementById('journalEntriesList');
        this.addJournalEntry = document.getElementById('addJournalEntry');
        this.strategyPerformance = document.getElementById('strategyPerformance');
        this.monthlyBreakdown = document.getElementById('monthlyBreakdown');
        this.lessonsList = document.getElementById('lessonsList');

        // Psychology modal elements
        this.disciplineScore = document.getElementById('disciplineScore');
        this.emotionalScore = document.getElementById('emotionalScore');
        this.planScore = document.getElementById('planScore');
        this.disciplineValue = document.getElementById('disciplineValue');
        this.emotionalValue = document.getElementById('emotionalValue');
        this.planValue = document.getElementById('planValue');
        this.savePsychologyBtn = document.getElementById('savePsychologyBtn');

        // Progress bars
        this.disciplineProgress = document.getElementById('disciplineProgress');
        this.emotionalProgress = document.getElementById('emotionalProgress');
        this.planProgress = document.getElementById('planProgress');
        this.disciplinePercentage = document.getElementById('disciplinePercentage');
        this.emotionalPercentage = document.getElementById('emotionalPercentage');
        this.planPercentage = document.getElementById('planPercentage');

        // Settings elements
        this.defaultLotSize = document.getElementById('defaultLotSize');
        this.currency = document.getElementById('currency');
        this.dateFormat = document.getElementById('dateFormat');
        this.theme = document.getElementById('theme');
        this.chartStyle = document.getElementById('chartStyle');
        this.backupDataBtn = document.getElementById('backupDataBtn');
        this.restoreFile = document.getElementById('restoreFile');
        this.resetDataBtn = document.getElementById('resetDataBtn');

        // Modals
        this.tradeModal = document.getElementById('tradeModal');
        this.journalModal = document.getElementById('journalModal');
        this.psychologyModal = document.getElementById('psychologyModal');
        this.confirmModal = document.getElementById('confirmModal');

        // Modal close buttons
        this.closeTradeModal = document.getElementById('closeTradeModal');
        this.cancelTradeBtn = document.getElementById('cancelTradeBtn');
        this.closeJournalModal = document.getElementById('closeJournalModal');
        this.cancelJournalBtn = document.getElementById('cancelJournalBtn');
        this.closePsychologyModal = document.getElementById('closePsychologyModal');

        // Modal titles
        this.modalTitle = document.getElementById('modalTitle');

        // Trade form
        this.tradeForm = document.getElementById('tradeForm');
        this.tradeId = document.getElementById('tradeId');
        this.tradeDate = document.getElementById('tradeDate');
        this.tradePair = document.getElementById('tradePair');
        this.tradeType = document.getElementById('tradeType');
        this.tradeLotSize = document.getElementById('tradeLotSize');
        this.tradeEntry = document.getElementById('tradeEntry');
        this.tradeExit = document.getElementById('tradeExit');
        this.tradeStopLoss = document.getElementById('tradeStopLoss');
        this.tradeTakeProfit = document.getElementById('tradeTakeProfit');
        this.tradeStrategy = document.getElementById('tradeStrategy');
        this.tradeRiskPercent = document.getElementById('tradeRiskPercent');
        this.tradeNotes = document.getElementById('tradeNotes');
        this.tradeScreenshot = document.getElementById('tradeScreenshot');
        this.formError = document.getElementById('formError');

        // Journal form
        this.journalForm = document.getElementById('journalForm');
        this.journalTitle = document.getElementById('journalTitle');
        this.journalEntry = document.getElementById('journalEntry');
        this.journalCategory = document.getElementById('journalCategory');

        // Confirm modal
        this.confirmMessage = document.getElementById('confirmMessage');
        this.confirmYes = document.getElementById('confirmYes');
        this.confirmNo = document.getElementById('confirmNo');

        // Action buttons
        this.exportBtn = document.getElementById('exportBtn');
        this.importFile = document.getElementById('importFile');
        this.clearAllBtn = document.getElementById('clearAllBtn');

        // Chart elements
        this.equityTimeframe = document.getElementById('equityTimeframe');

        // Toast
        this.toast = document.getElementById('toast');
        this.toastMessage = document.getElementById('toastMessage');

        // Update psychology button
        this.updatePsychologyBtn = document.getElementById('updatePsychologyBtn');
    }

    setupEventListeners() {
        // Mobile menu
        if (this.menuToggle) {
            this.menuToggle.addEventListener('click', () => this.toggleSidebar());
        }
        if (this.sidebarClose) {
            this.sidebarClose.addEventListener('click', () => this.closeSidebar());
        }
        if (this.overlay) {
            this.overlay.addEventListener('click', () => this.closeSidebar());
        }

        // Navigation
        this.navItems.forEach(item => {
            item.addEventListener('click', (e) => {
                e.preventDefault();
                const section = item.dataset.section;
                this.showSection(section);
                this.closeSidebar();
            });
        });

        // Add trade buttons
        if (this.addTradeBtn) {
            this.addTradeBtn.addEventListener('click', () => this.openTradeModal());
        }
        if (this.mobileAddBtn) {
            this.mobileAddBtn.addEventListener('click', () => this.openTradeModal());
        }

        // Form submissions
        if (this.tradeForm) {
            this.tradeForm.addEventListener('submit', (e) => this.handleTradeSubmit(e));
        }
        if (this.journalForm) {
            this.journalForm.addEventListener('submit', (e) => this.handleJournalSubmit(e));
        }

        // Modal close buttons
        if (this.closeTradeModal) {
            this.closeTradeModal.addEventListener('click', () => this.closeModal(this.tradeModal));
        }
        if (this.cancelTradeBtn) {
            this.cancelTradeBtn.addEventListener('click', () => this.closeModal(this.tradeModal));
        }
        if (this.closeJournalModal) {
            this.closeJournalModal.addEventListener('click', () => this.closeModal(this.journalModal));
        }
        if (this.cancelJournalBtn) {
            this.cancelJournalBtn.addEventListener('click', () => this.closeModal(this.journalModal));
        }
        if (this.closePsychologyModal) {
            this.closePsychologyModal.addEventListener('click', () => this.closeModal(this.psychologyModal));
        }

        // Psychology
        if (this.editPsychologyBtn) {
            this.editPsychologyBtn.addEventListener('click', () => this.openPsychologyModal());
        }
        if (this.updatePsychologyBtn) {
            this.updatePsychologyBtn.addEventListener('click', () => this.openPsychologyModal());
        }
        if (this.savePsychologyBtn) {
            this.savePsychologyBtn.addEventListener('click', () => this.savePsychologyScores());
        }

        // Psychology sliders
        if (this.disciplineScore) {
            this.disciplineScore.addEventListener('input', (e) => {
                if (this.disciplineValue) {
                    this.disciplineValue.textContent = e.target.value + '%';
                }
            });
        }
        if (this.emotionalScore) {
            this.emotionalScore.addEventListener('input', (e) => {
                if (this.emotionalValue) {
                    this.emotionalValue.textContent = e.target.value + '%';
                }
            });
        }
        if (this.planScore) {
            this.planScore.addEventListener('input', (e) => {
                if (this.planValue) {
                    this.planValue.textContent = e.target.value + '%';
                }
            });
        }

        // Add journal entry
        if (this.addJournalEntry) {
            this.addJournalEntry.addEventListener('click', () => this.openJournalModal());
        }

        // Filter buttons
        this.filterBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                this.filterBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                this.currentFilter = btn.dataset.filter;
                this.renderTradesList();
            });
        });

        // Search
        if (this.searchTrades) {
            this.searchTrades.addEventListener('input', (e) => {
                this.searchTerm = e.target.value.toLowerCase();
                this.renderTradesList();
            });
        }

        // Export/Import
        if (this.exportBtn) {
            this.exportBtn.addEventListener('click', () => this.exportData());
        }
        if (this.importFile) {
            this.importFile.addEventListener('change', (e) => this.importData(e));
        }
        if (this.clearAllBtn) {
            this.clearAllBtn.addEventListener('click', () => this.confirmAction('Are you sure you want to clear all trades?', () => this.clearAllData()));
        }

        // Chart timeframe
        if (this.equityTimeframe) {
            this.equityTimeframe.addEventListener('change', () => this.updateEquityChart());
        }

        // Settings
        if (this.defaultLotSize) {
            this.defaultLotSize.addEventListener('change', () => this.updateSettings());
        }
        if (this.currency) {
            this.currency.addEventListener('change', () => this.updateSettings());
        }
        if (this.dateFormat) {
            this.dateFormat.addEventListener('change', () => this.updateSettings());
        }
        if (this.theme) {
            this.theme.addEventListener('change', () => this.updateSettings());
        }
        if (this.chartStyle) {
            this.chartStyle.addEventListener('change', () => this.updateSettings());
        }
        if (this.backupDataBtn) {
            this.backupDataBtn.addEventListener('click', () => this.backupData());
        }
        if (this.restoreFile) {
            this.restoreFile.addEventListener('change', (e) => this.restoreData(e));
        }
        if (this.resetDataBtn) {
            this.resetDataBtn.addEventListener('click', () => this.confirmAction('Are you sure you want to reset all data? This cannot be undone.', () => this.resetAllData()));
        }

        // Confirm modal
        if (this.confirmYes) {
            this.confirmYes.addEventListener('click', () => {
                if (this.confirmCallback) {
                    this.confirmCallback();
                    this.closeModal(this.confirmModal);
                }
            });
        }
        if (this.confirmNo) {
            this.confirmNo.addEventListener('click', () => this.closeModal(this.confirmModal));
        }

        // Close modals on overlay click
        window.addEventListener('click', (e) => {
            if (e.target === this.tradeModal) this.closeModal(this.tradeModal);
            if (e.target === this.journalModal) this.closeModal(this.journalModal);
            if (e.target === this.psychologyModal) this.closeModal(this.psychologyModal);
            if (e.target === this.confirmModal) this.closeModal(this.confirmModal);
        });
    }

    toggleSidebar() {
        if (this.sidebar) {
            this.sidebar.classList.toggle('active');
        }
        if (this.overlay) {
            this.overlay.classList.toggle('active');
        }
    }

    closeSidebar() {
        if (this.sidebar) {
            this.sidebar.classList.remove('active');
        }
        if (this.overlay) {
            this.overlay.classList.remove('active');
        }
    }

    showSection(sectionId) {
        // Update navigation
        this.navItems.forEach(item => {
            if (item.dataset.section === sectionId) {
                item.classList.add('active');
            } else {
                item.classList.remove('active');
            }
        });

        // Show section
        Object.values(this.sections).forEach(section => {
            if (section) {
                section.classList.remove('active');
            }
        });

        if (this.sections[sectionId]) {
            this.sections[sectionId].classList.add('active');
        }

        // Refresh section data
        if (sectionId === 'trades') {
            this.renderTradesList();
        } else if (sectionId === 'analytics') {
            this.updateAnalytics();
            this.updateStrategyPerformance();
            this.updateMonthlyBreakdown();
        }
    }

    // Modal functions
    openModal(modal) {
        if (modal) {
            modal.style.display = 'flex';
        }
    }

    closeModal(modal) {
        if (modal) {
            modal.style.display = 'none';
        }
    }

    openTradeModal(trade = null) {
        if (trade) {
            this.editingId = trade.id;
            if (this.modalTitle) this.modalTitle.textContent = 'Edit Trade';
            if (this.tradeId) this.tradeId.value = trade.id;
            if (this.tradeDate) this.tradeDate.value = trade.date;
            if (this.tradePair) this.tradePair.value = trade.pair;
            if (this.tradeType) this.tradeType.value = trade.type;
            if (this.tradeLotSize) this.tradeLotSize.value = trade.lotSize || this.settings.defaultLotSize;
            if (this.tradeEntry) this.tradeEntry.value = trade.entry;
            if (this.tradeExit) this.tradeExit.value = trade.exit;
            if (this.tradeStopLoss) this.tradeStopLoss.value = trade.stopLoss || '';
            if (this.tradeTakeProfit) this.tradeTakeProfit.value = trade.takeProfit || '';
            if (this.tradeStrategy) this.tradeStrategy.value = trade.strategy || '';
            if (this.tradeRiskPercent) this.tradeRiskPercent.value = trade.riskPercent || '';
            if (this.tradeNotes) this.tradeNotes.value = trade.notes || '';
        } else {
            this.editingId = null;
            if (this.modalTitle) this.modalTitle.textContent = 'Add New Trade';
            if (this.tradeForm) this.tradeForm.reset();
            if (this.tradeId) this.tradeId.value = '';
            if (this.tradeLotSize) this.tradeLotSize.value = this.settings.defaultLotSize;

            // Set default date to today
            if (this.tradeDate) {
                const today = new Date().toISOString().split('T')[0];
                this.tradeDate.value = today;
            }
        }

        if (this.formError) {
            this.formError.classList.remove('show');
        }
        this.openModal(this.tradeModal);
    }

    openJournalModal() {
        if (this.journalForm) {
            this.journalForm.reset();
        }
        this.openModal(this.journalModal);
    }

    openPsychologyModal() {
        if (this.disciplineScore) this.disciplineScore.value = this.psychologyScores.discipline;
        if (this.emotionalScore) this.emotionalScore.value = this.psychologyScores.emotional;
        if (this.planScore) this.planScore.value = this.psychologyScores.plan;
        if (this.disciplineValue) this.disciplineValue.textContent = this.psychologyScores.discipline + '%';
        if (this.emotionalValue) this.emotionalValue.textContent = this.psychologyScores.emotional + '%';
        if (this.planValue) this.planValue.textContent = this.psychologyScores.plan + '%';
        this.openModal(this.psychologyModal);
    }

    confirmAction(message, callback) {
        if (this.confirmMessage) {
            this.confirmMessage.textContent = message;
        }
        this.confirmCallback = callback;
        this.openModal(this.confirmModal);
    }

    // Trade calculations
    calculatePL(trade) {
        const entry = parseFloat(trade.entry) || 0;
        const exit = parseFloat(trade.exit) || 0;
        const lot = parseFloat(trade.lotSize) || 1;

        let pl = (exit - entry) * lot;
        if (trade.type === 'Sell') pl = -pl;
        return pl;
    }

    calculateRR(trade) {
        const entry = parseFloat(trade.entry) || 0;
        const sl = parseFloat(trade.stopLoss);
        const tp = parseFloat(trade.takeProfit);

        if (!sl || !tp || entry === 0) return 0;

        const risk = Math.abs(entry - sl);
        const reward = Math.abs(tp - entry);
        return risk > 0 ? reward / risk : 0;
    }

    calculateProfitFactor() {
        const grossProfit = this.trades
            .filter(t => this.calculatePL(t) > 0)
            .reduce((sum, t) => sum + this.calculatePL(t), 0);

        const grossLoss = Math.abs(this.trades
            .filter(t => this.calculatePL(t) < 0)
            .reduce((sum, t) => sum + this.calculatePL(t), 0));

        return grossLoss > 0 ? grossProfit / grossLoss : grossProfit > 0 ? Infinity : 0;
    }

    calculateMaxDrawdown() {
        if (this.trades.length === 0) return 0;

        let balance = 0;
        let maxBalance = 0;
        let maxDrawdown = 0;

        const sortedTrades = [...this.trades].sort((a, b) => new Date(a.date) - new Date(b.date));

        sortedTrades.forEach(trade => {
            balance += this.calculatePL(trade);
            if (balance > maxBalance) maxBalance = balance;
            const drawdown = maxBalance - balance;
            if (drawdown > maxDrawdown) maxDrawdown = drawdown;
        });

        return maxDrawdown;
    }

    calculateSharpeRatio() {
        if (this.trades.length < 2) return 0;

        const returns = this.trades.map(t => this.calculatePL(t));
        const avgReturn = returns.reduce((a, b) => a + b, 0) / returns.length;
        const variance = returns.reduce((a, b) => a + Math.pow(b - avgReturn, 2), 0) / returns.length;
        const stdDev = Math.sqrt(variance);

        return stdDev > 0 ? (avgReturn / stdDev) * Math.sqrt(252) : 0;
    }

    calculateWinRate() {
        if (this.trades.length === 0) return 0;
        const wins = this.trades.filter(t => this.calculatePL(t) > 0).length;
        return (wins / this.trades.length) * 100;
    }

    calculateExpectancy() {
        if (this.trades.length === 0) return 0;
        return this.trades.reduce((sum, t) => sum + this.calculatePL(t), 0) / this.trades.length;
    }

    calculateAvgRR() {
        if (this.trades.length === 0) return 0;
        return this.trades.reduce((sum, t) => sum + this.calculateRR(t), 0) / this.trades.length;
    }

    calculateRiskScore() {
        if (this.trades.length === 0) return 0;

        const avgRisk = this.trades.reduce((sum, t) => sum + (parseFloat(t.riskPercent) || 0), 0) / this.trades.length;
        const maxDD = this.calculateMaxDrawdown();
        const winRate = this.calculateWinRate();

        // Risk score formula (0-100) - lower is better
        let score = (avgRisk * 3) + (maxDD / 100) + (100 - winRate) / 2;
        return Math.min(100, Math.max(0, Math.round(score)));
    }

    findBestStrategy() {
        const strategyPerformance = {};

        this.trades.forEach(trade => {
            if (trade.strategy && trade.strategy.trim()) {
                const strat = trade.strategy.trim();
                const pl = this.calculatePL(trade);
                strategyPerformance[strat] = (strategyPerformance[strat] || 0) + pl;
            }
        });

        let bestStrat = '—';
        let bestValue = -Infinity;

        for (const [strat, value] of Object.entries(strategyPerformance)) {
            if (value > bestValue) {
                bestValue = value;
                bestStrat = strat;
            }
        }

        return bestStrat;
    }

    calculateCurrentStreak() {
        const sorted = [...this.trades].sort((a, b) => new Date(b.date) - new Date(a.date));
        let streak = 0;

        for (const trade of sorted) {
            if (this.calculatePL(trade) > 0) {
                streak++;
            } else {
                break;
            }
        }

        return streak;
    }

    // Dashboard refresh
    refreshDashboard() {
        const total = this.trades.length;
        const wins = this.trades.filter(t => this.calculatePL(t) > 0).length;
        const netPL = this.trades.reduce((sum, t) => sum + this.calculatePL(t), 0);
        const winRate = this.calculateWinRate();
        const profitFactor = this.calculateProfitFactor();
        const expectancy = this.calculateExpectancy();
        const maxDrawdown = this.calculateMaxDrawdown();
        const avgRR = this.calculateAvgRR();
        const bestStrategy = this.findBestStrategy();
        const riskScore = this.calculateRiskScore();
        const sharpeRatio = this.calculateSharpeRatio();
        const streak = this.calculateCurrentStreak();

        // Update stats
        if (this.totalTrades) this.totalTrades.textContent = total;
        if (this.winRate) this.winRate.textContent = winRate.toFixed(1) + '%';
        if (this.netPL) this.netPL.textContent = this.formatCurrency(netPL);
        if (this.profitFactor) this.profitFactor.textContent = profitFactor === Infinity ? '∞' : profitFactor.toFixed(2);
        if (this.expectancy) this.expectancy.textContent = this.formatCurrency(expectancy);
        if (this.maxDrawdown) this.maxDrawdown.textContent = this.formatCurrency(maxDrawdown);

        // Update metrics
        if (this.avgR) this.avgR.textContent = avgRR.toFixed(2);
        if (this.bestStrategy) this.bestStrategy.textContent = bestStrategy;
        if (this.riskScore) this.riskScore.textContent = riskScore + '%';
        if (this.sharpeRatio) this.sharpeRatio.textContent = sharpeRatio.toFixed(2);

        // Update win/loss stats
        if (this.winLossStats) {
            this.winLossStats.innerHTML = `
        <span><i class="fas fa-circle" style="color: #10b981;"></i> Wins: ${wins}</span>
        <span><i class="fas fa-circle" style="color: #ef4444;"></i> Losses: ${total - wins}</span>
      `;
        }

        // Update psychology display
        this.updatePsychologyDisplay(streak);

        // Update charts
        this.updateCharts();

        // Update recent trades
        this.renderRecentTrades();

        // Update monthly P&L
        this.updateMonthlyPL();
    }

    updatePsychologyDisplay(streak) {
        if (this.psychologyContent) {
            this.psychologyContent.innerHTML = `
        <p class="psychology-text">"Stay disciplined and follow your trading plan."</p>
        <div class="psychology-stats">
          <span><i class="fas fa-check-circle" style="color: #10b981;"></i> Discipline: ${this.psychologyScores.discipline}%</span>
          <span><i class="fas fa-chart-line" style="color: #3b82f6;"></i> Current Streak: ${streak} ${streak === 1 ? 'win' : 'wins'}</span>
        </div>
      `;
        }

        // Update progress bars
        if (this.disciplineProgress) this.disciplineProgress.style.width = this.psychologyScores.discipline + '%';
        if (this.emotionalProgress) this.emotionalProgress.style.width = this.psychologyScores.emotional + '%';
        if (this.planProgress) this.planProgress.style.width = this.psychologyScores.plan + '%';
        if (this.disciplinePercentage) this.disciplinePercentage.textContent = this.psychologyScores.discipline + '%';
        if (this.emotionalPercentage) this.emotionalPercentage.textContent = this.psychologyScores.emotional + '%';
        if (this.planPercentage) this.planPercentage.textContent = this.psychologyScores.plan + '%';
    }

    updateMonthlyPL() {
        const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
        const currentDate = new Date();
        if (this.currentYear) {
            this.currentYear.textContent = currentDate.getFullYear();
        }

        const monthlyData = {};

        this.trades.forEach(trade => {
            if (trade.date) {
                const date = new Date(trade.date);
                const monthKey = `${date.getFullYear()}-${date.getMonth()}`;
                const monthName = months[date.getMonth()];
                const pl = this.calculatePL(trade);

                if (!monthlyData[monthKey]) {
                    monthlyData[monthKey] = { name: monthName, profit: 0 };
                }
                monthlyData[monthKey].profit += pl;
            }
        });

        const last6Months = [];
        for (let i = 5; i >= 0; i--) {
            const date = new Date();
            date.setMonth(date.getMonth() - i);
            const monthKey = `${date.getFullYear()}-${date.getMonth()}`;
            const monthName = months[date.getMonth()];

            last6Months.push({
                name: monthName,
                profit: monthlyData[monthKey]?.profit || 0
            });
        }

        if (this.monthlyPL) {
            this.monthlyPL.innerHTML = last6Months.map(m => `
        <div class="month-item">
          <span class="month-name">${m.name}</span>
          <span class="month-value ${m.profit >= 0 ? 'positive' : 'negative'}">
            ${this.formatCurrency(Math.abs(m.profit))}
          </span>
        </div>
      `).join('');
        }
    }

    renderRecentTrades() {
        const recent = [...this.trades]
            .sort((a, b) => new Date(b.date) - new Date(a.date))
            .slice(0, 5);

        if (!this.recentTradesList) return;

        if (recent.length === 0) {
            this.recentTradesList.innerHTML = '<p class="text-secondary">No recent trades</p>';
            return;
        }

        this.recentTradesList.innerHTML = recent.map(trade => {
            const pl = this.calculatePL(trade);
            const plClass = pl > 0 ? 'win' : pl < 0 ? 'loss' : '';

            return `
        <div class="trade-item ${plClass}" style="min-width: 0; grid-template-columns: 1fr 1fr 1fr 1fr;">
          <span class="trade-pair">${trade.pair}</span>
          <span class="trade-date">${this.formatDate(trade.date)}</span>
          <span class="trade-pl ${plClass}">${this.formatCurrency(pl)}</span>
          <div class="trade-actions">
            <button class="edit-btn" onclick="journal.editTrade('${trade.id}')">
              <i class="fas fa-edit"></i>
            </button>
          </div>
        </div>
      `;
        }).join('');
    }

    // Charts
    setupCharts() {
        this.setupEquityChart();
        this.setupWinLossChart();
    }

    setupEquityChart() {
        const canvas = document.getElementById('equityChart');
        if (!canvas) return;

        const ctx = canvas.getContext('2d');

        this.charts.equity = new Chart(ctx, {
            type: this.settings.chartStyle === 'bar' ? 'bar' : 'line',
            data: {
                labels: [],
                datasets: [{
                    label: 'Equity ($)',
                    data: [],
                    borderColor: '#3b82f6',
                    backgroundColor: 'rgba(59, 130, 246, 0.1)',
                    tension: 0.3,
                    fill: this.settings.chartStyle === 'line',
                    pointBackgroundColor: '#3b82f6',
                    pointBorderColor: '#fff',
                    pointBorderWidth: 2,
                    pointRadius: 4,
                    pointHoverRadius: 6
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: { display: false },
                    tooltip: {
                        mode: 'index',
                        intersect: false,
                        callbacks: {
                            label: (ctx) => ' $' + ctx.raw.toFixed(2)
                        }
                    }
                },
                scales: {
                    y: {
                        grid: { color: 'rgba(255, 255, 255, 0.05)' },
                        ticks: {
                            callback: value => '$' + value
                        }
                    },
                    x: {
                        grid: { display: false }
                    }
                }
            }
        });

        this.updateEquityChart();
    }

    setupWinLossChart() {
        const canvas = document.getElementById('winLossChart');
        if (!canvas) return;

        const ctx = canvas.getContext('2d');

        this.charts.winLoss = new Chart(ctx, {
            type: 'doughnut',
            data: {
                labels: ['Wins', 'Losses'],
                datasets: [{
                    data: [0, 0],
                    backgroundColor: ['#10b981', '#ef4444'],
                    borderWidth: 0,
                    hoverOffset: 4
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                cutout: '70%',
                plugins: {
                    legend: { display: false },
                    tooltip: {
                        callbacks: {
                            label: (ctx) => ctx.raw + ' trades'
                        }
                    }
                }
            }
        });

        this.updateWinLossChart();
    }

    updateEquityChart() {
        if (!this.charts.equity) return;

        const timeframe = this.equityTimeframe?.value || 'all';
        let filteredTrades = [...this.trades];

        if (timeframe === 'month') {
            const oneMonthAgo = new Date();
            oneMonthAgo.setMonth(oneMonthAgo.getMonth() - 1);
            filteredTrades = filteredTrades.filter(t => new Date(t.date) >= oneMonthAgo);
        } else if (timeframe === 'week') {
            const oneWeekAgo = new Date();
            oneWeekAgo.setDate(oneWeekAgo.getDate() - 7);
            filteredTrades = filteredTrades.filter(t => new Date(t.date) >= oneWeekAgo);
        }

        const sorted = filteredTrades.sort((a, b) => new Date(a.date) - new Date(b.date));
        let balance = 0;
        const equityData = sorted.map(t => {
            balance += this.calculatePL(t);
            return balance;
        });

        const labels = sorted.map((_, i) => `#${i + 1}`);

        this.charts.equity.data.labels = labels;
        this.charts.equity.data.datasets[0].data = equityData;
        this.charts.equity.update();
    }

    updateWinLossChart() {
        if (!this.charts.winLoss) return;

        const wins = this.trades.filter(t => this.calculatePL(t) > 0).length;
        const losses = this.trades.filter(t => this.calculatePL(t) < 0).length;

        this.charts.winLoss.data.datasets[0].data = [wins, losses];
        this.charts.winLoss.update();
    }

    updateCharts() {
        this.updateEquityChart();
        this.updateWinLossChart();
    }

    // Trade rendering
    renderTradesList() {
        let filtered = [...this.trades];

        // Apply filter
        if (this.currentFilter === 'win') {
            filtered = filtered.filter(t => this.calculatePL(t) > 0);
        } else if (this.currentFilter === 'loss') {
            filtered = filtered.filter(t => this.calculatePL(t) < 0);
        }

        // Apply search
        if (this.searchTerm) {
            filtered = filtered.filter(t =>
                t.pair?.toLowerCase().includes(this.searchTerm)
            );
        }

        // Sort by date (newest first)
        filtered.sort((a, b) => new Date(b.date) - new Date(a.date));

        if (!this.tradesList || !this.tradesEmptyState) return;

        if (filtered.length === 0) {
            this.tradesList.innerHTML = '';
            this.tradesEmptyState.style.display = 'block';
            return;
        }

        this.tradesEmptyState.style.display = 'none';

        this.tradesList.innerHTML = filtered.map(trade => {
            const pl = this.calculatePL(trade);
            const rr = this.calculateRR(trade).toFixed(2);
            const plClass = pl > 0 ? 'win' : pl < 0 ? 'loss' : '';
            const typeClass = trade.type === 'Buy' ? 'win' : 'loss';

            return `
        <div class="trade-item ${plClass}">
          <span class="trade-pair">${trade.pair}</span>
          <span class="trade-date">${this.formatDate(trade.date)}</span>
          <span class="trade-type ${typeClass}">${trade.type}</span>
          <span class="trade-pl ${plClass}">${this.formatCurrency(pl)}</span>
          <span class="trade-rr">${rr}</span>
          <span class="trade-strategy">${trade.strategy || '—'}</span>
          <div class="trade-actions">
            <button class="edit-btn" onclick="journal.editTrade('${trade.id}')">
              <i class="fas fa-edit"></i>
            </button>
            <button class="delete-btn" onclick="journal.deleteTrade('${trade.id}')">
              <i class="fas fa-trash-alt"></i>
            </button>
          </div>
        </div>
      `;
        }).join('');
    }

    // Analytics
    updateAnalytics() {
        const total = this.trades.length;
        const wins = this.trades.filter(t => this.calculatePL(t) > 0).length;
        const losses = this.trades.filter(t => this.calculatePL(t) < 0).length;
        const totalProfit = this.trades.filter(t => this.calculatePL(t) > 0).reduce((sum, t) => sum + this.calculatePL(t), 0);
        const totalLoss = Math.abs(this.trades.filter(t => this.calculatePL(t) < 0).reduce((sum, t) => sum + this.calculatePL(t), 0));
        const netPL = totalProfit - totalLoss;
        const winRate = this.calculateWinRate();
        const profitFactor = this.calculateProfitFactor();
        const avgRisk = this.trades.reduce((sum, t) => sum + (parseFloat(t.riskPercent) || 0), 0) / (total || 1);
        const maxDD = this.calculateMaxDrawdown();
        const sharpe = this.calculateSharpeRatio();
        const expectancy = this.calculateExpectancy();
        const avgRR = this.calculateAvgRR();
        const riskScore = this.calculateRiskScore();

        if (this.analyticsTotalTrades) this.analyticsTotalTrades.textContent = total;
        if (this.analyticsWins) this.analyticsWins.textContent = wins;
        if (this.analyticsLosses) this.analyticsLosses.textContent = losses;
        if (this.analyticsWinRate) this.analyticsWinRate.textContent = winRate.toFixed(1) + '%';
        if (this.analyticsTotalProfit) this.analyticsTotalProfit.textContent = this.formatCurrency(totalProfit);
        if (this.analyticsTotalLoss) this.analyticsTotalLoss.textContent = this.formatCurrency(totalLoss);
        if (this.analyticsNetPL) this.analyticsNetPL.textContent = this.formatCurrency(netPL);
        if (this.analyticsProfitFactor) this.analyticsProfitFactor.textContent = profitFactor === Infinity ? '∞' : profitFactor.toFixed(2);
        if (this.analyticsAvgRisk) this.analyticsAvgRisk.textContent = avgRisk.toFixed(1) + '%';
        if (this.analyticsMaxDD) this.analyticsMaxDD.textContent = this.formatCurrency(maxDD);
        if (this.analyticsSharpe) this.analyticsSharpe.textContent = sharpe.toFixed(2);
        if (this.analyticsExpectancy) this.analyticsExpectancy.textContent = this.formatCurrency(expectancy);
        if (this.analyticsAvgR) this.analyticsAvgR.textContent = avgRR.toFixed(2);
        if (this.analyticsRiskScore) this.analyticsRiskScore.textContent = riskScore + '%';
    }

    updateStrategyPerformance() {
        const strategyStats = {};

        this.trades.forEach(trade => {
            if (trade.strategy && trade.strategy.trim()) {
                const strat = trade.strategy.trim();
                const pl = this.calculatePL(trade);

                if (!strategyStats[strat]) {
                    strategyStats[strat] = {
                        trades: 0,
                        wins: 0,
                        profit: 0
                    };
                }

                strategyStats[strat].trades++;
                if (pl > 0) strategyStats[strat].wins++;
                strategyStats[strat].profit += pl;
            }
        });

        const sortedStrategies = Object.entries(strategyStats)
            .sort((a, b) => b[1].profit - a[1].profit);

        if (!this.strategyPerformance) return;

        if (sortedStrategies.length === 0) {
            this.strategyPerformance.innerHTML = '<p class="text-secondary">No strategy data available</p>';
            return;
        }

        this.strategyPerformance.innerHTML = sortedStrategies.map(([name, stats]) => {
            const winRate = (stats.wins / stats.trades * 100).toFixed(1);
            const profitClass = stats.profit >= 0 ? 'positive' : 'negative';

            return `
        <div class="strategy-item">
          <span class="strategy-name">${name}</span>
          <div class="strategy-stats">
            <span>Trades: ${stats.trades}</span>
            <span>Win Rate: ${winRate}%</span>
            <span class="strategy-pl ${profitClass}">${this.formatCurrency(stats.profit)}</span>
          </div>
        </div>
      `;
        }).join('');
    }

    updateMonthlyBreakdown() {
        const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
        const monthlyData = {};

        this.trades.forEach(trade => {
            if (trade.date) {
                const date = new Date(trade.date);
                const monthKey = `${date.getFullYear()} ${months[date.getMonth()]}`;
                const pl = this.calculatePL(trade);

                if (!monthlyData[monthKey]) {
                    monthlyData[monthKey] = {
                        month: monthKey,
                        profit: 0,
                        count: 0
                    };
                }
                monthlyData[monthKey].profit += pl;
                monthlyData[monthKey].count++;
            }
        });

        const sortedMonths = Object.values(monthlyData)
            .sort((a, b) => {
                const [aYear, aMonth] = a.month.split(' ');
                const [bYear, bMonth] = b.month.split(' ');
                return new Date(aYear, months.indexOf(aMonth)) - new Date(bYear, months.indexOf(bMonth));
            })
            .slice(-6);

        if (!this.monthlyBreakdown) return;

        if (sortedMonths.length === 0) {
            this.monthlyBreakdown.innerHTML = '<p class="text-secondary">No monthly data available</p>';
            return;
        }

        this.monthlyBreakdown.innerHTML = sortedMonths.map(m => `
      <div class="breakdown-item">
        <div class="breakdown-month">${m.month}</div>
        <div class="breakdown-value ${m.profit >= 0 ? 'positive' : 'negative'}">
          ${this.formatCurrency(m.profit)}
        </div>
        <div class="breakdown-count">${m.count} trades</div>
      </div>
    `).join('');
    }

    // Journal
    renderJournalEntries() {
        const entries = [...this.journalEntries].sort((a, b) => new Date(b.date) - new Date(a.date));

        if (!this.journalEntriesList) return;

        if (entries.length === 0) {
            this.journalEntriesList.innerHTML = '<p class="text-secondary">No journal entries yet</p>';
        } else {
            this.journalEntriesList.innerHTML = entries.map(entry => `
        <div class="journal-entry">
          <div class="entry-header">
            <span class="entry-title">${entry.title}</span>
            <span class="entry-date">${this.formatDate(entry.date)}</span>
          </div>
          <span class="entry-category">${entry.category}</span>
          <div class="entry-content">${entry.content}</div>
        </div>
      `).join('');
        }

        // Update lessons
        const lessons = entries.filter(e => e.category === 'lesson');

        if (!this.lessonsList) return;

        if (lessons.length === 0) {
            this.lessonsList.innerHTML = '<p class="text-secondary">No lessons learned yet</p>';
        } else {
            this.lessonsList.innerHTML = lessons.map(lesson => `
        <div class="lesson-item">
          <h4>${lesson.title}</h4>
          <p>${lesson.content}</p>
        </div>
      `).join('');
        }
    }

    // Trade CRUD
    handleTradeSubmit(e) {
        e.preventDefault();

        // Validate required fields
        if (!this.tradeDate.value || !this.tradePair.value || !this.tradeEntry.value || !this.tradeExit.value) {
            if (this.formError) {
                this.formError.textContent = 'Please fill all required fields';
                this.formError.classList.add('show');
            }
            return;
        }

        const formData = {
            date: this.tradeDate.value,
            pair: this.tradePair.value.toUpperCase(),
            type: this.tradeType.value,
            lotSize: this.tradeLotSize.value || this.settings.defaultLotSize,
            entry: this.tradeEntry.value,
            exit: this.tradeExit.value,
            stopLoss: this.tradeStopLoss.value || '',
            takeProfit: this.tradeTakeProfit.value || '',
            strategy: this.tradeStrategy.value || '',
            riskPercent: this.tradeRiskPercent.value || '',
            notes: this.tradeNotes.value || ''
        };

        if (this.editingId) {
            this.updateTrade(this.editingId, formData);
        } else {
            this.addTrade(formData);
        }
    }

    addTrade(formData) {
        const newTrade = {
            ...formData,
            id: Date.now().toString(),
            screenshot: this.tradeScreenshot?.files[0]?.name || ''
        };

        this.trades.push(newTrade);
        this.saveToStorage();
        this.refreshDashboard();
        this.closeModal(this.tradeModal);
        this.showToast('Trade added successfully');
    }

    updateTrade(id, formData) {
        const index = this.trades.findIndex(t => t.id === id);
        if (index !== -1) {
            this.trades[index] = {
                ...formData,
                id: id,
                screenshot: this.tradeScreenshot?.files[0]?.name || this.trades[index].screenshot
            };
        }

        this.saveToStorage();
        this.refreshDashboard();
        this.closeModal(this.tradeModal);
        this.showToast('Trade updated successfully');
    }

    editTrade(id) {
        const trade = this.trades.find(t => t.id === id);
        if (trade) {
            this.openTradeModal(trade);
        }
    }

    deleteTrade(id) {
        this.confirmAction('Are you sure you want to delete this trade?', () => {
            this.trades = this.trades.filter(t => t.id !== id);
            this.saveToStorage();
            this.refreshDashboard();
            this.renderTradesList();
            this.showToast('Trade deleted', 'info');
        });
    }

    handleJournalSubmit(e) {
        e.preventDefault();

        const newEntry = {
            id: Date.now().toString(),
            title: this.journalTitle.value,
            content: this.journalEntry.value,
            category: this.journalCategory.value,
            date: new Date().toISOString()
        };

        this.journalEntries.push(newEntry);
        this.saveToStorage();
        this.renderJournalEntries();
        this.closeModal(this.journalModal);
        this.showToast('Journal entry added');
    }

    savePsychologyScores() {
        this.psychologyScores = {
            discipline: parseInt(this.disciplineScore.value),
            emotional: parseInt(this.emotionalScore.value),
            plan: parseInt(this.planScore.value)
        };

        this.updatePsychologyDisplay(this.calculateCurrentStreak());
        this.saveToStorage();
        this.closeModal(this.psychologyModal);
        this.showToast('Psychology scores updated');
    }

    // Settings
    updateSettings() {
        this.settings = {
            defaultLotSize: parseFloat(this.defaultLotSize.value) || 1,
            currency: this.currency.value,
            dateFormat: this.dateFormat.value,
            theme: this.theme.value,
            chartStyle: this.chartStyle.value
        };

        this.applyTheme();
        this.saveToStorage();
        this.showToast('Settings updated');
    }

    applyTheme() {
        if (this.settings.theme === 'light') {
            document.body.classList.add('light-theme');
        } else {
            document.body.classList.remove('light-theme');
        }
    }

    updateSettingsUI() {
        if (this.defaultLotSize) this.defaultLotSize.value = this.settings.defaultLotSize;
        if (this.currency) this.currency.value = this.settings.currency;
        if (this.dateFormat) this.dateFormat.value = this.settings.dateFormat;
        if (this.theme) this.theme.value = this.settings.theme;
        if (this.chartStyle) this.chartStyle.value = this.settings.chartStyle;
    }

    // Data management
    exportData() {
        const data = {
            trades: this.trades,
            journalEntries: this.journalEntries,
            psychologyScores: this.psychologyScores,
            settings: this.settings
        };

        const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `trading_journal_backup_${new Date().toISOString().split('T')[0]}.json`;
        a.click();
        URL.revokeObjectURL(url);

        this.showToast('Data exported successfully');
    }

    importData(e) {
        const file = e.target.files[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = (event) => {
            try {
                const data = JSON.parse(event.target.result);

                if (data.trades) this.trades = data.trades;
                if (data.journalEntries) this.journalEntries = data.journalEntries;
                if (data.psychologyScores) this.psychologyScores = data.psychologyScores;
                if (data.settings) this.settings = data.settings;

                this.saveToStorage();
                this.refreshDashboard();
                this.renderJournalEntries();
                this.updateSettingsUI();
                this.applyTheme();
                this.showToast('Data imported successfully');
            } catch (error) {
                this.showToast('Invalid backup file', 'error');
            }
        };

        reader.readAsText(file);
        e.target.value = '';
    }

    backupData() {
        this.exportData();
    }

    restoreData(e) {
        this.importData(e);
    }

    resetAllData() {
        this.trades = [];
        this.journalEntries = [];
        this.psychologyScores = {
            discipline: 85,
            emotional: 75,
            plan: 90
        };

        this.saveToStorage();
        this.refreshDashboard();
        this.renderJournalEntries();
        this.showToast('All data reset');
    }

    clearAllData() {
        this.trades = [];
        this.saveToStorage();
        this.refreshDashboard();
        this.renderTradesList();
        this.showToast('All trades cleared', 'info');
    }

    // Storage
    loadFromStorage() {
        try {
            const trades = localStorage.getItem('trades');
            if (trades) this.trades = JSON.parse(trades);

            const journal = localStorage.getItem('journalEntries');
            if (journal) this.journalEntries = JSON.parse(journal);

            const psychology = localStorage.getItem('psychologyScores');
            if (psychology) this.psychologyScores = JSON.parse(psychology);

            const settings = localStorage.getItem('settings');
            if (settings) this.settings = JSON.parse(settings);
        } catch (e) {
            console.error('Error loading from storage:', e);
        }
    }

    saveToStorage() {
        localStorage.setItem('trades', JSON.stringify(this.trades));
        localStorage.setItem('journalEntries', JSON.stringify(this.journalEntries));
        localStorage.setItem('psychologyScores', JSON.stringify(this.psychologyScores));
        localStorage.setItem('settings', JSON.stringify(this.settings));
    }

    // Utility functions
    formatDate(dateString) {
        if (!dateString) return '';
        const date = new Date(dateString);

        if (this.settings.dateFormat === 'MM/DD/YYYY') {
            return `${date.getMonth() + 1}/${date.getDate()}/${date.getFullYear()}`;
        } else if (this.settings.dateFormat === 'DD/MM/YYYY') {
            return `${date.getDate()}/${date.getMonth() + 1}/${date.getFullYear()}`;
        } else {
            return dateString;
        }
    }

    formatCurrency(value) {
        const symbol = this.settings.currency === 'USD' ? '$' :
            this.settings.currency === 'EUR' ? '€' : '£';
        return symbol + value.toFixed(2);
    }

    showToast(message, type = 'success') {
        if (!this.toast || !this.toastMessage) return;

        this.toastMessage.textContent = message;

        const icon = this.toast.querySelector('i');
        if (icon) {
            if (type === 'success') {
                icon.style.color = '#10b981';
                this.toast.style.borderLeftColor = '#10b981';
            } else if (type === 'error') {
                icon.style.color = '#ef4444';
                this.toast.style.borderLeftColor = '#ef4444';
            } else {
                icon.style.color = '#3b82f6';
                this.toast.style.borderLeftColor = '#3b82f6';
            }
        }

        this.toast.classList.add('show');

        setTimeout(() => {
            this.toast.classList.remove('show');
        }, 3000);
    }
}

// Initialize the application
const journal = new TradingJournal();
window.journal = journal;