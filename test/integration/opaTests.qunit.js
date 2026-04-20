/* global QUnit */
QUnit.config.autostart = false;

sap.ui.require(["shopping/test/integration/AllJourneys"
], function () {
	QUnit.start();
});
