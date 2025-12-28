/*
 * State management - localStorage persistence
 */

var StateManager = (function() {
	var STORAGE_KEY = "tm-scoreboard-state";

	function createDefaultContestant(image) {
		return {
			image: image || "./images/blank.jpg",
			score: 0,
			oldScore: 0
		};
	}

	function createDefaultState(numContestants) {
		var contestants = [];
		for (var i = 0; i < (numContestants || 5); i++) {
			contestants.push(createDefaultContestant());
		}
		return {
			locked: false,
			contestants: contestants
		};
	}

	function save(locked, contestants) {
		var state = {
			locked: locked,
			contestants: contestants.map(function(con) {
				return {
					image: con.image,
					score: con.score,
					oldScore: con.oldScore
				};
			})
		};
		try {
			localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
		} catch (e) {
			// localStorage may not be available
		}
	}

	function load() {
		try {
			var stored = localStorage.getItem(STORAGE_KEY);
			if (stored) {
				var state = JSON.parse(stored);
				if (state.contestants && state.contestants.length > 0) {
					return {
						locked: state.locked || false,
						contestants: state.contestants.map(function(con) {
							return {
								image: con.image || "./images/blank.jpg",
								score: con.score || 0,
								oldScore: con.oldScore || 0
							};
						})
					};
				}
			}
		} catch (e) {
			// localStorage may not be available or data corrupted
		}
		return null;
	}

	function clear() {
		try {
			localStorage.removeItem(STORAGE_KEY);
		} catch (e) {}
	}

	return {
		save: save,
		load: load,
		clear: clear,
		createDefaultState: createDefaultState,
		createDefaultContestant: createDefaultContestant
	};
})();
