BaseState = function(game)	{
}

BaseState.prototype = {
	init: function() {
		this.gw = BasicGame.gameWidth;
		this.gh = BasicGame.gameHeight;
		this.centerX = this.gw*0.5;
		this.centerY = this.gh*0.5;
		this.nm = "BaseState";
	},
	preload: function () {
		game.load.onFileComplete.add(this.fileComplete, this);
	},

	fileComplete: function(progress, cacheKey, success, totalLoaded, totalFiles) {
		trace("FILE COMPLETE:",progress,cacheKey,success,totalLoaded,totalFiles, this.bg_loader);
	    if (!this.bg_loader){
	    	trace("masuk bg loader create");
	    	this.gw = BasicGame.gameWidth;
			this.gh = BasicGame.gameHeight;
			this.centerX = this.gw*0.5;
			this.centerY = this.gh*0.5;
	    	
	    	this.bg_loader = game.add.sprite(0, 0, "bg_loading");
	    	this.bg_loader.stretch(game.world.width, game.world.height);

	    	this.gPreloader = game.add.group();

	    	this.loading_icon = global.addSprite(this.centerX, this.centerY, "global/loading_icon");
	    	this.loading_icon.anchor.setTo(0.5,0.5);

	    	this.loading_progress = global.addSprite(this.centerX, this.centerY + this.loading_icon.height*0.5 +50, "global/loading_progress");
	    	this.loading_progress.anchor.setTo(0.5,0.5);

	    	this.gPreloader.add(this.loading_icon);
	    	this.gPreloader.add(this.loading_progress);


	        this.loading_text = game.add.text( this.loading_progress.x,this.loading_progress.y, progress+"%", {
	            font:"31px Times New Roman", fill:"#FFFFFF",fontWeight:"bold", align:"center"});
	        this.loading_text.anchor.set(0.5);
	        this.gPreloader.add(this.loading_text);

	    }

	    this.loading_text.setText(progress+"%")
	    this.loading_text.x = this.loading_progress.x;
	    this.loading_text.y = this.loading_progress.y;
	    if (progress == 100){
	    	trace("FILE COMPLETE LOADING");
	    	this.bg_loader.destroy();
	    	this.loading_progress.destroy();
	    	this.loading_text.destroy();
	    	this.loading_icon.destroy();
	    	this.gPreloader.destroy();
			game.load.onFileComplete.remove(this.fileComplete, this);
	    }
	},

	create: function() {
		this.gBG = game.add.group();
		this.gCont = game.add.group();
		this.gFG = game.add.group();
	},
	loadUpdate: function() {
		// trace("loadUpdate");
		if (this.loading_progress)
			this.loading_progress.angle+=5;
	},
	update: function() {
		// trace("update");
		if (this.loading_progress) 
			this.loading_progress.angle+=5;
	},
	shutdown: function() {

	},
	onResize: function() {
		global.init();
		var isLandscape = (global.viewHeight < global.viewWidth);
		if  (isLandscape != global.landscape) {
			// incorrect orientation
			document.getElementById('orientation').style.display = 'block';
		}
		else {
			// correct orientation
			document.getElementById('orientation').style.display = 'none';
		}

		if (this.gPreloader){
			this.gPreloader.fitToCenter(BasicGame.gameWidth, BasicGame.gameHeight, global.viewWidth, global.viewHeight);
		}
		if (this.gCont){
			this.gCont.fitToCenter(BasicGame.gameWidth, BasicGame.gameHeight, global.viewWidth, global.viewHeight);
			trace("SCALE GCONT",this.gCont.scale.x, this.gCont.scale.y);
		}
		if (this.bg){
			if (this.bg.isStretch)
				this.bg.stretch(this.world.width, this.world.height);
		}
		if (this.gFG){
			this.gFG.fitToCenter(BasicGame.gameWidth, BasicGame.gameHeight, global.viewWidth, global.viewHeight);
		}
	},
};