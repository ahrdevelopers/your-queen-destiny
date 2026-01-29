
BasicGame.Preloader = function (game) {
	this.background = null;
	this.preloadBar = null;
	this.ready = false;
};



BasicGame.Preloader.prototype = {

	preload: function () {

		Asset.png('loading_bar');
		game.load.onFileComplete.add(this.fileComplete, this);
	},

	fileComplete: function(progress, cacheKey, success, totalLoaded, totalFiles) {
		trace("CPRELOADER FILE COMPLETE");
	    //this.text.setText("File Complete: " + progress + "% - " + totalLoaded + " out of " + totalFiles);
	    if (this.loading_hati == null){
	        this.loading_hati = game.add.sprite(0,0,'loading_bar'); 
	        this.loading_hati.x = BasicGame.viewWidth/2-this.loading_hati.width/2;       
	        this.loading_hati.y = BasicGame.viewY + BasicGame.viewHeight/2;
	        //this.loading_hati.anchor.set(0,0.5);

	        this.text_wait = game.add.text( this.loading_hati.x+this.loading_hati.width/2,this.loading_hati.y-25, "loading..", {
	            font:"31px Times New Roman", fill:"#FFFFFF",fontWeight:"bold", align:"center"});  
	        this.text_wait.anchor.set(0.5);

	        this.text_loading = game.add.text( this.loading_hati.x+this.loading_hati.width/2,this.loading_hati.y+this.loading_hati.height+25, progress+"%", {
	            font:"31px Times New Roman", fill:"#FFFFFF",fontWeight:"bold", align:"center"});  
	        this.text_loading.anchor.set(0.5);

	        this.loading_hati.temp_width = this.loading_hati.width;
	        this.loading_hati.width = 0;
	    }

	    this.loading_hati.width = this.loading_hati.temp_width * (progress/100)
	    this.text_loading.setText(progress+"%")
	    if (progress == 100){
	    	this.text_loading.destroy();
	    	this.text_wait.destroy();
	    	this.loading_hati.destroy();
	    	this.loading_hati = null;
			game.load.onFileComplete.remove(this.fileComplete, this);
	    }
	},

	create: function () {
		//this.preloadBar.cropEnabled = false;
		trace("CREATE CPRELOADER");
		// this.abc = "asdf";
		// this.$parent.prototype.create.apply(this);
		
		dataku.music = game.add.audio("bgm",0.0,true);
        dataku.music.play();    

		this.ready = true;
		// this.state.start('cmainmenu');
		// this.state.start('cstep3');	// hack
		// this.state.start('ctasklist');	// hack
		//global.init();
	},

	update: function () {
		if (global.webFontReady && this.ready == true)
		{
			this.ready = false;
			this.state.start('cmainmenu');
			// this.state.start('ckuis');
			// this.state.start('cdress');
		}
		// trace("update");
		// if (this.cache.isSoundDecoded('bgm') && this.ready == false)
		// {
		// 	this.ready = true;
		// 	this.state.start('cmainmenu');
		// }

	}

};
