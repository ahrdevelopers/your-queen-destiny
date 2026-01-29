csound = function(game, x, y){ 
    Phaser.Sprite.call(this, game, x, y, 'global');
    if (csound.isPlaying == true)
        this.frameName = "global/btn_sound_on";
    else 
        this.frameName = "global/btn_sound_off";

    this.inputEnabled = true;
    this.events.onInputDown.add(this.downSound, this);
    game.add.existing(this);

    this.game = game;

    if (!csound.musicObj)
        csound.musicObj = game.add.audio('bgm', 0.5, true);
};

// static variable
csound.isPlaying = false;
csound.musicObj = null;
csound.start = function() {
    Asset.audio('bgm');
}
csound.play = function() {
    if (!csound.musicObj)
        csound.musicObj = game.add.audio('bgm', 0.5, true);
    csound.musicObj.play();
    csound.isPlaying = true;
}


// public variable
csound.inherit({
    idxArray: null,
    r: null,
    c: null,
    status: false,
    maxStep: 5,
    ctrStep: 0,

    onStepping: function()
    {
        this.status = true;
    },

    downSound:function(something) {
        global.clickbtn();
        if (csound.isPlaying == true) {
            this.frameName = "global/btn_sound_off";
            csound.isPlaying = false;
            csound.musicObj.pause();
        }else {
            this.frameName = "global/btn_sound_on";
            csound.isPlaying = true;
            csound.musicObj.resume();
        }

    },

    reset: function()
    {
        this.status = false;
        this.ctrStep = 0;
    },
}, Phaser.Sprite);