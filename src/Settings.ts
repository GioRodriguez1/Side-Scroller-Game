export class Settings {
    public playMusic: boolean;
    public playEvents: boolean;

    music: p5.SoundFile;

    menu: p5.Element;
    full: p5.Element;

    constructor() {
        this.playMusic = false;
        this.playEvents = true;
        this.menu = createDiv();
        this.menu.style("background-color", "rgba(0,0,0,0.75)");
        this.menu.position(30, 30);
        const music = createCheckbox("Play Music", this.playMusic);
        music.style("color", "#ffffff");
        music.changed(this.togglePlayMusic.bind(this));
        this.menu.child(music);
        const events = createCheckbox("Play Event Sounds", true);
        events.style("color", "#ffffff");
        events.changed(this.toogleEventSounds.bind(this));
        this.menu.child(events);
        this.full = createCheckbox("Full Screen", false);
        this.full.style("color", "#ffffff");
        this.full.changed(this.toggleFullScreen.bind(this));
        this.menu.child(this.full);
        const instructions = createDiv();
        instructions.style("color", "#ffffff");
        instructions.style("font-size", "14px");
        instructions.style("line-height", "1.4");
        instructions.style("margin-top", "10px");
        instructions.html(
            "<strong>Controls</strong><br>" +
                "Left / Right Arrow &mdash; Move<br>" +
                "Space &mdash; Jump (press again in mid-air to double jump)<br>" +
                "M &mdash; Open/close this menu<br>" +
                "Escape &mdash; Toggle fullscreen<br>" +
                "<br>" +
                "<strong>Power-Ups</strong><br>" +
                "Collect a shield power-up to gain +1 shield (max 3)"
        );
        this.menu.child(instructions);
        this.menu.style("overflow-y", "auto");
        this.menu.hide();
    }

    showMenu() {
        const scaleFactor = min(width / 800, height / 600);
        this.menu.size(800 * scaleFactor - 60, 600 * scaleFactor - 60);
        this.menu.show();
    }

    hideMenu() {
        this.menu.hide();
    }

    toggleFullScreen() {
        fullscreen(!fullscreen());
    }

    togglePlayMusic() {
        this.playMusic = !this.playMusic;
        if (this.playMusic) {
            this.music.setLoop(true);
            this.music.playMode("restart");
            this.music.play();
        } else {
            this.music.stop();
        }
    }

    setMusic(m: p5.SoundFile) {
        this.music = m;
    }

    toogleEventSounds() {
        this.playEvents = !this.playEvents;
    }
}
