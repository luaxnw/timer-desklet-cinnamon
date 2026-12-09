const Desklet = imports.ui.desklet;
const St = imports.gi.St;
const Mainloop = imports.mainloop

const Timer = require('./timer.js').Timer;

const timer = new Timer();

class MyDesklet extends Desklet.Desklet {
    constructor(metadata, deskletId) {
        super(metadata, deskletId);
        this.setHeader("Timer");

        this._timeoutId = null;
        this._counter = 0;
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

    _setupLayout() {
        const box = new St.BoxLayout({ vertical: true });

        const label = new St.Label({ text: "Timer" });

        const startButton = new St.Button({ label: "Start" });
        const stopButton = new St.Button({ label: "Stop" });
        const resetButton = new St.Button({ label: "Reset" });

        this._hoursEntry = new St.Entry({
            text: "0",
            hint_text: "Hours"
        });

        this._minutesEntry = new St.Entry({
            text: "0",
            hint_text: "Minutes"
        });

        this._secondsEntry = new St.Entry({
            text: "0",
            hint_text: "Seconds"
        });

        this._label = new St.Label({text: "Counter: 0"});

        startButton.connect("clicked", ()=>{
            this._getInputTime();
            this._runTimer();
        });

        stopButton.connect("clicked",()=>{
            this._stopTimer();
        });

        resetButton.connect("clicked", ()=>{
            this._stopTimer();
            this._counter = 0;
            this._updateUI();
        })

        box.add_child(label);

        box.add_child(this._hoursEntry);
        box.add_child(this._minutesEntry);
        box.add_child(this._secondsEntry);

        box.add_child(startButton);
        box.add_child(stopButton);
        box.add_child(resetButton);

        box.add_child(this._label);

        this.setContent(box);
    }

    _runTimer() {
        this._stopTimer();

        this._timeoutId = Mainloop.timeout_add_seconds(1, () => {
            this._counter++;
            this._updateUI();
            return true;
        });
    }

    _updateUI() {
        this._label.set_text(`Counter: ${this._counter}`);
    }

    _stopTimer() {
        if (this._timeoutId) {
            Mainloop.source_remove(this._timeoutId);
            this._timeoutId = null;
        }
    }

    _getInputTime() {
        const hours = parseInt(this._hoursEntry.get_text()) || 0;
        const minutes = parseInt(this._minutesEntry.get_text())|| 0;
        const seconds = parseInt(this._secondsEntry.get_text())|| 0;

        timer.setTime(hours, minutes, seconds);
    }   

    on_desklet_removed() {
        this._stopTimer();
    }
}


function main(metadata, deskletId) {
    return new MyDesklet(metadata, deskletId);
}
