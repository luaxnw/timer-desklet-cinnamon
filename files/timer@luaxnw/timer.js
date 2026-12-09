var Timer = class Timer {
    constructor(hours = 0, minutes = 0, seconds = 0) {
        this.hours = hours;
        this.minutes = minutes;
        this.seconds = seconds;

        this.initialSeconds = 0;
        this.remainingSeconds = 0;

        this.running = false;
    }

    setTime(hours, minutes, seconds) {
        if (hours >= 0 && hours < 24)
            this.hours = hours;
        else
            this.hours = 0;

        if (minutes >= 0 && minutes < 60)
            this.minutes = minutes;
        else
            this.minutes = 0;
        
        if (seconds >= 0 && seconds < 60)
            this.seconds = seconds;
    }

    convertsToSeconds() {
        return (this.hours * 3600) + (this.minutes * 60) + this.seconds;
    }

    startTime() {
        this.running = true;
    }

    stopTime() {
        this.running = false;
    }

    resetTime() {
        this.stopTime();
        
        this.remainingSeconds = this.initialSeconds;
    }

    tick() {
        this.remainingSeconds--;
    }

    getRemainingSeconds() {
        return this.remainingSeconds;
    }
}
