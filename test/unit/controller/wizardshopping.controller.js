/*global QUnit*/

sap.ui.define([
	"shopping/controller/wizardshopping.controller"
], function (Controller) {
	"use strict";

	QUnit.module("wizardshopping Controller");

	QUnit.test("I should test the wizardshopping controller", function (assert) {
		var oAppController = new Controller();
		oAppController.onInit();
		assert.ok(oAppController);
	});

});
