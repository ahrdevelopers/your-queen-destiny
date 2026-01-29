cdress = function(game)
{

},

cdress.inherit({
	preload: function()
	{
		Asset.png('bg_dress');
		Asset.atlaspng('global');
		Asset.atlaspng('disp_acc');
		Asset.atlaspng('disp_bottom');
		Asset.atlaspng('disp_dress');
		Asset.atlaspng('disp_hair');
		Asset.atlaspng('disp_jewel');
		Asset.atlaspng('disp_shoes');
		Asset.atlaspng('disp_top');
		Asset.atlaspng('dress_ui');
		Asset.atlaspng('tamp_acc');
		Asset.atlaspng('tamp_bottom');
		Asset.atlaspng('tamp_dress');
		Asset.atlaspng('tamp_hair');
		Asset.atlaspng('tamp_jewel');
		Asset.atlaspng('tamp_shoes');
		Asset.atlaspng('tamp_top');
		Asset.atlaspng('item');
		Asset.atlaspng('picked');
		Asset.atlaspng('title');
		Asset.atlaspng('slempang');
		Asset.audio('ascend');
		Asset.audio('success');
		Asset.audio('good');
		BaseState.prototype.preload.call(this);
	},

	create: function()
	{
		BaseState.prototype.create.call(this);

		this.audioAscend = game.add.audio('ascend');
		this.audioSuccess = game.add.audio('success');
		this.audioGood = game.add.audio('good');

		this.idxSub = null;				// index sub yg sedang ditampilkan, berguna untuk navigasi left / right
		this.arDispMain = [];			// array display main
		// this.arDispAcc = [];			// array display acc
		// this.arDispBottom = [];			// array display bottom
		// this.arDispDress = [];			// array display dress
		// this.arDispHair = [];			// array display hair
		// this.arDispJewel = [];			// array display jewel
		// this.arDispShoes = [];			// array display shoes
		// this.arDispTop = [];			// array display top
		this.arTampAcc = [];			// array tampil acc
		this.arTampBottom = [];			// array tampil bottom
		this.arTampDress = [];			// array tampil dress
		this.arTampHair = [];			// array tampil hair
		this.arTampJewel = [];			// array tampil jewel
		this.arTampShoes = [];			// array tampil shoes
		this.arTampTop = [];			// array tampil top

		this.arDispSub = [];			// array display sub

		this.jnsGame = 1;			// jns game 1 = dress, 2 = title
		this.flagPush = false;		// flag push tombol
		this.arItem = [];			// array untuk item jns game 2
		this.itemTitle = [
			0, 3, 1, 6, 2, 4, 5, 5, 0, 3, 5, 4
		];							// title pada tiap item yg ada
		this.arPicked = [];			// array untuk picked item
		this.arIdxPicked = [];		// array untuk index yg kepilih
		this.flagOut = false;	// penanda tutor & congrats akan out / close
		this.idxTitle = 0;


		this.bg = this.add.sprite(0, 0, 'bg_dress');
		this.bg.isStretch = true;
		this.gBG.add(this.bg);

		this.btnSound = new csound(game, this.gw*0.95, this.gh*0.03);
		this.btnSound.anchor.x = 1;

		this.btnHome = global.addButton(this.gw*0.05, this.btnSound.y, 'global/btn_home', this.onClick, this);

		this.gCont.add(this.btnSound);
		this.gCont.add(this.btnHome);

		this.body = global.addSprite(this.gw*0.3, this.gh*0.55, 'dress_ui/body');
		this.body.anchor.setTo(0.5, 0.5);
		this.body.scale.setTo(0.9, 0.9);
		this.gCont.add(this.body);

		this.genTampil();

		// this.panel = global.addSprite(this.gw*0.75, this.gh*0.5, 'dress_ui/pnl');
		this.panel = global.addSprite(this.gw, this.gh*0.5, 'dress_ui/pnl');
		this.panel.x += this.panel.width*0.5;
		this.panel.anchor.setTo(0.5, 0.5);
		this.panel.scale.setTo(0.8, 0.8);
		this.gCont.add(this.panel);

		if(csound.isPlaying)
			this.audioAscend.play();

		this.posYPicked = [
			this.body.y, this.body.y + this.body.height*0.175, this.body.y + this.body.height*0.35
		];

		var tween = game.add.tween(this.panel).to({x: this.gw*0.75}, 500, Phaser.Easing.Sinusoidal.Out, true);
		tween.onComplete.add(function() {
			this.gDisplay = this.add.group();
			this.gCont.add(this.gDisplay);

			this.genDispMain();
			this.genDispSub();

			this.btnReset = global.addButton(this.panel.x - this.panel.width*0.2, this.gh*0.85, 'dress_ui/btn_reset', this.onUIDown, this);
			this.btnReset.anchor.setTo(0.5, 0.5);
			this.btnReset.scale.setTo(0, 0);
			this.gCont.add(this.btnReset);

			game.add.tween(this.btnReset.scale).to({x: 1, y: 1}, 500, Phaser.Easing.Sinusoidal.Out, true);
			game.add.tween(this.btnReset).to({angle: 360}, 500, Phaser.Easing.Sinusoidal.Out, true);

			this.btnOk = global.addButton(this.panel.x + this.panel.width*0.2, this.btnReset.y, 'dress_ui/btn_ok', this.onUIDown, this);
			this.btnOk.anchor.setTo(0.5, 0.5);
			this.btnOk.scale.setTo(0, 0);
			this.gCont.add(this.btnOk);

			game.add.tween(this.btnOk.scale).to({x: 1, y: 1}, 500, Phaser.Easing.Sinusoidal.Out, true, 250);
			game.add.tween(this.btnOk).to({angle: 360}, 500, Phaser.Easing.Sinusoidal.Out, true, 250);

			this.btnClose = global.addButton(this.panel.x - this.panel.width*0.5, this.panel.y - this.panel.height*0.45, 'dress_ui/btn_close', this.onUIDown, this);
			this.btnClose.anchor.setTo(0.5, 0.5);
			this.btnClose.scale.setTo(0.8, 0.8);
			this.gCont.add(this.btnClose);
			this.btnClose.visible = false;

			this.gNav = this.add.group();
			this.gCont.add(this.gNav);

			this.btnLeft = global.addButton(this.panel.x - this.panel.width*0.2, this.panel.y + this.panel.height*0.4, 'dress_ui/btn_nav_left', this.onNavDown, this);
			this.btnLeft.anchor.setTo(0.5, 0.5);
			this.btnLeft.scale.setTo(0.8, 0.8);
			this.gNav.add(this.btnLeft);

			this.btnRight = global.addButton(this.panel.x + this.panel.width*0.2, this.btnLeft.y, 'dress_ui/btn_nav_right', this.onNavDown, this);
			this.btnRight.anchor.setTo(0.5, 0.5);
			this.btnRight.scale.setTo(0.8, 0.8);
			this.gNav.add(this.btnRight);
			this.gNav.visible = false;
		}, this);

		this.onResize();
	},

	onClick: function(obj)
	{
		global.clickbtn();
		this.state.start('cmainmenu');
	},

	chFlagPush: function(delay)
	{
		// trace("DELAY", delay);
		game.time.events.add(Phaser.Timer.SECOND*(delay*0.001), function() {
			this.flagPush = true;
		}, this);
	},

	onNavDown: function(obj)
	{
		if(!this.flagPush)
			return;

		global.clickbtn();
		
		obj.scale.setTo(0.7, 0.7);
		game.add.tween(obj.scale).to({x: 0.9, y: 0.9}, 100, Phaser.Easing.Linear.None)
			.to({x: 0.8, y: 0.8}, 50, Phaser.Easing.Linear.None)
			.start();

		if(this.jnsGame == 2) {

			this.flagPush = false;
			var delay = 0;
			var idx;
			if(this.gItem1.visible) {
				this.gItem2.visible = true;
				this.gItem1.visible = false;
				idx = 1;
			}
			else {
				this.gItem1.visible = true;
				this.gItem2.visible = false;
				idx = 0;	
			}
			for(var i=0;i<this.arItem[1].length;i++) {
				this.arItem[idx][i].scale.setTo(0, 0);
				game.add.tween(this.arItem[idx][i].scale).to({x: 0.8, y: 0.8}, 500, Phaser.Easing.Elastic.Out, true, delay);
				delay += 150;
			}
			this.chFlagPush(delay);
			return;
		}

		// jns game == 1 / dress up

		var idx = this.idxSub;
		var ls;
		var nw;

		for(var i=0;i<this.arDispSub[idx].length;i++) {
			if(this.arDispSub[idx][i].visible) {
				ls = i;
				if(Data.tipeQueen == 1 && idx == 5) {
					if(ls > 0) {
						ls = 3;
						for(var j=1;j<=3;j++) {
							this.arDispSub[idx][j].visible = false;
						}
					}
					else {
						this.arDispSub[idx][0].visible = false;	
					}
				}
				else {
					this.arDispSub[idx][i].visible = false;
				}
				break;
			}
		}

		if(obj == this.btnLeft) {

			if(ls <= 0) {
				if(Data.tipeQueen == 1 && idx == 5) {
					for(var i=1;i<=3;i++) {
						this.arDispSub[idx][i].visible = true;
					}
					return;
				}
				else
					nw = 3;
			}
			else {
				if(Data.tipeQueen == 1 && idx == 5) {
					this.arDispSub[idx][0].visible = true;
					return;
				}
				else
					nw = ls - 1;
			}
		}

		if(obj == this.btnRight) {
			if(ls >= 3) {
				if(Data.tipeQueen == 1 && idx == 5) {
					this.arDispSub[idx][0].visible = true;
					return;
				}
				else
					nw = 0;
			}
			else {
				if(Data.tipeQueen == 1 && idx == 5) {
					for(var i=1;i<=3;i++) {
						this.arDispSub[idx][i].visible = true;
					}
					return;
				}
				else
					nw = ls + 1;
			}
		}

		this.arDispSub[idx][nw].visible = true;
	},

	destroyPicked: function()
	{
		var delay = 0;
		for(var i=0;i<this.arPicked.length;i++) {
			var temp = this.arPicked[i];
			var tween = game.add.tween(temp.scale).to({x: 0, y: 0}, 500, Phaser.Easing.Elastic.In, true, delay);
			tween.onComplete.add(function() {
				this.destroy();
			}, temp);
			delay += 150;
			this.arPicked[i] = null;
		}

		this.arPicked = [];
		this.arIdxPicked = [];
	},

	onUIDown: function(obj)
	{
		if(!this.flagPush)
			return;

		global.clickbtn();

		var def = obj.scale.x;
		obj.scale.setTo(def-0.1, def-0.1);
		game.add.tween(obj.scale).to({x: def+0.1, y: def+0.1}, 100, Phaser.Easing.Linear.None)
			.to({x: def, y: def}, 50, Phaser.Easing.Linear.None)
			.start();

		if(obj == this.btnReset) {
			if(this.jnsGame == 2) {
				if(this.arPicked.length > 0) {
					// var delay = 0;
					// for(var i=0;i<this.arPicked.length;i++) {
					// 	var temp = this.arPicked[i];
					// 	var tween = game.add.tween(temp.scale).to({x: 0, y: 0}, 500, Phaser.Easing.Elastic.In, true, delay);
					// 	tween.onComplete.add(function() {
					// 		this.destroy();
					// 	}, temp);
					// 	delay += 150;
					// 	this.arPicked[i] = null;
					// }
					// this.arPicked = [];
					this.btnOk.visible = false;
					this.destroyPicked();
					game.time.events.add(Phaser.Timer.SECOND*0.5, function() {
						var ctrItem = 0;
						for(var i=0;i<this.arItem.length;i++) {
							for(var j=0;j<this.arItem[i].length;j++) {
								this.arItem[i][j].frameName = 'item/'+ctrItem;
								ctrItem++;
							}
						}
					}, this);
				}
				return;
			}

			// jns game == 1 / dressup
			for(var i=0;i<this.arTampHair.length;i++) {
				if(i < this.arTampHair.length-1)
					this.arTampHair[i].visible = false;
				else
					this.arTampHair[i].visible = true;
			}
			this.resetDress1(this.arTampDress);
			this.gTampilDress.visible = true;
			this.resetDress1(this.arTampBottom);
			this.gTampilBottom.visible = false;
			this.resetDress1(this.arTampTop);
			this.gTampilTop.visible = false;
			this.resetDress2(this.arTampJewel);
			this.resetDress2(this.arTampAcc);
			this.resetDress2(this.arTampShoes);

			this.btnClose.visible = false;
			if(this.idxSub != null)
				this['gDispSub_'+this.idxSub].visible = false;
			this.gMain.visible = true;
			this.gNav.visible = false;
		}

		if(obj == this.btnOk) {
			this.flagPush = false;

			if(this.jnsGame == 2) {
				var ran = game.rnd.integerInRange(0, 2);
				this.idxTitle = this.arPicked[ran].title;
				// game.time.events.add(Phaser.Timer.SECOND*1, this.genCongrats, this, title);
				this.destroyPicked();
				this.destroyItem();
				return;
			}

			for(var i=0;i<this.arDispMain.length;i++) {
				this.arDispMain[i].destroy();
				this.arDispMain[i] = null;
			}
			this.arDispMain = [];

			for(var i=0;i<this.arDispSub.length;i++) {
				for(var j=0;j<this.arDispSub[i].length;j++) {
					this.arDispSub[i][j].destroy();
					this.arDispSub[i][j] = null;
				}
			}
			this.arDispSub = [];
			this.gDisplay.destroy();

			this.jnsGame = 2;
			this.gNav.visible = true;
			this.genItemTitle();
			this.gPicked = this.add.group();
			this.gCont.add(this.gPicked);
			this.btnOk.visible = false;
			this.btnClose.destroy();
		}

		if(obj == this.btnClose) {
			for(var i=0;i<=6;i++) {
				if(this['gDispSub_'+i].visible) {
					this['gDispSub_'+i].visible = false;
				}
			}

			this.gMain.visible = true;
			var delay = 0;
			for(var i=0;i<this.arDispMain.length;i++) {
				this.arDispMain[i].scale.setTo(0, 0);
				game.add.tween(this.arDispMain[i].scale).to({x: 0.8, y: 0.8}, 500, Phaser.Easing.Elastic.Out, true, delay);
				delay += 150;
			}
			this.gNav.visible = false;
			obj.visible = false;
		}
	},

	genCongrats: function()
	{
		this.flagOut = false;
		this.slempang = global.addSprite(this.body.x + 20, this.body.y - this.body.height*0.14, 'slempang/'+this.idxTitle);
		this.slempang.anchor.setTo(0.5, 0.5);
		this.gCont.add(this.slempang);

		this.gCongrats = this.add.group();
		this.gCont.add(this.gCongrats);

		this.pnlCongrats = global.addSprite(this.gw*0.5, this.gh*0.5, 'dress_ui/pnl_text');
		this.pnlCongrats.anchor.setTo(0.5, 0.5);
		this.gCongrats.add(this.pnlCongrats);

		this.setPivot(this.gCongrats, this.pnlCongrats);

		this.txtCongrats = global.addText(this.pnlCongrats.x, this.pnlCongrats.y - this.pnlCongrats.height*0.37, global._t('congrats'), 36, 'Chango');
		// this.txtTutor.fontWeight = 900;
		this.txtCongrats.anchor.setTo(0.5, 0);
		this.txtCongrats.align = 'center';
		this.txtCongrats.fill = "#FF6EE4";
		this.txtCongrats.stroke = "#FFFFFF";
		this.txtCongrats.strokeThickness = 3;
		this.gCongrats.add(this.txtCongrats);

		this.congrats = global.addSprite(this.pnlCongrats.x, this.pnlCongrats.y + this.pnlCongrats.height*0.15, 'title/'+this.idxTitle);
		this.congrats.anchor.setTo(0.5, 0.5);
		this.gCongrats.add(this.congrats);

		if(csound.isPlaying)
			this.audioSuccess.play();

		this.gCongrats.scale.setTo(0, 0);
		var tween = game.add.tween(this.gCongrats.scale).to({x: 1, y: 1}, 1000, Phaser.Easing.Elastic.Out, true);
		tween.onComplete.add(function() {
			this.btnOkCongrats = global.addSprite(this.pnlCongrats.x, this.pnlCongrats.y + this.pnlCongrats.height*0.5, 'dress_ui/btn_ok');
			this.btnOkCongrats.anchor.setTo(0.5, 0.5);
			this.gCongrats.add(this.btnOkCongrats);
			this.btnOkCongrats.inputEnabled = true;
			this.btnOkCongrats.events.onInputUp.add(function() {
				if(this.flagOut)
					return;
				global.clickbtn();
				this.flagOut = true;
				var tween2 = game.add.tween(this.gCongrats.scale).to({x: 0, y: 0}, 1000, Phaser.Easing.Elastic.In, true);
				tween2.onComplete.add(function() {
					this.pnlCongrats.destroy();
					this.txtCongrats.destroy();
					this.btnOkCongrats.destroy();
					this.gCongrats.destroy();
					this.genFinish();
					// this.flagPush = true;
				}, this);
			}, this);
		}, this);
	},

	genFinish: function()
	{
		this.gFinish = this.add.group();
		this.gCont.add(this.gFinish);

		// this.pnlFinish = global.addSprite(this.gw*0.75, this.gh*0.35, 'dress_ui/pnl_finish');
		this.pnlFinish = global.addSprite(this.gw*0.75, 0, 'dress_ui/pnl_finish');
		this.pnlFinish.y -= this.pnlFinish.height*0.5;
		this.pnlFinish.anchor.setTo(0.5, 0.5);
		this.gFinish.add(this.pnlFinish);

		this.setPivot(this.gFinish, this.pnlFinish);

		this.perfect = global.addSprite(this.pnlFinish.x, this.pnlFinish.y - this.pnlFinish.height*0.2, 'dress_ui/txt_perfect');
		this.perfect.anchor.setTo(0.5, 0.5);
		this.gFinish.add(this.perfect);

		this.txtFinish = global.addText(this.pnlFinish.x, this.pnlFinish.y - this.pnlFinish.height*0.05, global._t('finish'), 34, 'Alegreya Sans');
		this.txtFinish.anchor.setTo(0.5, 0);
		this.txtFinish.align = 'center';
		// this.txtFinish.fill = "#FF6EE4";
		// this.txtFinish.stroke = "#FFFFFF";
		// this.txtFinish.strokeThickness = 3;
		this.gFinish.add(this.txtFinish);

		var tween = game.add.tween(this.gFinish).to({y: this.gh*0.35}, 500, Phaser.Easing.Sinusoidal.Out, true);
		tween.onComplete.add(function() {
			this.btnPlay = global.addButton(this.pnlFinish.x, this.pnlFinish.y + this.pnlFinish.height*0.5, 'dress_ui/btn_play', this.onFinishDown, this);
			this.btnPlay.scale.setTo(0, 0);
			this.btnPlay.anchor.setTo(0.5, 0.5);
			this.gFinish.add(this.btnPlay);
			game.add.tween(this.btnPlay.scale).to({x: 1, y: 1}, 500, Phaser.Easing.Elastic.Out, true);

			this.btnHome.scale.setTo(0, 0);
			this.btnHome.anchor.setTo(0.5, 0.5);

			this.btnHome.x = this.gw*0.65;
			this.btnHome.y = this.gh*0.65;
			game.add.tween(this.btnHome.scale).to({x: 1, y: 1}, 500, Phaser.Easing.Elastic.Out, true, 250);

			_A.win(1, 100);
		}, this);
	},

	onFinishDown: function(obj)
	{
		global.clickbtn();
		if(obj == this.btnPlay) {
			this.state.start('ckuis');
		}

		if(obj == this.btnMore) {
			window.open('http://funnyhousegames.com', '_blank');
		}
	},

	destroyItem: function(title)
	{
		var idx;
		var nidx;
		if(this.gItem1.visible) {
			idx = 0;
			nidx = 1;
		}
		else {
			idx = 1;
			nidx = 0;
		}

		var delay = 0;
		for(var i=0;i<this.arItem[idx].length;i++) {
			var temp = this.arItem[idx][i];
			var tween = game.add.tween(temp.scale).to({x: 0, y: 0}, 500, Phaser.Easing.Elastic.In, true, delay);
			tween.onComplete.add(function() {
				this.destroy();
			}, temp);
			delay += 150;
			this.arItem[idx][i] = null;
		}

		for(var i=0;i<this.arItem[nidx].length;i++) {
			this.arItem[nidx][i].destroy();
			this.arItem[nidx][i] = null;
		}

		game.time.events.add(Phaser.Timer.SECOND*1.15, function() {
			this.gItem1.destroy();
			this.gItem2.destroy();
			game.add.tween(this.btnLeft.scale).to({x: 0, y: 0}, 500, Phaser.Easing.Elastic.In, true);
			game.add.tween(this.btnRight.scale).to({x: 0, y: 0}, 500, Phaser.Easing.Elastic.In, true);
			game.add.tween(this.btnReset.scale).to({x: 0, y: 0}, 500, Phaser.Easing.Elastic.In, true);
			game.add.tween(this.btnOk.scale).to({x: 0, y: 0}, 500, Phaser.Easing.Elastic.In, true);
			var tween = game.add.tween(this.panel).to({x: this.gw + this.panel.height*0.5}, 500, Phaser.Easing.Sinusoidal.In, true, 500);
			tween.onComplete.add(function() {
				this.btnLeft.destroy();
				this.btnRight.destroy();
				this.btnReset.destroy();
				this.btnOk.destroy();
				this.panel.destroy();
				this.gDisplay.destroy();
				this.genCongrats();
			}, this);
		}, this);
	},

	genItemTitle: function()
	{
		this.gItem1 = this.add.group();
		this.gItem2 = this.add.group();

		this.gCont.add(this.gItem1);
		this.gCont.add(this.gItem2);

		var pos = [
			{x: this.panel.x - this.panel.width*0.22, y: this.panel.y - this.panel.height*0.25},
			{x: this.panel.x + this.panel.width*0.22, y: this.panel.y - this.panel.height*0.25},
			{x: this.panel.x - this.panel.width*0.22, y: this.panel.y - this.panel.height*0.015},
			{x: this.panel.x + this.panel.width*0.22, y: this.panel.y - this.panel.height*0.015},
			{x: this.panel.x - this.panel.width*0.22, y: this.panel.y + this.panel.height*0.22},
			{x: this.panel.x + this.panel.width*0.22, y: this.panel.y + this.panel.height*0.22},
		];

		var ctrItem = 0;
		var delay = 0;
		for(var i=0;i<=1;i++) {
			this.arItem.push([]);
			for(var j=0;j<=5;j++) {
				// var item = global.addButton(pos[j].x, pos[j].y, 'item/'+ctrItem, this.onItemDown, this);
				var item = global.addSprite(pos[j].x, pos[j].y, 'item/'+ctrItem);
				item.anchor.setTo(0.5, 0.5);
				item.idx = ctrItem;
				item.title = this.itemTitle[ctrItem];
				this['gItem'+(i+1)].add(item);
				this.arItem[this.arItem.length-1].push(item);
				item.inputEnabled = true;
				item.events.onInputDown.add(this.onItemDown, this);
				if(i == 0) {
					item.scale.setTo(0, 0);
					game.add.tween(item.scale).to({x: 0.8, y: 0.8}, 500, Phaser.Easing.Elastic.Out, true, delay);
					delay += 150;
				}
				else
					item.scale.setTo(0.8, 0.8);
				ctrItem++;
			}
		}
		this.gItem2.visible = false;
		// this.chFlagPush(delay);
		this.genTutorItem();
	},

	genTutorItem: function()
	{
		this.gTutorItem = this.add.group();
		this.gCont.add(this.gTutorItem);

		this.pnlItem = global.addSprite(this.gw*0.5, this.gh*0.5, 'dress_ui/pnl_text');
		this.pnlItem.anchor.setTo(0.5, 0.5);
		this.gTutorItem.add(this.pnlItem);

		this.setPivot(this.gTutorItem, this.pnlItem);

		this.txtTutor = global.addText(this.pnlItem.x, this.pnlItem.y, global._t('tutor_item'), 48, 'Chango');
		// this.txtTutor.fontWeight = 900;
		this.txtTutor.anchor.setTo(0.5, 0.5);
		this.txtTutor.align = 'center';
		this.txtTutor.fill = "#FF6EE4";
		this.txtTutor.stroke = "#FFFFFF";
		this.txtTutor.strokeThickness = 3;
		this.gTutorItem.add(this.txtTutor);

		this.gTutorItem.scale.setTo(0, 0);

		if(csound.isPlaying)
			this.audioGood.play();

		var tween = game.add.tween(this.gTutorItem.scale).to({x: 1, y: 1}, 1000, Phaser.Easing.Elastic.Out, true);
		tween.onComplete.add(function() {
			this.btnOkTutor = global.addSprite(this.pnlItem.x, this.pnlItem.y + this.pnlItem.height*0.5, 'dress_ui/btn_ok');
			this.btnOkTutor.anchor.setTo(0.5, 0.5);
			this.gTutorItem.add(this.btnOkTutor);
			this.btnOkTutor.inputEnabled = true;
			this.btnOkTutor.events.onInputUp.add(function() {
				if(this.flagOut)
					return;

				global.clickbtn();
				this.flagOut = true;
				var tween2 = game.add.tween(this.gTutorItem.scale).to({x: 0, y: 0}, 1000, Phaser.Easing.Elastic.In, true);
				tween2.onComplete.add(function() {
					this.pnlItem.destroy();
					this.txtTutor.destroy();
					this.btnOkTutor.destroy();
					this.gTutorItem.destroy();
					this.flagPush = true;
				}, this);
			}, this);
		}, this);
	},

	onItemDown: function(obj)
	{
		if(!this.flagPush)
			return;

		if(this.arPicked.length >= 3)
			return;

		if(this.arIdxPicked.length > 0) {
			for(var i=0;i<this.arIdxPicked.length;i++) {
				if(this.arIdxPicked[i] == obj.idx) {
					return;
					break;
				}
			}
		}

		global.clickbtn();
		obj.scale.setTo(0.7, 0.7);
		game.add.tween(obj.scale).to({x: 0.9, y: 0.9}, 150, Phaser.Easing.Linear.None)
			.to({x: 0.8, y: 0.8}, 100, Phaser.Easing.Linear.None)
			.start();

		var pick = global.addSprite(this.body.x, this.posYPicked[this.arPicked.length], 'picked/'+obj.idx);
		this.arIdxPicked.push(obj.idx);
		pick.anchor.setTo(0.5, 0.5);
		// pick.scale.setTo(0.8, 0.8);
		pick.scale.setTo(0, 0);
		pick.title = obj.title;
		// trace("PICK TITLE", pick.title);
		this.arPicked.push(pick);
		this.gPicked.add(pick);
		game.add.tween(pick.scale).to({x: 0.8, y: 0.8}, 500, Phaser.Easing.Elastic.Out, true);

		obj.frameName = 'item/'+obj.idx+'_off';

		if(this.arPicked.length >= 3)
			this.btnOk.visible = true;
	},

	resetDress1: function(ar)
	{
		for(var i=0;i<ar.length;i++) {
			if(i > 0)
				ar[i].visible = false;
			else
				ar[i].visible = true;
		}
	},

	resetDress2: function(ar)
	{
		for(var i=0;i<ar.length;i++) {
			ar[i].visible = false;
		}
	},

	genDispSub: function()
	{
		var tipe;
		if(Data.tipeQueen == 0)
			tipe = 'g';		// good
		else
			tipe = 'b';		// bad

		var dt1 = [
			{str: 'disp_hair/'+tipe+'_', link: this.gTampilHair},
			{str: 'disp_dress/'+tipe+'_', link: this.gTampilDress},
			{str: 'disp_top/'+tipe+'_', link: this.gTampilTop},
			{str: 'disp_bottom/'+tipe+'_', link: this.tamp_bottom},
			{str: 'disp_jewel/'+tipe+'_', link: this.gTampilJewel},
			{str: 'disp_acc/'+tipe+'_', link: this.gTampilAcc},
			{str: 'disp_shoes/'+tipe+'_', link: this.gTampilShoes},
		];

		var dt2, dt3;

		if(tipe == 'g') {
			dt2 = [
				{x: this.panel.x, y: this.panel.y - this.panel.height*0.3},
				{x: this.panel.x, y: this.panel.y - this.panel.height*0.15},
				{x: this.panel.x, y: this.panel.y + this.panel.height*0.05},
				{x: this.panel.x, y: this.panel.y + this.panel.height*0.25},
			];

			dt3 = [
				{x: this.panel.x + this.panel.width*0.15, y: this.panel.y - this.panel.height*0.3},
				{x: this.panel.x - this.panel.width*0.15, y: this.panel.y - this.panel.height*0.15},
				{x: this.panel.x + this.panel.width*0.2, y: this.panel.y + this.panel.height*0.05},
				{x: this.panel.x - this.panel.width*0.2, y: this.panel.y + this.panel.height*0.2},
			];
		}
		else {
			dt2 = [
				{x: this.panel.x + this.panel.width*0.15, y: this.panel.y - this.panel.height*0.25},
				{x: this.panel.x - this.panel.width*0.15, y: this.panel.y - this.panel.height*0.15},
				{x: this.panel.x, y: this.panel.y + this.panel.height*0.1},
				{x: this.panel.x, y: this.panel.y + this.panel.height*0.25},
			];

			dt3 = [
				{x: this.panel.x, y: this.panel.y},
				{x: this.panel.x, y: this.panel.y - this.panel.height*0.25},
				{x: this.panel.x, y: this.panel.y},
				{x: this.panel.x, y: this.panel.y + this.panel.height*0.25}
			];
		}

		for(var i=0;i<=6;i++) {
			this['gDispSub_'+i] = this.add.group();
			this.gDisplay.add(this['gDispSub_'+i]);

			this.setPivot(this['gDispSub_'+i], this.panel);

			this.arDispSub.push([]);

			for(var j=0;j<=3;j++) {
				var obj;
				if(i == 4)
					obj = global.addButton(dt2[j].x, dt2[j].y, dt1[i].str+j, this.onSubDown, this);
				else if(i == 5)
					obj = global.addButton(dt3[j].x, dt3[j].y, dt1[i].str+j, this.onSubDown, this);
				else
					obj = global.addButton(this.panel.x, this.panel.y, dt1[i].str+j, this.onSubDown, this);
				obj.anchor.setTo(0.5, 0.5);
				obj.scale.setTo(0.8, 0.8);
				obj.idx = j;
				obj.link = dt1[i].link;
				this['gDispSub_'+i].add(obj);
				// dt1[i].ar.push(obj);
				this.arDispSub[this.arDispSub.length-1].push(obj);
				if(i == 0 || i == 1 || i == 2 || i == 3 || i == 6) {
					if(j > 0)
						obj.visible = false;
				}
				else if(i == 5) {
					if(tipe == 'b') {
						if(j > 0)
							obj.visible = false;
					}
				}
			}

			this['gDispSub_'+i].visible = false;
		}
	},

	onSubDown: function(obj)
	{
		global.clickbtn();
		var idx = this.idxSub;
		var dt;
		// var ls;
		if(idx == 0) {
			dt = this.checkTampil1(this.arTampHair, obj.idx); 
			if(dt._s) {
				this.arTampHair[this.arTampHair.length-1].visible = true;
				this.arTampHair[obj.idx].visible = false;
			}
			else {
				this.arTampHair[obj.idx].visible = true;	
				this.arTampHair[dt._l].visible = false;	
			}
		}
		else if(idx == 1) {
			if(!this.gTampilDress.visible)
				this.gTampilDress.visible = true;
			if(this.gTampilTop.visible)
				this.gTampilTop.visible = false;
			if(this.gTampilBottom.visible)
				this.gTampilBottom.visible = false;

			dt = this.checkTampil2(this.arTampDress, obj.idx);
			if(!dt._s) {
				this.arTampDress[obj.idx].visible = true;
				this.arTampDress[dt._l].visible = false;	
			}
		}	
		else if(idx == 2) {
			if(this.gTampilDress.visible)
				this.gTampilDress.visible = false;
			if(!this.gTampilBottom.visible)
				this.gTampilBottom.visible = true;
			if(!this.gTampilTop.visible)
				this.gTampilTop.visible = true;

			dt = this.checkTampil2(this.arTampTop, obj.idx);
			if(!dt._s) {
				this.arTampTop[obj.idx].visible = true;
				this.arTampTop[dt._l].visible = false;	
			}
		}
		else if(idx == 3) {
			if(this.gTampilDress.visible)
				this.gTampilDress.visible = false;
			if(!this.gTampilBottom.visible)
				this.gTampilBottom.visible = true;
			if(!this.gTampilTop.visible)
				this.gTampilTop.visible = true;

			dt = this.checkTampil2(this.arTampBottom, obj.idx);
			if(!dt._s) {
				this.arTampBottom[obj.idx].visible = true;
				this.arTampBottom[dt._l].visible = false;	
			}
		}
		else if(idx == 4) {
			if(this.arTampJewel[obj.idx].visible) {
				this.arTampJewel[obj.idx].visible = false;
			}
			else {
				var awal;
				var akhir;
				if(obj.idx == 0 || obj.idx == 1) {
					awal = 0;
					akhir = 1;
				}
				else {
					awal = 2;
					akhir = 3;
				}
				for(var _a=awal;_a<=akhir;_a++) {
					this.arTampJewel[_a].visible = false;
				}
				this.arTampJewel[obj.idx].visible = true;
			}
		}
		else if(idx == 5) {
			if(this.arTampAcc[obj.idx].visible) {
				this.arTampAcc[obj.idx].visible = false;
			}
			else {
				if(Data.tipeQueen == 0) {
					var awal;
					var akhir;
					if(obj.idx == 0 || obj.idx == 1) {
						awal = 0;
						akhir = 1;
					}
					else {
						awal = 2;
						akhir = 3;
					}
					for(var _a=awal;_a<=akhir;_a++) {
						this.arTampAcc[_a].visible = false;
					}
					this.arTampAcc[obj.idx].visible = true;
				}
				else {
					if(obj.idx == 1 || obj.idx == 3) {
						this.arTampAcc[1].visible = false;
						this.arTampAcc[3].visible = false;
					}
					this.arTampAcc[obj.idx].visible = true;
				}
			}
		}
		else if(idx == 6) {
			dt = this.checkTampil2(this.arTampShoes, obj.idx);
			if(dt._s) {
				// this.arTampShoes[this.arTampShoes.length-1].visible = true;
				this.arTampShoes[obj.idx].visible = false;
			}
			else {
				this.arTampShoes[obj.idx].visible = true;
				if(dt._l != null)
					this.arTampShoes[dt._l].visible = false;
			}
		}
	},

	checkTampil2: function(arrayRef, idx)
	{
		var sama = false;
		var ls;
		for(var i=0;i<arrayRef.length;i++) {
			if(arrayRef[i].visible) {
				if(i == idx) {
					sama = true;
				}
				else
					ls = i;
					
				break;
			}
		}

		return {_s: sama, _l: ls};
	},

	checkTampil1: function(arrayRef, idx)
	{
		var sama = false;
		var ls;
		for(var i=0;i<arrayRef.length;i++) {
			if(arrayRef[i].visible) {
				if(i == idx && i != arrayRef.length-1) {
					sama = true;
				}
				else
					ls = i;
					
				break;
			}
		}

		return {_s: sama, _l: ls};
	},

	genDispMain: function()
	{
		this.gMain = this.add.group();
		this.gDisplay.add(this.gMain);
		this.setPivot(this.gMain, this.panel);

		var pos = [
			{x: this.panel.x - this.panel.width*0.2, y: this.panel.y - this.panel.height*0.32},
			{x: this.panel.x + this.panel.width*0.2, y: this.panel.y - this.panel.height*0.32},
			{x: this.panel.x - this.panel.width*0.2, y: this.panel.y - this.panel.height*0.11},
			{x: this.panel.x + this.panel.width*0.2, y: this.panel.y - this.panel.height*0.11},
			{x: this.panel.x - this.panel.width*0.2, y: this.panel.y + this.panel.height*0.11},
			{x: this.panel.x + this.panel.width*0.2, y: this.panel.y + this.panel.height*0.11},
			{x: this.panel.x, y: this.panel.y + this.panel.height*0.32},
		];

		var delay = 0;
		for(var i=0;i<pos.length;i++) {
			var main = global.addButton(pos[i].x, pos[i].y, 'dress_ui/main_'+i, this.onMainDown, this);
			main.anchor.setTo(0.5, 0.5);
			// main.scale.setTo(0.8, 0.8);
			main.scale.setTo(0, 0);
			main.idx = i;
			game.add.tween(main.scale).to({x: 0.8, y: 0.8}, 500, Phaser.Easing.Elastic.Out, true, delay);
			this.gMain.add(main);
			this.arDispMain.push(main);
			delay += 150;
		}

		this.chFlagPush(delay);
	},

	onMainDown: function(obj)
	{
		if(!this.flagPush)
			return;

		global.clickbtn();
		this.flagPush = false;
		obj.scale.setTo(0.7, 0.7);

		var tween = game.add.tween(obj.scale).to({x: 0.9, y: 0.9}, 150, Phaser.Easing.Linear.None)
			.to({x: 0.8, y: 0.8}, 100, Phaser.Easing.Linear.None)
			.start();
		// trace("Main DOWN", obj.idx);

		tween.onComplete.add(function() {
			this.gMain.visible = false;
			this['gDispSub_'+obj.idx].visible = true;
			this.btnClose.visible = true;
			if(obj.idx != 4) {
				if(obj.idx == 5) {
					if(Data.tipeQueen == 1) {
						this.gNav.visible = true;
					}
				}
				else {
					this.gNav.visible = true;
				}
			}

			this.idxSub = obj.idx;
			this.flagPush = true;
		}, this);
	},

	setPivot: function(obj, ref)
	{
		obj.pivot.setTo(ref.x, ref.y);
		obj.x = ref.x;
		obj.y = ref.y;
	},

	genTampil: function()
	{
		this.gTampil = this.add.group();
		this.gCont.add(this.gTampil);

		this.gTampilBack = this.add.group();		// paling back
		this.gTampilHair = this.add.group();
		this.gTampilJewel = this.add.group();
		this.gTampilAcc = this.add.group();
		this.gTampilDress = this.add.group();
		this.gTampilTop = this.add.group();
		this.gTampilBottom = this.add.group();
		this.gTampilShoes = this.add.group();

		this.gTampil.add(this.gTampilBack);
		this.gTampil.add(this.gTampilShoes);
		this.gTampil.add(this.gTampilBottom);
		this.gTampil.add(this.gTampilTop);
		this.gTampil.add(this.gTampilDress);
		this.gTampil.add(this.gTampilHair);
		this.gTampil.add(this.gTampilAcc);
		this.gTampil.add(this.gTampilJewel);

		var tipe;
		if(Data.tipeQueen == 0)
			tipe = 'g';		// good
		else
			tipe = 'b';		// bad

		for(var i=0;i<=4;i++) {
			if(i < 4)
				var hair = global.addSprite(this.body.x, this.body.y - this.body.height*0.34, 'tamp_hair/'+tipe+'_'+i);
			else
				var hair = global.addSprite(this.body.x, this.body.y - this.body.height*0.34, 'tamp_hair/default');
			hair.anchor.setTo(0.5, 0.5);
			this.gTampilHair.add(hair);
			this.arTampHair.push(hair);

			hair.scale.setTo(0.9, 0.9);		// test

			if(i < 4)
			// if(i != 0)
				hair.visible = false;
		}


		var dt = [
			{x: this.body.x - 4, y: this.body.y - this.body.height*0.33, str: 'tamp_jewel/'+tipe+'_', grp: this.gTampilJewel, ar: this.arTampJewel},
			{x: this.body.x + 20, y: this.body.y + this.body.height*0.09, str: 'tamp_dress/'+tipe+'_', grp: this.gTampilDress, ar: this.arTampDress},
			{x: this.body.x, y: this.body.y - 13, str: 'tamp_acc/'+tipe+'_', grp: this.gTampilAcc, ar: this.arTampAcc},
			{x: this.body.x - 5, y: this.body.y - this.body.height*0.185, str: 'tamp_top/'+tipe+'_', grp: this.gTampilTop, ar: this.arTampTop},
			{x: this.body.x + 18, y: this.body.y + this.body.height*0.19, str: 'tamp_bottom/'+tipe+'_', grp: this.gTampilBottom, ar: this.arTampBottom},
			{x: this.body.x, y: this.body.y + this.body.height*0.447, str: 'tamp_shoes/'+tipe+'_', grp: this.gTampilShoes, ar: this.arTampShoes},
		];

		for(var i=0;i<dt.length;i++) {
			for(var j=0;j<=3;j++) {
				var obj = global.addSprite(dt[i].x, dt[i].y, dt[i].str+j);
				obj.anchor.setTo(0.5, 0.5);
				obj.idx = j;
				if(tipe == 'b' && i == 2 && j == 0) {
					this.gTampilBack.add(obj);
				}
				else {
					dt[i].grp.add(obj);
				}
				dt[i].ar.push(obj);
				if(i == 1 || i == 3 || i == 4) {
					if(j  == 0)
						obj.visible = true;
					else
						obj.visible = false;
				}
				else
					obj.visible = false;

				obj.scale.setTo(0.9, 0.9);		// test
			}
		}

		this.gTampilBottom.visible = false;
		this.gTampilTop.visible = false;
	},

	update: function()
	{
		BaseState.prototype.update.call(this);
	},
}, BaseState);