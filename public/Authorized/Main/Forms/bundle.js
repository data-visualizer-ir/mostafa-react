/*
 * ATTENTION: The "eval" devtool has been used (maybe by default in mode: "development").
 * This devtool is neither made for production nor for readable output files.
 * It uses "eval()" calls to create a separate source file in the browser devtools.
 * If you are trying to read the output file, select a different devtool (https://webpack.js.org/configuration/devtool/)
 * or disable the default devtool with "devtool: false".
 * If you are looking for production-ready output files, see mode: "production" (https://webpack.js.org/configuration/mode/).
 */
/******/ (() => { // webpackBootstrap
/******/ 	"use strict";
/******/ 	var __webpack_modules__ = ({

/***/ "./index.js":
/*!******************!*\
  !*** ./index.js ***!
  \******************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

eval("__webpack_require__.r(__webpack_exports__);\n/* harmony import */ var _onChange_grand__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./onChange/grand */ \"./onChange/grand.js\");\n/* harmony import */ var _onChange_grandmama__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./onChange/grandmama */ \"./onChange/grandmama.js\");\n/* harmony import */ var _onSubmit_SubmitForm__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./onSubmit/SubmitForm */ \"./onSubmit/SubmitForm.js\");\n/* harmony import */ var _onClick_deleteCollection__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./onClick/deleteCollection */ \"./onClick/deleteCollection.js\");\n\r\n\r\n\r\n  \r\n  \r\n\r\n\r\n\r\n// When page loads, this ajax get AllData from Api.\r\n$.ajax({\r\n  url: `/api/read`,\r\n  method: 'GET'\r\n}).done(data => { \r\n\r\n    // adding event 'onChange' for <select id=\"grand\"> tag\r\n    (0,_onChange_grand__WEBPACK_IMPORTED_MODULE_0__.grand)(data)\r\n\r\n    // adding event 'onChange' for <select id=\"grandmama\"> tag \r\n    ;(0,_onChange_grandmama__WEBPACK_IMPORTED_MODULE_1__.grandmama)(data) \r\n\r\n}).fail(err => console.log(err));\r\n\r\n\r\n\r\n//---------------------------\r\n//          submit event \r\n//---------------------------\r\n$('#EditForm').on('submit', _onSubmit_SubmitForm__WEBPACK_IMPORTED_MODULE_2__.SubmitForm);\r\n$('#AddForm').on('submit', _onSubmit_SubmitForm__WEBPACK_IMPORTED_MODULE_2__.SubmitForm);\r\n\r\n\r\n//---------------------------\r\n//         Delete btn\r\n//---------------------------\r\n$('#delete').on('click', _onClick_deleteCollection__WEBPACK_IMPORTED_MODULE_3__.deleteCollection);\r\n\r\n\n\n//# sourceURL=webpack:///./index.js?");

/***/ }),

/***/ "./onChange/grand.js":
/*!***************************!*\
  !*** ./onChange/grand.js ***!
  \***************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

eval("__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"grand\": () => (/* binding */ grand)\n/* harmony export */ });\n\r\n// grand function \r\nfunction grand(data) { \r\n    // onchange\r\n    $('#grand').on('change', function(e) {\r\n      e.preventDefault();\r\n      \r\n      // grand is always category\r\n  \r\n      // 1 \r\n      var id = $(this).val()\r\n      var the_cat = data.find(cat => {\r\n        return cat.id == id\r\n      }); \r\n\r\n      // 2\r\n      var content = ''\r\n      the_cat.courses.forEach(cou => {\r\n        content += `<option value=\"${cou.id}\">${cou.title}</option>`\r\n      }) \r\n      \r\n      // update course options\r\n      $('#grandmama').html(content)\r\n  \r\n      // 3 \r\n      var content1 = '' \r\n      the_cat.courses[0].folders.forEach(fold => {\r\n        content1 += `<option value=\"${fold.id}\">${fold.title}</option>`\r\n      }) \r\n      \r\n      // update folder options\r\n      $('#mother').html(content1)\r\n  \r\n    })\r\n};\r\n  \r\n\r\n \n\n//# sourceURL=webpack:///./onChange/grand.js?");

/***/ }),

/***/ "./onChange/grandmama.js":
/*!*******************************!*\
  !*** ./onChange/grandmama.js ***!
  \*******************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

eval("__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"grandmama\": () => (/* binding */ grandmama)\n/* harmony export */ });\n\r\n// grandmama function\r\nfunction grandmama(data) {\r\n\r\n    // onchange\r\n    $('#grandmama').on('change', function(e) {\r\n      e.preventDefault()\r\n      var id = this.value\r\n   \r\n      if ( $(this).attr('name') == 'Category') {\r\n        // for Folder grandmama is category\r\n  \r\n        \r\n        // 1\r\n        var the_cat = data.find(cat => cat.id == id); \r\n\r\n\r\n        // 2\r\n        var content = ''\r\n        the_cat.courses.forEach(course => content += `<option value=\"${course.id}\">${course.title}</option>`); \r\n        \r\n\r\n        // 3\r\n        $('#mother').html(content);\r\n\r\n  \r\n      } else {\r\n        // for Article grandmama is course\r\n  \r\n        // 1\r\n        var the_cat = data.find(cat => {\r\n          return cat.id == $('#grand').val()\r\n        }); \r\n\r\n        var the_cou = the_cat.courses.find(cou => {\r\n          return cou.id == id\r\n        })\r\n        \r\n        \r\n        // 2\r\n        var content = ''\r\n        the_cou.folders.forEach(fold => {\r\n          content += `<option value=\"${fold.id}\">${fold.title}</option>`\r\n        });\r\n\r\n\r\n        // 3\r\n        $('#mother').html(content)\r\n  \r\n  \r\n      }\r\n      \r\n    })\r\n}\r\n \r\n\n\n//# sourceURL=webpack:///./onChange/grandmama.js?");

/***/ }),

/***/ "./onClick/deleteCollection.js":
/*!*************************************!*\
  !*** ./onClick/deleteCollection.js ***!
  \*************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

eval("__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"deleteCollection\": () => (/* binding */ deleteCollection)\n/* harmony export */ });\n\r\n\r\n//\r\nfunction deleteCollection(e) {\r\n    e.preventDefault();\r\n  \r\n    //\r\n    var link = $(this).attr('href')\r\n    \r\n    //\r\n    $.ajax({\r\n      url: link,\r\n      method: 'DELETE'\r\n    })\r\n    .done(res => {\r\n\r\n      console.log(res);\r\n      $('p.h1').after(`<h3 class=\"text-blue\"> ${res}</h3>`);\r\n  \r\n      setTimeout(()=>{\r\n        location.href = `/authorized/main/treeview`\r\n      }, 1000);\r\n  \r\n    })\r\n    .fail(err => {\r\n\r\n      console.log(err.responseText);\r\n      $('p.h1').after(`<h3 class=\"text-blue\"> ${err.responseText}</h3>`);\r\n\r\n    });\r\n  \r\n}\r\n \n\n//# sourceURL=webpack:///./onClick/deleteCollection.js?");

/***/ }),

/***/ "./onSubmit/SubmitForm.js":
/*!********************************!*\
  !*** ./onSubmit/SubmitForm.js ***!
  \********************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

eval("__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"SubmitForm\": () => (/* binding */ SubmitForm)\n/* harmony export */ });\n\r\n\r\n// SubmitForm\r\nfunction SubmitForm(e) {\r\n\r\n  // prevent default submiting event in html\r\n  e.preventDefault()\r\n  \r\n  // create object-array from each form field\r\n  var data = $(this).serializeArray(); \r\n\r\n  var dataobj = {};\r\n\r\n  data.forEach(item => {\r\n    dataobj[item[\"name\"]] = item[\"value\"]\r\n  });\r\n\r\n  \r\n  // only for article\r\n  if (Object.keys(dataobj).length > 4) {\r\n    var content = $(\".ql-editor\").html()\r\n    dataobj[\"content\"] = {content}\r\n  }\r\n\r\n \r\n  // Add or Edit Form?\r\n  var x = 'add';  \r\n  if ($(this).attr('id') == 'EditForm') x='edit';\r\n\r\n\r\n  // send data to API via jquery Ajax\r\n  $.ajax({\r\n    url: `/api/${x}`,\r\n    method: 'post',\r\n    contentType: \"application/json; charset=utf-8\",\r\n    data: JSON.stringify(dataobj)\r\n  })\r\n  .done((res) => {\r\n\r\n    // probably error 500 returned\r\n    // instead of response 200\r\n    if(typeof res == \"object\"){ \r\n      $('p.h1').after(`<h3 class=\"text-blue\"> ${res[\"responseText\"]}</h3>`);\r\n    } else {\r\n      $('p.h1').after(`<h3 class=\"text-blue\"> ${res}</h3>`);\r\n    }\r\n\r\n\r\n    setTimeout(()=>{\r\n      location.href = `/authorized/main/treeview`\r\n    }, 1000);\r\n    \r\n\r\n  }).fail(err => {\r\n    $('p.h1').after(`<h3 class=\"text-blue\"> ${err[\"responseText\"]}</h3>`);\r\n    console.log(err[\"responseText\"]);\r\n  });\r\n\r\n  \r\n}\r\n \n\n//# sourceURL=webpack:///./onSubmit/SubmitForm.js?");

/***/ })

/******/ 	});
/************************************************************************/
/******/ 	// The module cache
/******/ 	var __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		var cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		var module = __webpack_module_cache__[moduleId] = {
/******/ 			// no module.id needed
/******/ 			// no module.loaded needed
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		__webpack_modules__[moduleId](module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/************************************************************************/
/******/ 	/* webpack/runtime/define property getters */
/******/ 	(() => {
/******/ 		// define getter functions for harmony exports
/******/ 		__webpack_require__.d = (exports, definition) => {
/******/ 			for(var key in definition) {
/******/ 				if(__webpack_require__.o(definition, key) && !__webpack_require__.o(exports, key)) {
/******/ 					Object.defineProperty(exports, key, { enumerable: true, get: definition[key] });
/******/ 				}
/******/ 			}
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/hasOwnProperty shorthand */
/******/ 	(() => {
/******/ 		__webpack_require__.o = (obj, prop) => (Object.prototype.hasOwnProperty.call(obj, prop))
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/make namespace object */
/******/ 	(() => {
/******/ 		// define __esModule on exports
/******/ 		__webpack_require__.r = (exports) => {
/******/ 			if(typeof Symbol !== 'undefined' && Symbol.toStringTag) {
/******/ 				Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' });
/******/ 			}
/******/ 			Object.defineProperty(exports, '__esModule', { value: true });
/******/ 		};
/******/ 	})();
/******/ 	
/************************************************************************/
/******/ 	
/******/ 	// startup
/******/ 	// Load entry module and return exports
/******/ 	// This entry module can't be inlined because the eval devtool is used.
/******/ 	var __webpack_exports__ = __webpack_require__("./index.js");
/******/ 	
/******/ })()
;