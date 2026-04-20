sap.ui.define([
"sap/ui/core/mvc/Controller",
"sap/ui/model/json/JSONModel",
"sap/m/MessageToast"
], function (Controller, JSONModel, MessageToast) {
"use strict";

return Controller.extend("shopping.controller.wizardshopping", {

onInit: function () {

var oData = {
name: "",
email: "",
phone: "",
street: "",
city: "",
state: "",
pincode: "",
paymentMode: ""
};

var oModel = new JSONModel(oData);

this.getView().setModel(oModel);

},

onValidateStep1: function () {

var name = this.byId("_IDGenInput").getValue();
var email = this.byId("_IDGenInput1").getValue();
var phone = this.byId("_IDGenInput2").getValue();

if (name && email && phone) {
this.byId("step1").setValidated(true);
}

},

onValidateStep2: function () {

var street = this.byId("_IDGenInput3").getValue();
var city = this.byId("_IDGenInput4").getValue();
var pincode = this.byId("_IDGenInput6").getValue();

if (street && city && pincode) {
this.byId("step2").setValidated(true);
}

},

onValidateStep3: function (oEvent) {

var index = oEvent.getSource().getSelectedIndex();

var payment = "";

if (index === 0) {
payment = "Cash on Delivery";
}

if (index === 1) {
payment = "UPI";
}

if (index === 2) {
payment = "Card";
}

this.getView().getModel().setProperty("/paymentMode", payment);

this.byId("step3").setValidated(true);

this.byId("reviewBtn").setVisible(true);

},

onReview: function () {

this.byId("wizard").nextStep();

},

onSubmit: function () {

var name = this.byId("_IDGenInput").getValue();
var email = this.byId("_IDGenInput1").getValue();
var phone = this.byId("_IDGenInput2").getValue();

var street = this.byId("_IDGenInput3").getValue();
var city = this.byId("_IDGenInput4").getValue();
var state = this.byId("_IDGenInput5").getValue();
var pincode = this.byId("_IDGenInput6").getValue();

var oModel = this.getView().getModel();

oModel.setProperty("/name", name);
oModel.setProperty("/email", email);
oModel.setProperty("/phone", phone);
oModel.setProperty("/street", street);
oModel.setProperty("/city", city);
oModel.setProperty("/state", state);
oModel.setProperty("/pincode", pincode);

MessageToast.show("Order placed successfully");

this.byId("_IDGenInput").setValue("");
this.byId("_IDGenInput1").setValue("");
this.byId("_IDGenInput2").setValue("");
this.byId("_IDGenInput3").setValue("");
this.byId("_IDGenInput4").setValue("");
this.byId("_IDGenInput5").setValue("");
this.byId("_IDGenInput6").setValue("");

this.byId("wizard").discardProgress(this.byId("step1"));

}

});
});