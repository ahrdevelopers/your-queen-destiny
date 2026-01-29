ckuis = function(game)
{

};

ckuis.inherit({
	preload: function()
	{
		Asset.png('bg_kuis');
		Asset.atlaspng('global');
		Asset.atlaspng('kuis1');
		Asset.atlaspng('kuis2');
		Asset.atlaspng('kuis3');
		Asset.atlaspng('kuis4');
		Asset.atlaspng('kuis5');
		Asset.atlaspng('kuis_congrats');
		Asset.audio('ascend');
		Asset.audio('puppy');
		Asset.audio('good');
		Asset.audio('success');
		Asset.audio('scrape');
		Asset.audio('gerakan');
		BaseState.prototype.preload.call(this);
	},

	create: function()
	{
		BaseState.prototype.create.call(this);

		this.audioAscend = game.add.audio('ascend');
		this.audioPuppy = game.add.audio('puppy');
		this.audioGood = game.add.audio('good');
		this.audioSuccess = game.add.audio('success');
		this.audioScrape = game.add.audio('scrape');
		this.audioGerakan = game.add.audio('gerakan');

		this.ctrKuis = 1;
		// this.ctrKuis = 4;		// hack
		this.arAccKuis = [];		// array acc kuis
		this.nilaiJawab = 0;			// array jawaban kuis
		this.flagClick = false;

		this.bg = game.add.sprite(0, 0, 'bg_kuis');
		this.bg.isStretch = true;
		this.gBG.add(this.bg);

		this.btnSound = new csound(game, this.gw*0.95, this.gh*0.03);
		this.btnSound.anchor.x = 1;

		this.btnHome = global.addButton(this.gw*0.05, this.btnSound.y, 'global/btn_home', this.onClick, this);

		this.gCont.add(this.btnSound);
		this.gCont.add(this.btnHome);

		this.dialog = global.addSprite(this.gw*0.5, this.gh*0.5, 'global/dialog');
		this.dialog.anchor.setTo(0.5, 0.5);
		this.gCont.add(this.dialog);
		
		this.posBtn = [
			{x: this.dialog.x - this.dialog.width*0.3, y: this.dialog.y + this.dialog.height*0.45},
			{x: this.dialog.x + this.dialog.width*0.3, y: this.dialog.y + this.dialog.height*0.45},
		];

		this.posTxt = [
			{x: this.dialog.x - this.dialog.width*0.18, y: this.dialog.y},
			{x: this.dialog.x, y: this.dialog.y - this.dialog.height*0.2},
			{x: this.dialog.x - this.dialog.width*0.18, y: this.dialog.y},
			{x: this.dialog.x, y: this.dialog.y - this.dialog.height*0.2},
			{x: this.dialog.x, y: this.dialog.y - this.dialog.height*0.22},
		];

		this.genKuis();

		_A.startLevel(1);
		this.onResize();
	},

	onClick: function(obj)
	{
		global.clickbtn();
		if(obj == this.btnHome) {
			this.state.start('cmainmenu');
		}
	},

	genKuis: function()
	{
		if(this['gKuis_'+(this.ctrKuis-1)]) {
			this['gKuis_'+(this.ctrKuis-1)].destroy();
		}

		if(this.ctrKuis > 5) {
			this.dialog.destroy();
			this.genCongrats();
			return;
		}

		if(csound.isPlaying)
			this.audioGood.play();

		this.flagClick = false;
		this['gKuis_'+this.ctrKuis] = game.add.group();
		this.gCont.add(this['gKuis_'+this.ctrKuis]);

		this['gKuis_'+this.ctrKuis].pivot.setTo(this.dialog.x, this.dialog.y);
		this['gKuis_'+this.ctrKuis].x = this.dialog.x;
		this['gKuis_'+this.ctrKuis].y = this.dialog.y;
		// this['gKuis_'+this.ctrKuis].scale.setTo(0, 0);
		
		var delay = 0;
		for(var i=0;i<=1;i++) {
			this['btn_'+this.ctrKuis+'_'+i] = global.addButton(this.posBtn[i].x, this.posBtn[i].y, 'kuis'+this.ctrKuis+'/btn_'+i, this.onKuisDown, this);
			this['btn_'+this.ctrKuis+'_'+i].anchor.setTo(0.5, 0.5);
			this['btn_'+this.ctrKuis+'_'+i].idx = i;
			this['gKuis_'+this.ctrKuis].add(this['btn_'+this.ctrKuis+'_'+i]);
			this['btn_'+this.ctrKuis+'_'+i].scale.setTo(0, 0);
			// game.add.tween(this['btn_'+this.ctrKuis+'_'+i].scale).to({x: 1.05, y: 1.05}, 500, Phaser.Easing.Linear.None, delay, -1, true);
			// delay += 250;
		}

		var fsize = [36, 30, 30, 30, 28];
		var posX = this.posTxt[this.ctrKuis-1].x;
		var posY = this.posTxt[this.ctrKuis-1].y;
		this['txt_'+this.ctrKuis] = global.addText(posX, posY, global._t('kuis_'+this.ctrKuis), fsize[this.ctrKuis-1], 'Chango');
		this['txt_'+this.ctrKuis].fontWeight = 400;
		this['txt_'+this.ctrKuis].fill = "#FF6EE4";
		// this['txt_'+this.ctrKuis].stroke = "#000000";
		// this['txt_'+this.ctrKuis].strokeThickness = 2;
		this['txt_'+this.ctrKuis].anchor.setTo(0.5, 0.5);
		this['gKuis_'+this.ctrKuis].add(this['txt_'+this.ctrKuis]);

		this['txt_'+this.ctrKuis].alpha = 0;		// untuk text tidak terlihat dulu

		this.arAccKuis = [];
		this.genAccKuis();

		// game.add.tween(this['gKuis_'+this.ctrKuis].scale).to({x: 1, y: 1}, 500, Phaser.Easing.Sinusoidal.Out, true);
	},

	genTweenText: function(delay)
	{
		if(!delay) delay = 0;
		var tween2 = game.add.tween(this['txt_'+this.ctrKuis]).to({alpha: 1}, 500, Phaser.Easing.Linear.None, true, delay);
			tween2.onComplete.add(function() {
				game.add.tween(this['btn_'+this.ctrKuis+'_0'].scale).to({x: 1, y: 1}, 500, Phaser.Easing.Bounce.Out, true);
				game.add.tween(this['btn_'+this.ctrKuis+'_1'].scale).to({x: 1, y: 1}, 500, Phaser.Easing.Bounce.Out, true, 250);
		}, this);
	},

	genAccKuis: function()
	{
		this.flagClick = true;
		if(this.ctrKuis == 1 || this.ctrKuis == 3) {
			var str;
			if(this.ctrKuis == 1)
				str = 'kuis1/asu_1';
			else
				str = 'kuis3/snow_1';
			var acc = global.addSprite(this.dialog.x + this.dialog.width*0.2, this.dialog.y - 25, str);
			acc.anchor.setTo(0.5, 0.5);
			this['gKuis_'+this.ctrKuis].add(acc);
			acc.idxAnim = 1;
			this.arAccKuis.push(acc);
			acc.scale.setTo(0, 0);

			game.add.tween(acc.scale).to({x: 1, y: 1}, 500, Phaser.Easing.Sinusoidal.Out, true);
			this.genTweenText(500);
		}
		else if(this.ctrKuis == 2) {
			var tong = global.addSprite(this.dialog.x, this.dialog.y - this.dialog.height*0.4, 'kuis2/sampah');
			tong.anchor.setTo(0.5, 0);
			this['gKuis_'+this.ctrKuis].add(tong);
			this.arAccKuis.push(tong);
			tong.visible = false;
			tong.scale.setTo(0, 0);

			var pos = [
				{x: this.dialog.x + 125, y: this.dialog.y + 50},
				{x: this.dialog.x - 75, y: this.dialog.y + 100},
				{x: this.dialog.x + 40, y: this.dialog.y + 110},
				{x: this.dialog.x + 175, y: this.dialog.y - 25},
				{x: this.dialog.x - 175, y: this.dialog.y + 25},
			];
			var delay = 0;
			for(var i=0;i<5;i++) {
				var acc = global.addSprite(pos[i].x, pos[i].y, 'kuis2/item_'+i);
				acc.anchor.setTo(0.5, 0.5);
				acc.idx = 0;
				this['gKuis_'+this.ctrKuis].add(acc);
				this.arAccKuis.push(acc);
				acc.scale.setTo(0, 0);
				game.add.tween(acc.scale).to({x: 1, y: 1}, 250, Phaser.Easing.Sinusoidal.Out, true, delay);
				delay += 100;
			}
			this.genTweenText(1000);
		}
		else if(this.ctrKuis == 4) {
			var acc = global.addSprite(this.dialog.x + this.dialog.width*0.2, this.dialog.y + this.dialog.height*0.25, 'kuis4/bunga_1');
			acc.anchor.setTo(1, 1);
			this['gKuis_'+this.ctrKuis].add(acc);
			acc.idxAnim = 1;
			this.arAccKuis.push(acc);
			acc.scale.setTo(0, 0);

			game.add.tween(acc.scale).to({x: 1, y: 1}, 500, Phaser.Easing.Sinusoidal.Out, true);
			this.genTweenText(500);
		}
		else if(this.ctrKuis == 5) {
			var acc = global.addSprite(this.dialog.x, this.dialog.y + 40, 'kuis5/tas');
			acc.anchor.setTo(0.5, 0.5);
			this['gKuis_'+this.ctrKuis].add(acc);
			this.arAccKuis.push(acc);
			acc.scale.setTo(0, 0);

			var kotor = global.addSprite(acc.x, acc.y, 'kuis5/kotor');
			kotor.anchor.setTo(0.5, 0.5);
			this['gKuis_'+this.ctrKuis].add(kotor);
			this.arAccKuis.push(kotor);
			kotor.scale.setTo(0, 0);

			game.add.tween(acc.scale).to({x: 1, y: 1}, 500, Phaser.Easing.Sinusoidal.Out, true);
			game.add.tween(kotor.scale).to({x: 1, y: 1}, 500, Phaser.Easing.Sinusoidal.Out, true);
			this.genTweenText(500);
		}

		this['gKuis_'+this.ctrKuis].bringToTop(this['txt_'+this.ctrKuis]);
	},

	onKuisDown: function(obj)
	{
		if(!this.flagClick)
			return;

		global.clickbtn();
		this.flagClick = false;

		obj.scale.setTo(0.9, 0.9);
		var tween = game.add.tween(obj.scale).to({x: 1.1, y: 1.1}, 100, Phaser.Easing.Linear.None)
			.to({x: 1, y: 1}, 50, Phaser.Easing.Linear.None)
			.start();

		tween.onComplete.add(function() {
			if(obj.idx == 0) {
				this.nilaiJawab += 20;
				if(csound.isPlaying)
					this.audioAscend.play();
				if(this.ctrKuis == 1) {
					var acc2 = global.addSprite(this['btn_'+this.ctrKuis+'_0'].x, this['btn_'+this.ctrKuis+'_0'].y, 'kuis1/tulang');
					acc2.anchor.setTo(0.5, 0.5);
					this['gKuis_'+this.ctrKuis].add(acc2);
					this.arAccKuis.push(acc2);

					game.time.events.add(Phaser.Timer.SECOND*0.5, function() {
						if(this.idxAnim == 1) {
							this.frameName = "kuis1/asu_2";
							this.idxAnim = 2;
						}
						else {
							this.frameName = "kuis1/asu_1";
							this.idxAnim = 1;	
						}
					}, this.arAccKuis[0]);

					game.add.tween(acc2).to({x: this.arAccKuis[0].x, y: this.arAccKuis[0].y}, 500, Phaser.Easing.Linear.None, true);
					game.add.tween(acc2).to({angle: 360}, 500, Phaser.Easing.Linear.None, true);
					var tween = game.add.tween(acc2).to({y: this.arAccKuis[0].y - this.arAccKuis[0].height*0.2}, 250, Phaser.Easing.Sinusoidal.Out)
						.to({y: this.arAccKuis[0].y + this.arAccKuis[0].height*0.35}, 250, Phaser.Easing.Sinusoidal.In)
						.start();

					tween.onComplete.add(function() {
						if(csound.isPlaying)
							this.audioPuppy.play();
						this.preChangeKuis(1);
					}, this);
				}
				else if(this.ctrKuis == 2) {
					this['txt_'+this.ctrKuis].destroy();
					this.arAccKuis[0].visible = true;
					var tween = game.add.tween(this.arAccKuis[0].scale).to({x: 1, y: 1}, 350, Phaser.Easing.Sinusoidal.Out, true);
					tween.onComplete.add(function() {
						var delay = 0;
						for(var i=1;i<=5;i++) {
							game.add.tween(this.arAccKuis[i]).to({x: this.arAccKuis[0].x}, 500, Phaser.Easing.Linear.None, true, delay);
							var tween2 = game.add.tween(this.arAccKuis[i]).to({y: this.arAccKuis[0].y - 100}, 350, Phaser.Easing.Linear.None, false, delay)
								.to({y: this.arAccKuis[0].y}, 150, Phaser.Easing.Linear.None)
								.start();
							tween2.onComplete.add(function() {
								this.destroy();
							}, this.arAccKuis[i]);
							delay += 250;
						}
						this.preChangeKuis(2);
					}, this);
				}
				else if(this.ctrKuis == 3) {
					var acc2 = global.addSprite(this['btn_'+this.ctrKuis+'_0'].x, this['btn_'+this.ctrKuis+'_0'].y, 'kuis3/item');
					acc2.anchor.setTo(0.5, 0.5);
					this['gKuis_'+this.ctrKuis].add(acc2);
					this.arAccKuis.push(acc2);

					game.add.tween(acc2).to({x: this.arAccKuis[0].x}, 500, Phaser.Easing.Linear.None, true);
					var tween = game.add.tween(acc2).to({y: this.arAccKuis[0].y - this.arAccKuis[0].height*0.5}, 400, Phaser.Easing.Sinusoidal.Out)
						.to({y: this.arAccKuis[0].y - this.arAccKuis[0].height*0.3}, 100, Phaser.Easing.Sinusoidal.In)
						.start();

					tween.onComplete.add(function() {
						this.arAccKuis[0].frameName = 'kuis3/snow_2';
						this.arAccKuis[0]. y -= 10;
						this.arAccKuis[this.arAccKuis.length-1].destroy();
						this.preChangeKuis(1);
					}, this);
				}
				else if(this.ctrKuis == 4) {
					var acc2 = global.addSprite(this['btn_'+this.ctrKuis+'_0'].x, this['btn_'+this.ctrKuis+'_0'].y, 'kuis4/sekop');
					acc2.anchor.setTo(0.5, 0.5);
					this['gKuis_'+this.ctrKuis].add(acc2);
					this.arAccKuis.push(acc2);

					game.add.tween(acc2).to({x: this.arAccKuis[0].x - this.arAccKuis[0].width*0.2}, 500, Phaser.Easing.Linear.None, true);
					var tween = game.add.tween(acc2).to({y: this.arAccKuis[0].y - this.arAccKuis[0].height}, 350, Phaser.Easing.Sinusoidal.Out)
						.to({y: this.arAccKuis[0].y - this.arAccKuis[0].height*0.7}, 150, Phaser.Easing.Sinusoidal.In)
						.to({angle: 10}, 150, Phaser.Easing.Linear.None)
						.to({angle: 0}, 100, Phaser.Easing.Linear.None)
						.to({angle: 10}, 150, Phaser.Easing.Linear.None)
						.to({angle: 0}, 100, Phaser.Easing.Linear.None)
						.start();

					if(csound.isPlaying) {
						game.time.events.add(Phaser.Timer.SECOND*0.5, function() {
							this.audioGerakan.play();
						}, this);
					}

					tween.onComplete.add(function() {
						game.time.events.add(Phaser.Timer.SECOND*0.3, function() {
							this.arAccKuis[0].frameName = 'kuis4/bunga_2';
							// this.arAccKuis[0].anchor.setTo(1, 1);
							this['txt_'+this.ctrKuis].destroy();
							this.arAccKuis[0].y -= 100;
							this.arAccKuis[0].angle = -90;
							this.arAccKuis[this.arAccKuis.length-1].destroy();
							game.add.tween(this.arAccKuis[0]).to({y: this.arAccKuis[0].y + 100}, 500, Phaser.Easing.Linear.None, true, 250);
							game.add.tween(this.arAccKuis[0]).to({angle: 0}, 500, Phaser.Easing.Linear.None, true, 250);
							this.preChangeKuis(1);
						}, this);
					}, this);
				}
				else if(this.ctrKuis == 5) {
					var acc2 = global.addSprite(this['btn_'+this.ctrKuis+'_0'].x, this['btn_'+this.ctrKuis+'_0'].y, 'kuis5/lap');
					acc2.anchor.setTo(0.5, 0.5);
					this['gKuis_'+this.ctrKuis].add(acc2);
					this.arAccKuis.push(acc2);

					var ref = this.arAccKuis[0];
					var tween = game.add.tween(acc2).to({x: ref.x - ref.width*0.25, y: ref.y - ref.height*0.25}, 250, Phaser.Easing.Sinusoidal.Out)
						.to({x: ref.x - ref.width*0.1, y: ref.y + ref.height*0.25}, 200, Phaser.Easing.Sinusoidal.Out)
						.to({x: ref.x + ref.width*0.1, y: ref.y - ref.height*0.25}, 200, Phaser.Easing.Sinusoidal.Out)
						.to({x: ref.x + ref.width*0.25, y: ref.y + ref.height*0.25}, 200, Phaser.Easing.Sinusoidal.Out)
						.to({x: ref.x + ref.width*0.4, y: ref.y - ref.height*0.25}, 200, Phaser.Easing.Sinusoidal.Out)
						.start();
					game.add.tween(this.arAccKuis[1]).to({alpha: 0}, 1000, Phaser.Easing.Linear.None, true);

					var delay = 200;
					if(csound.isPlaying) {
						this.audioScrape.play();
						for(var i=0;i<4;i++) {
							game.time.events.add(Phaser.Timer.SECOND*(delay*0.001), function() {
								this.audioScrape.play();
							}, this)
							delay += 200;
						}
					}

					tween.onComplete.add(function() {
						this.arAccKuis[this.arAccKuis.length-1].destroy();
						this.preChangeKuis(1);
					}, this);

				}
			}
			else {
				// tween.onComplete.add(this.preChangeKuis, this, 0);
				this.preChangeKuis(0);
			}
			this.flagClick = false;

		}, this);

	},

	preChangeKuis: function(delay)
	{
		// var timer = [1, 1, 1, 1, 1];

		// game.time.events.add(Phaser.Timer.SECOND*timer[this.ctrKuis-1], this.genKuis, this);
		game.time.events.add(Phaser.Timer.SECOND*delay, this.genKuis, this);
		this.ctrKuis++;
	},

	genCongrats: function()
	{
		if(csound.isPlaying)
			this.audioSuccess.play();
		this.gCongrats = game.add.group();
		this.gCont.add(this.gCongrats);

		var str, txtC;
		if(this.nilaiJawab > 40) {
			Data.tipeQueen = 0;
			str = 'kuis_congrats/lemari_0';
			txtC = global._t('good_congrats');
		}
		else {
			Data.tipeQueen = 1;
			str = 'kuis_congrats/lemari_1';
			txtC = global._t('bad_congrats');
		}

		this.lemari = global.addSprite(this.gw*0.5, this.gh*0.4, str);
		this.lemari.anchor.setTo(0.5, 0.5);
		this.gCongrats.add(this.lemari);
		this.lemari.scale.setTo(0, 0);
		game.add.tween(this.lemari.scale).to({x: 1, y: 1}, 500, Phaser.Easing.Sinusoidal.Out, true);

		// this.panel = global.addSprite(this.gw*0.5, this.gh*0.75, 'kuis_congrats/pnl');
		this.panel = global.addSprite(this.gw*0.5, this.gh, 'kuis_congrats/pnl');
		this.panel.anchor.setTo(0.5, 0.5);
		this.panel.y += this.panel.height*0.5;
		this.gCongrats.add(this.panel);

		var tween = game.add.tween(this.panel).to({y: this.gh*0.75}, 500, Phaser.Easing.Sinusoidal.Out, true);
		tween.onComplete.add(function() {
			// this.txt = global.addText(this.panel.x, this.panel.y, global._t('kuis_congrats'), 48, 'Alegreya Sans');
			this.txt = global.addText(this.panel.x, this.panel.y, txtC, 48, 'Alegreya Sans');
			this.txt.anchor.setTo(0.5, 0.5);
			this.txt.align = 'center';
			this.gCongrats.add(this.txt);

			this.btnOk = global.addButton(this.panel.x, this.panel.y + this.panel.height*0.5, 'kuis_congrats/btn_ok', this.onOkDown, this);
			this.btnOk.anchor.setTo(0.5, 0.5);
			this.gCongrats.add(this.btnOk);

			game.add.tween(this.btnOk.scale).to({x: 1.1, y: 1.1}, 1000, Phaser.Easing.Linear.None, true, 0, -1, true);
		}, this);
	},

	onOkDown: function(obj)
	{
		global.clickbtn();
		this.state.start('cdress');
	},

	update: function()
	{
		BaseState.prototype.update.call(this);
	},
}, BaseState)