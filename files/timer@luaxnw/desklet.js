const Desklet = imports.ui.desklet;
const St = imports.gi.St;
const Cinnamon = imports.gi.Cinnamon;
const Mainloop = imports.mainloop
var TimerModule;

class TimerDesklet extends Desklet.Desklet {
    constructor(metadata, deskletId) {
        super(metadata, deskletId);

        this.timer = new TimerModule.Timer();
        this.setHeader("Timer");

        this._timeoutId = null;
        this._label = null;

        this._hoursEntry = 0;
        this._minutesEntry = 0;
        this._secondsEntry = 0;
    }

    on_desklet_added_to_desktop() {
        this._setupLayout();

        //this._label = new St.Label({ style_class: "counter-label" });
        //this.setContent(this._label);
        //this._updateUI();
        //this._runTimer();
    }

    _makeEntry(text) {
        const entry = new St.Entry({
            text: text,
            style_class: "timer-desklet-entry",
            reactive: true,
            can_focus: true
        });

        entry.clutter_text.connect("button-press-event", () => {
            global.set_stage_input_mode(Cinnamon.StageInputMode.FOCUSED);
            global.stage.set_key_focus(entry.clutter_text);
            return false;
        });

        entry.clutter_text.connect("key-focus-out", () => {
            global.set_stage_input_mode(Cinnamon.StageInputMode.NORMAL);
        });

        return entry;
    }

    _setupLayout() {
        const box = new St.BoxLayout({
            vertical: true,
            style_class: "timer-desklet-container"
        });

        this._label = new St.Label({
            text: "00:00:00",
            style_class: "timer-desklet-display"
        });

        const buttonsBox = new St.BoxLayout({
            vertical: false,
            style_class: "timer-desklet-buttons"
        });

        const startButton = new St.Button({
            label: "Iniciar",
            style_class: "timer-desklet-button"
        });

        const stopButton = new St.Button({
            label: "Pausar",
            style_class: "timer-desklet-button"
        });

        const resetButton = new St.Button({
            label: "Resetar",
            style_class: "timer-desklet-button"
        });

        const inputsBox = new St.BoxLayout({
            vertical: false,
            style_class: "timer-desklet-inputs"
        });

        const hoursBox = new St.BoxLayout({ vertical: true });

        hoursBox.add_child(new St.Label({ text: "Horas", style_class: "timer-desklet-field-label" }));

        this._hoursEntry = this._makeEntry("0");

        hoursBox.add_child(this._hoursEntry);

        const minutesBox = new St.BoxLayout({ vertical: true });

        minutesBox.add_child(new St.Label({ text: "Minutos", style_class: "timer-desklet-field-label" }));

        this._minutesEntry = this._makeEntry("0");

        minutesBox.add_child(this._minutesEntry);

        const secondsBox = new St.BoxLayout({ vertical: true });

        secondsBox.add_child(new St.Label({ text: "Segundos", style_class: "timer-desklet-field-label" }));

        this._secondsEntry = this._makeEntry("0")

        secondsBox.add_child(this._secondsEntry);

        startButton.connect("clicked", () => {
            this._startTimer();
        });

        stopButton.connect("clicked", () => {
            this._stopTimer();
        });

        resetButton.connect("clicked", () => {
            this._resetTime();
        });

        buttonsBox.add_child(startButton);
        buttonsBox.add_child(stopButton);
        buttonsBox.add_child(resetButton);

        inputsBox.add_child(hoursBox);
        inputsBox.add_child(minutesBox);
        inputsBox.add_child(secondsBox);

        box.add_child(this._label);
        box.add_child(buttonsBox);
        box.add_child(inputsBox);

        this.setContent(box);

        this._updateUI();
    }

    _startTimer() {
        if (this._timeoutId !== null)
            return;

        if (this.timer.getRemainingSeconds() <= 0){
            if (!this._getInputTime())
                return;
        }

        if (this.timer.getRemainingSeconds() <= 0)
            return;
    
        this.timer.startTime();

        this._timeoutId = Mainloop.timeout_add_seconds(1, () => {
            this.timer.tick();
            this._updateUI();

            if (this.timer.getRemainingSeconds() <= 0){
                this.timer.stopTime();
                this._timeoutId = null;
                return false;
            }

            return true;
            
        });
    }

    _updateUI() {
        const total = this.timer.getRemainingSeconds();

        const hours = Math.floor(total / 3600);
        const minutes = Math.floor((total % 3600) / 60);
        const seconds = total % 60;

        const format = (value) => {
            return value < 10 ? `0${value}` : `${value}`;
        };

        this._label.set_text(
            `${format(hours)}:${format(minutes)}:${format(seconds)}`
        );
    }

    _stopTimer() {
        this.timer.stopTime();

        if (this._timeoutId) {
            Mainloop.source_remove(this._timeoutId);
            this._timeoutId = null;
        }
    }

    _resetTime() {
        this._stopTimer();

        if (!this._getInputTime())
            return;
    
        this.timer.resetTime();
        this._updateUI()
    }

    _getInputTime() {
        const hours = Number(this._hoursEntry.get_text());
        const minutes = Number(this._minutesEntry.get_text());
        const seconds = Number(this._secondsEntry.get_text());

        if (!Number.isInteger(hours) ||
            !Number.isInteger(minutes) ||
            !Number.isInteger(seconds)) {
            global.log("Digite apenas números inteiros.");
            return false;
        }

        if (hours < 0 || hours >= 24 ||
            minutes < 0 || minutes >= 60 ||
            seconds < 0 || seconds >= 60) {
            global.log("Tempo informado é inválido.");
            return false;
        }

        global.log(`Tempo: ${hours}:${minutes}:${seconds}`);

        this.timer.setTime(hours, minutes, seconds);

        return true;
    }
}

function main(metadata, deskletId) {
    imports.searchPath.unshift(metadata.path);

    TimerModule = imports.timer;

    return new TimerDesklet(metadata, deskletId);
}