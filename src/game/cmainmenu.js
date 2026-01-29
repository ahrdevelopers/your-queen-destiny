
cmainmenu = function (game) {

};

cmainmenu.inherit({
	preload: function() {
		Asset.png('bg_mainmenu');
		Asset.png('bg_trans');
		Asset.atlaspng('mainmenu');
		Asset.atlaspng('credits');
		Asset.atlaspng('global');
		BaseState.prototype.preload.call(this);
	},

	create: function () {
		// utils.getCookie();

		BaseState.prototype.create.call(this);

		this.bg = game.add.sprite(0, 0, 'bg_mainmenu');
		this.bg.isStretch = true;
		this.gBG.add(this.bg);

		this.btnSound = new csound(game, this.gw*0.95, this.gh*0.03);
		this.btnSound.anchor.x = 1;

		// this.queen1 = global.addSprite(this.gw*0.2, this.gh*0.05, 'mainmenu/queen_1');
		this.queen1 = global.addSprite(0, this.gh*0.05, 'mainmenu/queen_1');
		this.queen1.anchor.setTo(0.5, 0);
		this.queen1.x -= this.queen1.width*0.5;

		// this.queen2 = global.addSprite(this.gw*0.8, this.gh*0.05, 'mainmenu/queen_2');
		this.queen2 = global.addSprite(this.gw, this.gh*0.05, 'mainmenu/queen_2');
		this.queen2.anchor.setTo(0.5, 0);
		this.queen2.x += this.queen2.width*0.5;

		// this.petir = global.addSprite(this.gw*0.53, this.gh + 150, 'mainmenu/petir');
		this.petir = global.addSprite(this.gw*0.53, 0, 'mainmenu/petir');
		this.petir.anchor.setTo(0.5, 1);

		this.title = global.addSprite(this.gw*0.5, this.gh*0.55, 'mainmenu/title');
		this.title.alpha = 0;
		this.title.anchor.setTo(0.5, 0.5);

		// this.btnPlay = global.addButton(this.gw*0.5, this.gh*0.8, 'mainmenu/btn_play', this.onClick, this);
		this.btnPlay = global.addButton(this.gw*0.5, this.gh, 'mainmenu/btn_play', this.onClick, this);
		this.btnPlay.anchor.setTo(0.5, 0.5);
		this.btnPlay.y += this.btnPlay.height*0.5;

		// this.btnCredits = global.addButton(this.gw*0.25, this.gh*0.9, 'mainmenu/btn_credits', this.onClick, this);
		this.btnCredits = global.addButton(this.gw*0.25, this.gh, 'mainmenu/btn_credits', this.onClick, this);
		this.btnCredits.anchor.setTo(0.5, 0.5);
		this.btnCredits.y += this.btnCredits.height*0.5;

		// this.btnMore = global.addButton(this.gw*0.75, this.btnCredits.y, 'mainmenu/btn_more', this.onClick, this);
		// this.btnMore = global.addButton(this.gw*0.75, this.gh, 'mainmenu/btn_more', this.onClick, this);
		// this.btnMore.anchor.setTo(0.5, 0.5);
		// this.btnMore.y += this.btnMore.height*0.5;

		game.add.tween(this.queen1).to({x: this.gw*0.2}, 500, Phaser.Easing.Sinusoidal.Out, true);
		game.add.tween(this.queen2).to({x: this.gw*0.8}, 500, Phaser.Easing.Sinusoidal.Out, true, 500);
		game.add.tween(this.petir).to({y: this.gh + 150}, 1000, Phaser.Easing.Bounce.Out, true, 1000);
		game.add.tween(this.title).to({alpha: 1}, 1000, Phaser.Easing.Linear.None, true, 1000);
		var tween = game.add.tween(this.btnPlay).to({y: this.gh*0.8}, 500, Phaser.Easing.Linear.None, true, 1500);
		game.add.tween(this.btnPlay).to({angle: 360}, 500, Phaser.Easing.Linear.None, true, 1500);
		game.add.tween(this.btnCredits).to({y: this.gh*0.9}, 500, Phaser.Easing.Linear.None, true, 1750);
		game.add.tween(this.btnCredits).to({angle: 360}, 500, Phaser.Easing.Linear.None, true, 1750);
		// game.add.tween(this.btnMore).to({y: this.gh*0.9}, 500, Phaser.Easing.Linear.None, true, 2000);
		// game.add.tween(this.btnMore).to({angle: 360}, 500, Phaser.Easing.Linear.None, true, 2000);

		tween.onComplete.add(function() {
			game.add.tween(this.btnPlay.scale).to({x: 1.05, y: 1.05}, 1000, Phaser.Easing.Linear.None, true, 0, -1, true);
		}, this);

		this.gCont.add(this.queen1);
		this.gCont.add(this.queen2);
		this.gCont.add(this.petir);
		this.gCont.add(this.title);
		this.gCont.add(this.btnPlay);
		this.gCont.add(this.btnCredits);
		// this.gCont.add(this.btnMore);
		this.gCont.add(this.btnSound);

		this.gCredits = game.add.group();
		this.gFG.add(this.gCredits);

		this.bgCredits = this.add.sprite(0, 0, 'bg_trans');
		this.bgCredits.width = this.gw;
		this.bgCredits.height = this.gh;
		this.gCredits.add(this.bgCredits);

		this.pnlCredits = global.addSprite(this.gw*0.5, this.gh*0.45, 'credits/pnl');
		this.pnlCredits.anchor.setTo(0.5, 0.5);
		this.pnlCredits.scale.setTo(0.8, 0.8);
		this.gCredits.add(this.pnlCredits);

		this.btnCloseCredits = global.addButton(this.pnlCredits.x + this.pnlCredits.width*0.5, this.pnlCredits.y - this.pnlCredits.height*0.5, 'credits/btn', this.onCreditsClick, this);
		this.btnCloseCredits.anchor.setTo(0.5, 0.5);
		this.btnCloseCredits.scale.setTo(0.5, 0.5);
		this.gCredits.add(this.btnCloseCredits);
		this.gCredits.visible = false;

		this.onResize();
	},

	onCreditsClick: function(obj)
	{
		global.clickbtn();
		this.gCredits.visible = false;
	},

	onClick: function(obj)
	{
		if(this.gCredits.visible)
			return;

		global.clickbtn();
		if(obj == this.btnPlay) {
			game.state.start('ckuis');
			return;
		}

		if(obj == this.btnCredits) {
			this.gCredits.visible = true;
		}

		if(obj == this.btnMore) {
			window.open('http://funnyhousegames.com', '_blank');
		}

		obj.scale.setTo(0.9, 0.9);
		var tween = game.add.tween(obj.scale).to({x: 1.05, y: 1.05}, 250, Phaser.Easing.Linear.None, true);
		tween.onComplete.add(function() {
			game.add.tween(obj.scale).to({x: 1, y: 1}, 100, Phaser.Easing.Linear.None, true);
		}, this);
	},

	update: function ()
	{
		BaseState.prototype.update.call(this);
	},

}, BaseState);
