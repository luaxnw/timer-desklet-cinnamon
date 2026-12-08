const Desklet = imports.ui.desklet;
const St = imports.gi.St;
const Mainloop = imports.mainloop

class MyDesklet extends Desklet.Desklet {
    constructor(metadata, deskletId) {
        super(metadata, deskletId);
        this.setHeader("Timer");

        this._timeoutId = null;
        this._counter = 0;
        this._label = null;
    }

    on_desklet_added_to_desktop() {
        this._label = new St.Label({ style_class: "counter-label" });
        this.setContent(this._label);
        this._updateUI();
        this._runTimer();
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

    on_desklet_removed() {
        this._stopTimer();
    }
}


function main(metadata, deskletId) {
    return new MyDesklet(metadata, deskletId);
}